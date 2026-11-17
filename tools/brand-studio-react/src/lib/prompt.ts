import type { Manifest } from './index'
import guide from './ref/guide_ds.txt?raw'
import exDesktop from './ref/ex_desktop_ds.html?raw'
import exMobile from './ref/ex_mobile_ds.html?raw'
import icons from './ref/icons.txt?raw'
import neutral from './neutral.css?raw'

export type Platform = 'desktop' | 'mobile'
export interface Spec { title: string; platform: Platform; purpose: string }
export interface Brief { product: string; brief: string; manifest: Manifest | null }

const ALLOWED_LIST = [...new Set(neutral.match(/\.ds-[a-z0-9-]+/g) || [])].map(x => x.slice(1)).sort().join(' ')

export const usable = (m: Manifest | null) => (m ? m.components.filter(c => c.status === 'mapped' || c.status === 'composed') : [])

export function manifestPrompt(m: Manifest | null): string {
  const u = usable(m); if (!u.length) return ''
  return ['', "CLIENT COMPONENTS (the client's own design system, repaired). Build with these:",
    '- For each element that is one of these components, give it the attribute data-component="<name>" and build it from its classes. Set a variant prop with a data attribute, for example data-variant="hover".',
    '- Use ONLY components named here. Anything else is built from plain ALLOWED CLASSES with no data-component. Never write a data-component name that is not in this list.',
    '- The HARD RULES above still apply: only ALLOWED CLASSES, no colours, no one-off CSS.',
    'name | classes | variants',
    ...u.map(c => {
      const v = Object.entries(c.props).filter(([, p]) => p.type === 'variant').map(([k, p]) => `${k}=${p.values.join('/')}`).join('; ')
      return `${c.name} | ${(c.tidepoolClass || '').replace(/tp-/g, 'ds-')} | ${v || '-'}`
    })].join('\n')
}

/** data-component names in the HTML that are not in the client's usable list. */
export function badComponents(html: string, m: Manifest | null): string[] {
  if (!m) return []
  const ok = new Set(usable(m).map(c => c.name)), bad = new Set<string>(), re = /data-component="([^"]*)"/g
  let x: RegExpExecArray | null
  while ((x = re.exec(html))) if (!ok.has(x[1])) bad.add(x[1])
  return [...bad]
}

export function screenPrompt(spec: Spec, b: Brief, titles: string[], extra = ''): string {
  const desk = spec.platform !== 'mobile'
  return [
    "You are a senior product designer building ONE screen with the client's own design system (a neutral component layer driven by their repaired tokens).",
    'OUTPUT: only the screen\'s HTML. Start with ' + (desk ? '<div class="ds-app ds-desktop" style="width:1440px;height:900px">' : '<div class="ds-app ds-mobile" style="width:390px;height:844px;display:flex;flex-direction:column;overflow:hidden;position:relative">') + ' and end with its closing tag. No markdown fences, no explanation, no html, head, style or script tags.',
    'HARD RULES:',
    '- Use only classes from ALLOWED CLASSES. Never invent a class. If the design needs something the library lacks, build the closest screen from what exists.',
    '- No colours, font sizes or raw px values in style attributes. Inline style is only for layout (display, flex, grid, gap, padding, margin, width, height, min-width) with var(--ds-space-1) to var(--ds-space-12) for spacing.',
    '- Icons: inline SVG only, <svg class="ds-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="..."/></svg>, with a path from ICONS. If no icon fits, use none.',
    '- No images, no external links, no scripts. Links use href="#".',
    '- One contained primary button (ds-btn ds-primary) per screen. Button labels start with a verb. Status is never colour alone: pair a ds-tag or ds-alert colour with a word.',
    '- Write real, specific, believable content for this product: names, numbers, dates. No lorem ipsum.',
    '- Desktop screens use the ds-shell layout from the example. Mobile screens use ds-page, ds-section, ds-actionbar and a ds-tabbar of 3 to 5 items.',
    '', 'LIBRARY GUIDE:', guide, '', 'ALLOWED CLASSES:', ALLOWED_LIST, manifestPrompt(b.manifest), '',
    'ICONS (name: path data):', icons, '',
    `EXAMPLE SCREEN (${desk ? 'desktop' : 'mobile'}):`, desk ? exDesktop : exMobile, '',
    'PRODUCT: ' + (b.product.trim() || 'unnamed product'), 'BRIEF:', b.brief.trim().slice(0, 40000), '',
    'SCREENS IN THIS SET: ' + titles.join(', '),
    'BUILD THIS SCREEN: ' + spec.title + (spec.purpose ? ' - ' + spec.purpose : ''),
    extra,
  ].join('\n')
}

export function planPrompt(b: Brief, platform: 'desktop' | 'mobile' | 'both'): string {
  const rule = platform === 'desktop' ? 'every screen has platform "desktop"' : platform === 'mobile' ? 'every screen has platform "mobile"' : '3 or 4 desktop screens and 1 or 2 mobile screens'
  return 'Reply with only a JSON array of 3 to 5 screens that best show this product\'s key flows, for example [{"title":"Inbox","platform":"desktop","purpose":"One sentence on what the user does here."}]. Platform rule: ' + rule + '. Titles are short screen names.\n\nPRODUCT: ' + (b.product.trim() || 'unnamed product') + '\nBRIEF:\n' + b.brief.trim().slice(0, 40000)
}
