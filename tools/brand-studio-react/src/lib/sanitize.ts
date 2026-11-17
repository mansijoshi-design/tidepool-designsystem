import neutral from './neutral.css?raw'

export const ALLOWED: Set<string> = new Set((neutral.match(/\.ds-[a-z0-9-]+/g) || []).map(x => x.slice(1)))
export interface Cleaned { html: string; unknown: string[]; removed: number; h: number; w: number }

const BAD_VALUE = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|url\(|expression|javascript/i
const NEEDS_VAR_TYPO = /^(font-size|font-family|font-weight|line-height|border-radius|box-shadow|text-shadow|letter-spacing)$/
const NEEDS_VAR_COLOUR = /^(color|background|background-color|border-color)$/

/** Keep only the neutral layer: strip unsafe markup, unknown classes and off-system styles. */
export function cleanHtml(raw: string, platform: 'desktop' | 'mobile', allowed: Set<string> = ALLOWED): Cleaned {
  let t = String(raw || '').replace(/^\s*```(?:html)?\s*/i, '').replace(/```\s*$/, '').trim()
  const i = t.indexOf('<')
  if (i < 0) return { html: '', unknown: [], removed: 0, h: 0, w: 0 }
  t = t.slice(i)
  const doc = new DOMParser().parseFromString('<body>' + t + '</body>', 'text/html'), body = doc.body
  let removed = 0
  const unknown = new Set<string>()
  body.querySelectorAll('script,style,link,iframe,object,embed,meta,base,img,picture,video,audio,source,canvas,use,foreignObject,image').forEach(n => { n.remove(); removed++ })
  body.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(a => {
      const n = a.name.toLowerCase(), v = a.value
      if (n.startsWith('on') || n === 'srcdoc' || n === 'action' || n === 'formaction') { el.removeAttribute(a.name); removed++; return }
      if ((n === 'href' || n === 'src' || n === 'xlink:href') && v.charAt(0) !== '#') el.setAttribute(a.name, '#')
      if (n === 'style') {
        const keep: string[] = []
        v.split(';').forEach(d => {
          if (!d.trim()) return
          const k = d.indexOf(':'), p = d.slice(0, k).trim().toLowerCase(), val = d.slice(k + 1).trim()
          let bad = BAD_VALUE.test(val)
          if (NEEDS_VAR_TYPO.test(p) && !val.includes('var(')) bad = true
          if (NEEDS_VAR_COLOUR.test(p) && !val.includes('var(--') && !/^(transparent|inherit|currentcolor|none)$/i.test(val)) bad = true
          if (bad) removed++; else keep.push(d.trim())
        })
        el.setAttribute('style', keep.join(';'))
      }
      if (n === 'class') {
        const ok: string[] = []
        v.split(/\s+/).filter(Boolean).forEach(c => { if (allowed.has(c)) ok.push(c); else unknown.add(c) })
        el.setAttribute('class', ok.join(' '))
      }
    })
  })
  let root = body.firstElementChild as HTMLElement | null
  if (!root || !root.classList.contains('ds-app')) {
    const w = doc.createElement('div'); w.className = 'ds-app'
    while (body.firstChild) w.appendChild(body.firstChild)
    body.appendChild(w); root = w
  }
  const mobile = platform === 'mobile'
  root.classList.remove('ds-mobile', 'ds-desktop'); root.classList.add(mobile ? 'ds-mobile' : 'ds-desktop')
  const hm = (root.getAttribute('style') || '').match(/height:\s*(\d+)px/), hh = hm ? parseInt(hm[1], 10) : 900
  const W = mobile ? 390 : 1440, H = mobile ? 844 : Math.max(640, Math.min(1800, hh))
  root.style.setProperty('width', W + 'px'); root.style.setProperty('height', H + 'px')
  if (mobile) { root.style.setProperty('display', 'flex'); root.style.setProperty('flex-direction', 'column'); root.style.setProperty('overflow', 'hidden'); root.style.setProperty('position', 'relative') }
  return { html: body.innerHTML, unknown: [...unknown], removed, h: H, w: W }
}
