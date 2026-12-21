// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { cleanHtml } from '../lib/sanitize'
import { badComponents, manifestPrompt } from '../lib/prompt'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { analyseMarkdown } from '../lib'

describe('cleanHtml', () => {
  it('removes scripts, handlers and external links', () => {
    const r = cleanHtml('<div class="ds-app"><script>alert(1)</script><a href="https://x.com" onclick="x()" class="ds-btn">Go</a></div>', 'desktop')
    expect(r.html).not.toContain('script'); expect(r.html).not.toContain('onclick'); expect(r.html).toContain('href="#"')
  })
  it('drops classes outside the neutral layer, including Tidepool classes', () => {
    const r = cleanHtml('<div class="ds-app"><button class="ds-btn tp-btn made-up">x</button></div>', 'desktop')
    expect(r.html).toContain('class="ds-btn"'); expect(r.unknown.sort()).toEqual(['made-up', 'tp-btn'])
  })
  it('drops off-system colour and size styles but keeps layout', () => {
    const r = cleanHtml('<div class="ds-app"><p style="color:#ff0000;display:flex;font-size:20px;gap:var(--ds-space-2)">a</p></div>', 'desktop')
    expect(r.html).toContain('display:flex'); expect(r.html).toContain('gap:var(--ds-space-2)'); expect(r.html).not.toContain('#ff0000'); expect(r.html).not.toContain('font-size')
  })
  it('wraps stray markup in ds-app and sets the viewport size', () => {
    const m = cleanHtml('<h1 class="ds-h1">Hi</h1>', 'mobile')
    expect(m.html).toContain('ds-app'); expect(m.w).toBe(390); expect(m.h).toBe(844)
  })
})
describe('client components', () => {
  const r = analyseMarkdown(readFileSync(join(process.cwd(), '../design-audit/sample/harborline-design-system.md'), 'utf8'))
  it('lists only mapped and composed components with ds classes', () => {
    const p = manifestPrompt(r.manifest); expect(p).toContain('harborline-button | ds-btn'); expect(p).not.toContain('tp-'); expect(p).not.toContain('harborline-stepper')
  })
  it('flags components that are not in the client library', () => {
    expect(badComponents('<i data-component="harborline-button"></i><i data-component="harborline-stepper"></i><i data-component="nope"></i>', r.manifest).sort()).toEqual(['harborline-stepper', 'nope'])
  })
})
