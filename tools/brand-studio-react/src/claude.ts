/* Runtime capabilities granted by the claude.ai viewer. Every call degrades to null when absent. */
type Downloads = { save(a: { filename: string; data: string }): Promise<unknown> }
type Sample = { json(input: string, opts?: { images?: Blob[]; cache?: boolean }): Promise<unknown>; limits?: () => Promise<{ images?: boolean }> }
declare global { interface Window { claude?: { use(name: string): Promise<unknown> } } }
async function use<T>(name: string): Promise<T | null> {
  try { return ((await window.claude?.use(name)) as T) ?? null } catch { return null }
}
export const getDownloads = () => use<Downloads>('downloads')
export const getSample = () => use<Sample>('sample')

/** Save through the viewer's downloads capability, else a plain browser download. */
export async function saveFile(filename: string, data: string, type = 'text/plain') {
  const d = await getDownloads()
  if (d) { await d.save({ filename, data }); return }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = filename
  document.body.appendChild(a); a.click(); a.remove()
}
