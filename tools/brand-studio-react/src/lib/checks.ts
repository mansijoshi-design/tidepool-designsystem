import type { Traits } from './index'
import { fullDoc } from './doc'

export interface ContrastResult { checked: number; bad: { text: string; ratio: number; need: number }[] }
export interface Shell { brand: string; nav: string[]; tabs: string[]; primaries: number }

const lbl = (el: Element) => (el.textContent || '').replace(/\d+/g, '').replace(/\s+/g, ' ').trim()
export function shellOf(html: string): Shell {
  const doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html')
  const q = (sel: string) => Array.from(doc.querySelectorAll(sel)).map(lbl).filter(Boolean)
  const b = doc.querySelector('.ds-brand')
  return { brand: b ? lbl(b) : '', nav: q('.ds-nav-item'), tabs: q('.ds-tabbar a'), primaries: doc.querySelectorAll('.ds-btn.ds-primary:not(.ds-outlined):not(.ds-ghost)').length }
}

type RGBA = { r: number; g: number; b: number; a: number }
function rgbParse(s: string): RGBA | null {
  const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null
  const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number)
  return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }
}
const lumC = (c: RGBA) => { const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b) }
const blend = (t: RGBA, b: RGBA): RGBA => ({ r: t.r * t.a + b.r * (1 - t.a), g: t.g * t.a + b.g * (1 - t.a), b: t.b * t.a + b.b * (1 - t.a), a: 1 })
function effBg(el: Element, win: Window): RGBA {
  const layers: RGBA[] = []; let n: Element | null = el
  while (n && n.nodeType === 1) { const c = rgbParse(win.getComputedStyle(n).backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 0.99) break } n = n.parentElement }
  let base: RGBA = { r: 255, g: 255, b: 255, a: 1 }
  for (let i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base)
  return base
}
export function contrastIn(doc: Document): ContrastResult {
  const win = doc.defaultView!, bad: ContrastResult['bad'] = [], seen = new Set<Element>(); let checked = 0
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT); let n: Node | null
  while ((n = walker.nextNode())) {
    const t = (n.nodeValue || '').trim(); if (!t) continue
    const el = n.parentElement; if (!el || seen.has(el)) continue; seen.add(el)
    const cs = win.getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue
    const fg = rgbParse(cs.color); if (!fg) continue
    const bg = effBg(el, win), fgc = fg.a < 1 ? blend(fg, bg) : fg
    const L1 = lumC(fgc), L2 = lumC(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05)
    const fs = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 600, large = fs >= 24 || (fs >= 18.66 && bold), need = large ? 3 : 4.5
    checked++
    if (ratio < need - 0.01) bad.push({ text: t.slice(0, 28), ratio: Math.round(ratio * 10) / 10, need })
  }
  return { checked, bad }
}
/** Renders the screen off-screen and measures text contrast. Null if it could not be measured. */
export function runContrast(html: string, varsCss: string, traits: Traits, font: string | null, w: number, h: number): Promise<ContrastResult | null> {
  return new Promise(res => {
    const f = document.createElement('iframe')
    f.setAttribute('sandbox', 'allow-same-origin'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1
    f.style.cssText = `position:fixed;left:-99999px;top:0;border:0;visibility:hidden;width:${w}px;height:${h}px`
    const guard = setTimeout(() => { f.remove(); res(null) }, 8000)
    f.onload = () => setTimeout(() => {
      try { const doc = f.contentDocument!, st = doc.createElement('style'); st.textContent = '*{transition:none!important;animation:none!important}'; doc.head.appendChild(st); const out = contrastIn(doc); clearTimeout(guard); f.remove(); res(out) }
      catch { clearTimeout(guard); f.remove(); res(null) }
    }, 300)
    f.srcdoc = fullDoc(html, varsCss, traits, font); document.body.appendChild(f)
  })
}
