import { useRef, useState } from 'react'
import { analyseMarkdown, type MdResult, type Traits } from '../lib'
import { getSample, saveFile } from '../claude'

export interface Imported { result: MdResult; traits: Traits }
type Props = { imported: Imported | null; onImported: (i: Imported | null) => void }
const KEYS = { tabs: ['underline', 'pill', 'segmented'], card: ['outline', 'shadow', 'flat'], button: ['rounded', 'pill', 'square'], tag: ['rounded', 'pill'], nav: ['light', 'tinted', 'dark'], table: ['lines', 'zebra', 'open'] } as const

export function Import({ imported, onImported }: Props) {
  const [msg, setMsg] = useState<{ kind: 'warn' | 'info' | 'ok'; text: string } | null>(null)
  const [name, setName] = useState('')
  const shots = useRef<File[]>([])
  const [shotNames, setShotNames] = useState('')
  const [busy, setBusy] = useState(false)

  async function onFile(f: File) {
    setName(f.name); onImported(null)
    const text = await f.text()
    if (/\.json$|\.css$/i.test(f.name)) { setMsg({ kind: 'warn', text: 'This version reads markdown design systems. CSS and tokens files still work in the original Studio.' }); return }
    const result = analyseMarkdown(text)
    if (!result.model.colours.length) {
      setMsg({ kind: 'warn', text: 'No colour tables found, so nothing was read and nothing was changed. The reader expects tables such as token and value, like a Figma export. A file that lists colours as bullet points is not supported yet.' }); return
    }
    setMsg(null); onImported({ result, traits: {} })
  }

  async function readShots() {
    if (!imported) return
    const sample = await getSample()
    if (!sample) { setMsg({ kind: 'warn', text: 'Reading screenshots needs Claude, which this view does not have.' }); return }
    setBusy(true); setMsg({ kind: 'info', text: 'Reading your screenshots...' })
    try {
      const lim = sample.limits ? await sample.limits() : {}
      if (!lim.images) throw new Error('Image reading is not turned on for this page.')
      const res = (await sample.json(
        `These screenshots show a product's current UI. Describe only how its components look, as JSON with exactly these keys and one of the listed values each: ${JSON.stringify(KEYS)}. tabs: underline = text with a line under the active one, pill = filled rounded active tab, segmented = tabs inside a grey track. card: outline = border, shadow = soft shadow, flat = tinted fill. button: corner shape. tag: badge shape. nav: sidebar (light = white, tinted = grey, dark = filled with colour). table: lines = row dividers, zebra = alternating rows, open = header line only. If a part is not visible, choose the most likely value. Reply with only the JSON.`,
        { images: shots.current, cache: false })) as Record<string, string>
      const traits: Traits = {}
      for (const k of Object.keys(KEYS) as (keyof typeof KEYS)[]) if ((KEYS[k] as readonly string[]).includes(res?.[k])) traits[k] = res[k]
      onImported({ ...imported, traits })
      setMsg({ kind: 'ok', text: 'Matched from your screenshots: ' + Object.entries(traits).map(([k, v]) => `${k} ${v}`).join(', ') + '.' })
    } catch (e) { setMsg({ kind: 'warn', text: `We could not read the screenshots (${(e as Error).message || 'try fewer or smaller images'}). The default look is used.` }) }
    setBusy(false)
  }

  const r = imported?.result
  return (
    <section className="tp-card" aria-labelledby="imp-h" style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <h2 id="imp-h" className="tp-h2">1. Start from your design system</h2>
      <p className="tp-caption">Upload your design system as markdown. We read it, fix what is wrong and keep it yours. Nothing leaves your browser.</p>
      <div className="row">
        <label className="tp-btn tp-outlined tp-primary" htmlFor="file">Choose a file</label>
        <input id="file" type="file" accept=".md,.markdown,.txt" hidden onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
        <span className="tp-caption">{name}</span>
      </div>
      {msg && <div className={`tp-alert ${msg.kind === 'warn' ? 'tp-warning' : msg.kind === 'ok' ? 'tp-success' : ''}`} role="status"><div>{msg.text}</div></div>}
      {r && (<>
        <div className="row"><span className={`tp-tag ${r.after >= 80 ? 'tp-success' : 'tp-warning'}`}>{r.score} to {r.after} out of 100</span><span>We repaired your design system. It is still yours.</span></div>
        <p className="tp-caption">Kept: your token names, brand colour, spacing, corners, shadows and type sizes. Fixed: {r.repair.log.colours.length} colours that failed contrast, {r.repair.log.ramps.length} colour ramps out of order, {r.repair.log.aliases.length} duplicate values, and {r.manifest.components.length} component names (from {r.stats.components} definitions) now follow one pattern ({r.manifest.client}-button). {r.manifest.counts.review || 0} components have variants with no meaningful name and need a designer. The second score counts names and variants only. Every fix is a suggestion for a designer to confirm.</p>
        <div className="row">
          <button className="tp-btn tp-primary" onClick={() => saveFile('tidepool-design-system.md', r.repairedMd)}>Download repaired design system (.md)</button>
          <button className="tp-btn tp-outlined tp-primary" onClick={() => saveFile('repaired-tokens.css', r.repairedCss, 'text/css')}>Download repaired tokens (.css)</button>
          <button className="tp-btn tp-outlined tp-primary" onClick={() => saveFile(`${r.manifest.client}-components.json`, r.manifestJson, 'application/json')}>Download component manifest (.json)</button>
        </div>
        <div className="stack" style={{ display: 'grid', gap: 'var(--space-2)' }}>
          <span className="tp-label">Screenshots of your current product (optional, up to 3)</span>
          <div className="row">
            <label className="tp-btn tp-outlined tp-primary" htmlFor="shots">Choose screenshots</label>
            <input id="shots" type="file" accept="image/*" multiple hidden onChange={e => { shots.current = Array.from(e.target.files || []).slice(0, 3); setShotNames(shots.current.map(f => f.name).join(', ')) }} />
            {shots.current.length > 0 && <button className="tp-btn tp-primary" disabled={busy} onClick={readShots}>Read my screenshots</button>}
            <span className="tp-caption">{shotNames || 'Used to match how your tabs, cards, buttons and navigation look.'}</span>
          </div>
        </div>
      </>)}
    </section>
  )
}
