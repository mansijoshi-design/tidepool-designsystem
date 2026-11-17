import { useLayoutEffect, useRef, useState } from 'react'
import neutral from '../lib/neutral.css?raw'
import type { Traits } from '../lib'

const ic = '<svg class="ds-icon" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>'
const rows: [string, string, string, string][] = [
  ['Outpatient consultations', 'Covered', 'success', 'SAR 15,000'], ['Inpatient and surgery', 'Covered', 'success', 'SAR 250,000'],
  ['Maternity and newborn', 'Waiting period', 'warning', 'SAR 20,000'], ['Cosmetic procedures', 'Not covered', 'danger', 'None'],
]
const screen = `<div class="ds-app ds-desktop" style="width:1280px;height:760px"><div class="ds-shell"><aside class="ds-sidebar"><a class="ds-brand" href="#"><span class="ds-brand-mark">${ic}</span>Your product</a><nav><ul class="ds-nav"><li><a class="ds-nav-item" href="#">${ic}Home</a></li><li><a class="ds-nav-item" href="#" aria-current="page">${ic}Coverage</a></li><li><a class="ds-nav-item" href="#">${ic}Settings</a></li></ul></nav></aside><div class="ds-main"><header class="ds-topbar"><div style="flex:1"></div><span class="ds-avatar">AB</span></header><div class="ds-content"><div class="ds-pagehead"><div><h1 class="ds-h1">Coverage and benefits</h1><span class="ds-caption">Sample screen drawn from your repaired tokens</span></div><button class="ds-btn ds-primary ds-lg">Find a provider</button></div><div class="ds-tabs" role="tablist"><button class="ds-tab" role="tab" aria-selected="true">Overview</button><button class="ds-tab" role="tab" aria-selected="false">Dependents</button><button class="ds-tab" role="tab" aria-selected="false">Claims</button></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--ds-space-4)"><article class="ds-card"><div class="ds-stat"><span class="ds-stat-label">Limit used</span><span class="ds-stat-value">SAR 18,400</span></div><div class="ds-progress"><span style="width:12%"></span></div></article><article class="ds-card"><div class="ds-stat"><span class="ds-stat-label">Deductible met</span><span class="ds-stat-value">SAR 350</span></div><div class="ds-progress"><span style="width:70%"></span></div></article><article class="ds-card"><div class="ds-stat"><span class="ds-stat-label">Network</span><span class="ds-stat-value">Class A</span></div></article></div><div class="ds-table-wrap"><table class="ds-table"><thead><tr><th>Service</th><th>Status</th><th>Annual limit</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td><span class="ds-tag ds-${r[2]}">${r[1]}</span></td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div><div class="ds-alert">${ic}<div><span class="ds-alert-title">Pre-approval required</span>Inpatient stays need approval 48 hours before the visit.</div></div></div></div></div></div>`

const DEFAULTS: Record<string, string> = { tabs: 'underline', card: 'outline', button: 'rounded', tag: 'rounded', nav: 'light', table: 'lines' }
export function previewDoc(varsCss: string, traits: Traits, font: string | null) {
  const attrs = Object.entries({ ...DEFAULTS, ...traits }).map(([k, v]) => ` data-${k}="${v}"`).join('')
  const link = font ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(font)}:wght@400;500;600;700&display=swap">` : ''
  return `<!doctype html><meta charset="utf-8">${link}<style>${neutral}\n${varsCss}\nbody{margin:0;background:var(--ds-bg-canvas)}</style><body${attrs}>${screen}</body>`
}
export function Preview({ varsCss, traits, font }: { varsCss: string; traits: Traits; font: string | null }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.8)
  useLayoutEffect(() => {
    const el = box.current; if (!el) return
    const fit = () => setScale(Math.min(1, el.clientWidth / 1280))
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} style={{ width: '100%', height: 760 * scale, overflow: 'hidden', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}>
      <iframe title="Preview of a screen in your design system" sandbox="" srcDoc={previewDoc(varsCss, traits, font)}
        style={{ width: 1280, height: 760, border: 0, transform: `scale(${scale})`, transformOrigin: 'top left', display: 'block' }} />
    </div>
  )
}
