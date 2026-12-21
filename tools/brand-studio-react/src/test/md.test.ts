import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { analyseMarkdown } from '../lib'

const sample = readFileSync(new URL('../../../design-audit/sample/harborline-design-system.md', import.meta.url), 'utf8')
const prose = '# Some system\n\n## Color\n- **Primary** (`#166ee1`)\n'

describe('markdown design system reader (fictional client sample)', () => {
  const r = analyseMarkdown(sample)
  it('reads the brand from brand/default', () => {
    expect(r.brand.primary).toBe('#0b5d44'); expect(r.brand.sure).toBe(true)
    expect(r.brand.font).toBe('Nunito Sans'); expect(r.brand.secondary).toBe('#d9702a')
  })
  it('finds the tokens and components', () => {
    expect(r.model.colours.length).toBe(38); expect(r.manifest.components.length).toBe(10)
  })
  it('repairs contrast without touching the brand colour', () => {
    expect(r.repair.log.colours.length).toBe(8); expect(r.after).toBeGreaterThan(r.score)
    expect(r.repairedCss).toContain('--brand-default: #0b5d44')
  })
  it('keeps component names agent friendly', () => {
    const names = r.manifest.components.map(c => c.name)
    expect(names.every(n => /^harborline-[a-z0-9-]+$/.test(n))).toBe(true)
    expect(new Set(names).size).toBe(names.length)
  })
  it('builds the neutral layer variables from the client tokens', () => {
    const v = r.bridge({}).vars
    expect(v.primary).toBe('#0b5d44'); expect(v.font).toContain('Nunito Sans')
  })
})
describe('a markdown without colour tables', () => {
  it('finds nothing and says so rather than inventing values', () => {
    const r = analyseMarkdown(prose)
    expect(r.model.colours.length).toBe(0); expect(r.brand.primary).toBeNull()
  })
})
