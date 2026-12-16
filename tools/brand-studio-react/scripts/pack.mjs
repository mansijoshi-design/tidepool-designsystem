// Turns dist/index.html (a full document) into dist/artifact.html: page content only, as the Artifact tool expects.
import { readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8')
const a = html.indexOf('<script type="module"'), z = html.lastIndexOf('</script>')
if (a < 0 || z < a) throw new Error('no module script found in dist/index.html')
const script = html.slice(a, z + '</script>'.length)
if (script.split('</script>').length !== 2) throw new Error('a </script> sequence inside the bundle would break the page')
const out = ['<title>Tidepool Brand Studio</title>', '<meta name="claude:viewport-fit-sides" content="cover">', '<div id="root"></div>', script].join('\n')
writeFileSync(new URL('../dist/artifact.html', import.meta.url), out)
console.log('artifact.html', Math.round(out.length / 1024) + ' KB')
