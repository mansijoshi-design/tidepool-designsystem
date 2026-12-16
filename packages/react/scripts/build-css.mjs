// dist/styles.css = tokens + components + the bundled brands. One import for consumers.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
const root = new URL('../../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8').trim();
const brands = readdirSync(new URL('brands/', root)).filter((d) => existsSync(new URL(`brands/${d}/tokens.css`, root)));
writeFileSync(new URL('../dist/styles.css', import.meta.url), [read('css/tokens.css'), ...brands.map((b) => read(`brands/${b}/tokens.css`)), read('css/components.css')].join('\n\n') + '\n');
console.log('dist/styles.css');
