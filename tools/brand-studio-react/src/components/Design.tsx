import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { Traits, Manifest } from '../lib'
import { cleanHtml } from '../lib/sanitize'
import { screenPrompt, planPrompt, badComponents, type Spec, type Brief } from '../lib/prompt'
import { fullDoc } from '../lib/doc'
import { runContrast, shellOf, type ContrastResult } from '../lib/checks'
import { getSample, saveFile } from '../claude'

interface Snapshot { html: string; unknown: string[]; removed: number; h: number; w: number; truncated: boolean }
interface Screen extends Spec, Snapshot { status: 'queued' | 'working' | 'done' | 'failed'; prev: Snapshot | null; bad: string[]; contrast: ContrastResult | null | undefined }
type SampleFn = ((input: string, o?: { signal?: AbortSignal; cache?: boolean; onText?: (u: { text: string }) => void }) => Promise<{ text: string; truncated?: boolean }>) & { json: (input: string, o?: { signal?: AbortSignal; cache?: boolean }) => Promise<unknown> }

const errCopy = (e: unknown) => {
  switch ((e as { code?: string })?.code) {
    case 'not_granted': case 'sampling_disabled': case 'not_declared': return 'Claude is not available for this page.'
    case 'rate_limited': return 'You have reached a usage limit. Try again later.'
    case 'session_expired': return 'Please sign in again, then try again.'
    case 'prompt_too_large': return 'The brief is too long. Shorten it and try again.'
    case 'refused': return 'Claude could not work with that brief. Change it and try again.'
    case 'empty_completion': case 'invalid_json': return 'Claude did not return a usable answer. Try again or simplify the brief.'
    default: return 'Something went wrong. Try again.'
  }
}
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'screen'
const MAX_BRIEF = 60000, MIN_BRIEF = 40

export function Design({ manifest, varsCss, traits, font, client }: { manifest: Manifest; varsCss: string; traits: Traits; font: string | null; client: string }) {
  const [product, setProduct] = useState(''), [brief, setBrief] = useState(''), [platform, setPlatform] = useState<'desktop' | 'mobile' | 'both'>('desktop')
  const [screens, setScreens] = useState(''), [list, setList] = useState<Screen[]>([]), [active, setActive] = useState(0)
  const [status, setStatus] = useState(''), [running, setRunning] = useState(false), [refine, setRefine] = useState(''), [canSample, setCanSample] = useState<boolean | null>(null)
  const ctl = useRef<AbortController | null>(null), sample = useRef<SampleFn | null>(null), listRef = useRef<Screen[]>([])
  const set = (next: Screen[]) => { listRef.current = next; setList(next) }
  const patch = (i: number, p: Partial<Screen>) => set(listRef.current.map((s, k) => (k === i ? { ...s, ...p } : s)))

  useEffect(() => { getSample().then(s => { sample.current = s as unknown as SampleFn | null; setCanSample(!!s) }) }, [])
  const b: Brief = { product, brief, manifest }
  const briefOk = brief.trim().length >= MIN_BRIEF

  async function plan(signal: AbortSignal): Promise<Spec[]> {
    const typed = screens.split(/\n/).map(s => s.trim()).filter(Boolean).slice(0, 5)
    if (typed.length) {
      const out: Spec[] = typed.map(t => ({ title: t, platform: platform === 'mobile' ? 'mobile' : 'desktop', purpose: '' }))
      if (platform === 'both') out.push({ title: typed[0] + ' (mobile)', platform: 'mobile', purpose: 'The mobile version of ' + typed[0] + '.' })
      return out
    }
    const p = await sample.current!.json(planPrompt(b, platform), { signal, cache: false }) as { title?: string; platform?: string; purpose?: string }[]
    if (!Array.isArray(p) || !p.length) throw { code: 'invalid_json' }
    return p.slice(0, 5).map(x => ({ title: String(x?.title || 'Screen').slice(0, 60), platform: x?.platform === 'mobile' ? 'mobile' : 'desktop', purpose: String(x?.purpose || '').slice(0, 200) }))
  }
  function shellHint(i: number): string {
    const d = listRef.current[i]
    const f = listRef.current.find((s, k) => k !== i && s.html && s.platform === d.platform); if (!f) return ''
    const s = shellOf(f.html), items = d.platform === 'mobile' ? s.tabs : s.nav
    return `CONSISTENCY: this product's shell is already set by the screen "${f.title}". Reuse it exactly. Product name: "${s.brand}". ${d.platform === 'mobile' ? 'Tab bar items' : 'Sidebar items'} in this order: ${items.join(', ')}. Put aria-current="page" on the item for this screen, or on the closest one.`
  }
  function apply(i: number, text: string, truncated: boolean) {
    const c = cleanHtml(text, listRef.current[i].platform)
    patch(i, { html: c.html, unknown: c.unknown, removed: c.removed, h: c.h, w: c.w, truncated, bad: badComponents(c.html, manifest), status: c.html.trim() ? 'done' : 'failed', contrast: undefined })
    if (c.html.trim()) runContrast(c.html, varsCss, traits, font, c.w, c.h).then(r => listRef.current[i] && patch(i, { contrast: r }))
  }
  async function start() {
    if (running || !briefOk || !sample.current) return
    setRunning(true); ctl.current = new AbortController(); set([]); setActive(0); setStatus('Planning screens…')
    let cur = -1
    try {
      const specs = await plan(ctl.current.signal)
      set(specs.map(p => ({ ...p, html: '', unknown: [], removed: 0, h: 900, w: 1440, truncated: false, status: 'queued' as const, prev: null, bad: [], contrast: undefined })))
      for (let i = 0; i < specs.length; i++) {
        cur = i; patch(i, { status: 'working' })
        const label = `Designing ${i + 1} of ${specs.length}: ${specs[i].title}`; setStatus(label + '…')
        const res = await sample.current!(screenPrompt(specs[i], b, specs.map(s => s.title), shellHint(i)), { signal: ctl.current.signal, cache: false, onText: u => setStatus(`${label} · ${Math.round(u.text.length / 1000)}k characters`) })
        apply(i, res.text, !!res.truncated)
      }
      setStatus(`Done. ${specs.length} screens. Ask for changes below, or download one.`)
    } catch (e) {
      if (cur >= 0 && listRef.current[cur]?.status === 'working' && !listRef.current[cur].html) patch(cur, { status: 'failed' })
      setStatus((e as { code?: string })?.code === 'cancelled' ? 'Stopped.' : errCopy(e))
    }
    setRunning(false); ctl.current = null
  }
  async function change() {
    const d = list[active]; if (running || !d?.html || !sample.current) return
    if (refine.trim().length < 5) { setStatus('Describe the change first.'); return }
    setRunning(true); ctl.current = new AbortController(); setStatus(`Updating ${d.title}…`)
    try {
      const res = await sample.current(screenPrompt(d, b, list.map(s => s.title), `CURRENT HTML OF THIS SCREEN:\n${d.html}\n\nCHANGE REQUEST: ${refine.trim()}\nReturn the complete updated screen HTML, built under the same rules.`), { signal: ctl.current.signal, cache: false })
      const keep: Snapshot = { html: d.html, unknown: d.unknown, removed: d.removed, h: d.h, w: d.w, truncated: d.truncated }
      apply(active, res.text, !!res.truncated)
      if (listRef.current[active].status === 'failed') { patch(active, { ...keep, status: 'done' }); setStatus('Claude did not return a screen. Try rephrasing the change.') }
      else { patch(active, { prev: keep }); setRefine(''); setStatus(`Updated ${d.title}.`) }
    } catch (e) { setStatus((e as { code?: string })?.code === 'cancelled' ? 'Stopped.' : errCopy(e)) }
    setRunning(false); ctl.current = null
  }
  function undo() {
    const d = list[active]; if (!d?.prev) return
    const i = active, p = d.prev
    patch(i, { ...p, prev: null, bad: badComponents(p.html, manifest), contrast: undefined }); setStatus(`Reverted ${d.title}.`)
    runContrast(p.html, varsCss, traits, font, p.w, p.h).then(r => listRef.current[i] && patch(i, { contrast: r }))
  }

  const d = list[active]
  const doc = useMemo(() => (d?.html ? fullDoc(d.html, varsCss, traits, font) : ''), [d?.html, varsCss, traits, font])
  const box = useRef<HTMLDivElement>(null), [cw, setCw] = useState(900)
  useLayoutEffect(() => { const el = box.current; if (!el) return; const fit = () => setCw(el.clientWidth); fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect() }, [d?.html])
  const scale = d ? Math.min(1, (cw - (d.platform === 'mobile' ? 32 : 0)) / d.w) : 1

  return (
    <section className="tp-card" aria-labelledby="ds-h" style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <h2 id="ds-h" className="tp-h2">2. Design with it</h2>
      <p className="tp-caption">Describe the product or paste a PRD. Screens are built only from your components and tokens: {manifest.components.filter(c => c.status === 'mapped' || c.status === 'composed').length} components are available.</p>
      <div className="tp-field"><label className="tp-label" htmlFor="prod">Product name</label><div className="tp-control"><input id="prod" value={product} onChange={e => setProduct(e.target.value)} /></div></div>
      <div className={`tp-field ${brief && !briefOk ? 'tp-danger' : ''}`}><label className="tp-label" htmlFor="brief">What should we design? (a prompt or a PRD)</label>
        <div className="tp-control tp-textarea"><textarea id="brief" rows={6} value={brief} maxLength={MAX_BRIEF} onChange={e => setBrief(e.target.value)} /></div>
        <span className="tp-help">{brief && !briefOk ? `Add a little more detail (at least ${MIN_BRIEF} characters).` : `${brief.length.toLocaleString()} characters`}</span></div>
      <div className="row"><label className="tp-btn tp-outlined tp-primary" htmlFor="prd">Upload a PRD (.md or .txt)</label>
        <input id="prd" type="file" accept=".md,.markdown,.txt" hidden onChange={async e => { const f = e.target.files?.[0]; if (f) setBrief((await f.text()).slice(0, MAX_BRIEF)) }} /></div>
      <div className="row"><span className="tp-label">Platform</span>
        <div className="tp-segmented" role="radiogroup" aria-label="Platform">{(['desktop', 'mobile', 'both'] as const).map(p => <button key={p} role="radio" aria-checked={platform === p} onClick={() => setPlatform(p)}>{p[0].toUpperCase() + p.slice(1)}</button>)}</div></div>
      <div className="tp-field"><label className="tp-label" htmlFor="scr">Screens (optional, one per line, up to 5)</label><div className="tp-control tp-textarea"><textarea id="scr" rows={3} value={screens} onChange={e => setScreens(e.target.value)} placeholder="Leave empty and Claude picks the key screens." /></div></div>
      {canSample === false && <div className="tp-alert tp-warning" role="status"><div>Designing here needs Claude on this page. Publish it as an artifact to use it.</div></div>}
      <div className="row">
        <button className="tp-btn tp-primary tp-lg" disabled={running || !briefOk || !canSample} onClick={start}>Design it</button>
        {running && <button className="tp-btn tp-outlined tp-lg" onClick={() => ctl.current?.abort()}>Stop</button>}
        <span className="tp-caption" role="status" aria-live="polite">{status}</span>
      </div>
      {list.length > 0 && (<>
        <div className="tp-tabs" role="tablist">{list.map((s, i) => <button key={i} className="tp-tab" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>{s.title}{s.status === 'working' ? ' …' : s.status === 'failed' ? ' (failed)' : ''}</button>)}</div>
        <div ref={box} style={{ width: '100%', height: d?.html ? Math.round(d.h * scale + (d.platform === 'mobile' ? 32 : 0)) : 160, overflow: 'hidden', position: 'relative', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}>
          {d?.html ? <iframe title={`Preview of ${d.title}`} sandbox="allow-same-origin" srcDoc={doc}
            style={{ position: 'absolute', border: 0, width: d.w, height: d.h, transform: `scale(${scale})`, transformOrigin: 'top left', left: Math.max(0, (cw - d.w * scale) / 2), top: d.platform === 'mobile' ? 16 : 0 }} />
            : <p className="tp-caption" style={{ padding: 'var(--space-4)' }}>{d ? (d.status === 'working' ? 'Designing this screen…' : d.status === 'failed' ? 'This screen could not be built. Try Design it again.' : 'Waiting for its turn.') : ''}</p>}
        </div>
        {d?.html && (<>
          <div style={{ display: 'grid', gap: 'var(--space-1)' }} aria-live="polite">
            <Line ok={!d.bad.length} text={d.bad.length ? `${d.bad.length} component${d.bad.length === 1 ? ' is' : 's are'} not in the client library: ${d.bad.slice(0, 4).join(', ')}.` : "Uses only the client's components."} />
            <Line ok={!d.unknown.length} text={d.unknown.length ? `${d.unknown.length} class${d.unknown.length === 1 ? ' was' : 'es were'} not in the client layer and removed: ${d.unknown.slice(0, 6).join(', ')}.` : 'Built only from the client design system layer.'} />
            {d.removed > 0 && <Line text={`${d.removed} off-system style${d.removed === 1 ? '' : 's'} or unsafe item${d.removed === 1 ? ' was' : 's were'} removed.`} />}
            {d.truncated && <Line ok={false} text="The answer was cut off, so this screen may be incomplete. Ask for a change to finish it." />}
            <ContrastLine c={d.contrast} />
            <PrimaryLine html={d.html} />
          </div>
          <div className="tp-field"><label className="tp-label" htmlFor="chg">Ask for a change to this screen</label><div className="tp-control"><input id="chg" value={refine} onChange={e => setRefine(e.target.value)} onKeyDown={e => e.key === 'Enter' && change()} placeholder="For example: make the table denser, add a search field" /></div></div>
          <div className="row">
            <button className="tp-btn tp-primary" disabled={running} onClick={change}>Update screen</button>
            {d.prev && <button className="tp-btn tp-outlined" onClick={undo}>Undo</button>}
            <button className="tp-btn tp-outlined tp-primary" onClick={() => saveFile(`${client}-${slug(d.title)}.html`, fullDoc(d.html, varsCss, traits, font), 'text/html')}>Download this screen (.html)</button>
          </div>
        </>)}
      </>)}
    </section>
  )
}
function Line({ ok, text }: { ok?: boolean; text: string }) { return <span className="tp-caption">{ok === true ? 'Pass. ' : ok === false ? 'Check. ' : ''}{text}</span> }
function ContrastLine({ c }: { c: ContrastResult | null | undefined }) {
  if (c === undefined) return <Line text="Checking contrast…" />
  if (c === null) return <Line text="Contrast check was not available for this screen." />
  if (!c.bad.length) return <Line ok text={`Contrast: all ${c.checked} text items meet WCAG AA.`} />
  const w = c.bad[0]; return <Line ok={false} text={`Contrast: ${c.bad.length} of ${c.checked} text items ${c.bad.length === 1 ? 'is' : 'are'} below target, for example "${w.text}" at ${w.ratio}:1 (needs ${w.need}:1).`} />
}
function PrimaryLine({ html }: { html: string }) {
  const n = shellOf(html).primaries
  return n === 1 ? <Line ok text="One primary button on this screen." /> : n > 1 ? <Line ok={false} text={`${n} primary buttons. Use one per screen.`} /> : <Line text="This screen has no primary button." />
}
