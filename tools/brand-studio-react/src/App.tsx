import { useMemo, useState } from 'react'
import { Import, type Imported } from './components/Import'
import { Preview } from './components/Preview'
import { Design } from './components/Design'

export default function App() {
  const [imported, setImported] = useState<Imported | null>(null)
  const bridge = useMemo(() => imported?.result.bridge(imported.traits) ?? null, [imported])
  return (
    <div className="tp-app" style={{ minHeight: '100vh', padding: 'var(--space-6) var(--space-4)' }}>
      <main style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gap: 'var(--space-6)' }}>
        <header><h1 className="tp-h1">Brand Studio</h1><p className="tp-caption">Repair a client's design system, then design with it.</p></header>
        <Import imported={imported} onImported={setImported} />
        {bridge && imported && (
          <section className="tp-card" aria-labelledby="pv-h" style={{ display: 'grid', gap: 'var(--space-3)' }}>
            <h2 id="pv-h" className="tp-h2">Your design system, drawn</h2>
            <p className="tp-caption">A sample screen built only from your repaired tokens. No Tidepool component styles are used here.</p>
            <Preview varsCss={bridge.css} traits={imported.traits} font={imported.result.brand.font} />
          </section>
        )}
        {bridge && imported && <Design manifest={imported.result.manifest} varsCss={bridge.css} traits={imported.traits} font={imported.result.brand.font} client={imported.result.manifest.client} />}
      </main>
    </div>
  )
}
