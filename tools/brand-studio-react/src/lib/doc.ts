import neutral from './neutral.css?raw'
import type { Traits } from './index'

export const DEFAULT_TRAITS: Record<string, string> = { tabs: 'underline', card: 'outline', button: 'rounded', tag: 'rounded', nav: 'light', table: 'lines' }
export const fontLink = (font: string | null) => font ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(font).replace(/%20/g, '+')}:wght@400;500;600;700&display=swap">` : ''

/** A complete document: the neutral layer, the client's token variables and its look traits. */
export function fullDoc(html: string, varsCss: string, traits: Traits, font: string | null): string {
  const attrs = Object.entries({ ...DEFAULT_TRAITS, ...traits }).map(([k, v]) => ` data-${k}="${v}"`).join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${fontLink(font)}<style>${neutral}\n${varsCss}\nbody{margin:0;background:var(--ds-bg-canvas,#fff)}</style></head><body${attrs}>${html}</body></html>`
}
