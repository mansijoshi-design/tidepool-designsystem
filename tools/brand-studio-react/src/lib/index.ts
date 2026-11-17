import { TPImport } from './tpImport.js'
import { TPMd } from './tpMd.js'

export interface Brand { primary: string | null; sure: boolean; secondary: string | null; font: string | null; radius: string | null }
export interface Manifest { client: string; counts: Record<string, number>; components: { name: string; status: string; tidepoolClass: string | null; props: Record<string, { type: string; values: string[] }>; reviewValues: string[] }[] }
export interface MdResult {
  title: string; score: number; after: number; brand: Brand
  cats: Record<string, { score: number; measured: string[] }>
  manifest: Manifest; manifestJson: string
  repairedMd: string; repairedCss: string
  repair: { log: { colours: unknown[]; ramps: unknown[]; aliases: unknown[] } }
  stats: { tokens: number; components: number }
  model: { colours: unknown[] }
  bridge: (traits: Traits) => { vars: Record<string, string>; css: string }
}
export type Traits = Partial<Record<'tabs' | 'card' | 'button' | 'tag' | 'nav' | 'table', string>>

export const analyseMarkdown = (text: string): MdResult => TPMd.analyse(text) as unknown as MdResult
export { TPImport }
