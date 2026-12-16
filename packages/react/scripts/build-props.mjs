// Reads the TypeScript props of every component into docs/props.json, so the docs never drift from the code.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { withCompilerOptions } from 'react-docgen-typescript';
const files = readdirSync('src/components').map((f) => `src/components/${f}`);
const parser = withCompilerOptions(
  { jsx: 4, strict: true, skipLibCheck: true, moduleResolution: 100, module: 99, target: 7, esModuleInterop: true },
  { shouldExtractLiteralValuesFromEnum: true, shouldRemoveUndefinedFromOptional: true, shouldIncludePropTagMap: false, componentNameResolver: (symbol) => symbol.getName(), propFilter: (p) => !p.parent || !p.parent.fileName.includes('node_modules') },
);
// Defaults come from the destructured parameters in the source (the parser mixes them up when a file holds several components).
const code = files.map((f) => readFileSync(f, 'utf8')).join('\n');
const defaultsOf = (name) => {
  const start = code.search(new RegExp(`export (const ${name} = forwardRef|function ${name}\\b)`));
  const params = code.slice(code.indexOf('({', start), code.indexOf('}', code.indexOf('({', start)));
  return Object.fromEntries([...params.matchAll(/(\w+) = ('[^']*'|\d+|true|false)/g)].map((m) => [m[1], m[2].replaceAll("'", '')]));
};
// The parser sorts union values; the source keeps the order the designer chose.
const inOrder = (component, prop, values) => {
  const at = code.indexOf(`interface ${component}Props`);
  const line = at < 0 ? '' : (code.slice(at, code.indexOf('\n}', at)).match(new RegExp(`\\n  ${prop}\\??: ([^;]+);`))?.[1] ?? '');
  const order = [...line.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  return [...values].sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
};
const out = {};
for (const c of parser.parse(files)) {
  if (!/^[A-Z]/.test(c.displayName) || ['Slot', 'FieldFrame', 'ToastProvider'].includes(c.displayName)) continue;
  const defaults = defaultsOf(c.displayName);
  out[c.displayName] = {
    description: c.description,
    props: Object.values(c.props).map((p) => ({
      name: p.name,
      options: p.type.name === 'enum' && p.type.value.every((v) => v.value.startsWith('"')) ? inOrder(c.displayName, p.name, p.type.value.map((v) => v.value.slice(1, -1))) : undefined,
      type: p.type.raw ?? p.type.name,
      required: p.required,
      default: defaults[p.name],
      description: p.description,
    })).sort((a, b) => b.required - a.required),
  };
}
writeFileSync('docs/props.json', JSON.stringify(out));
console.log(`${Object.keys(out).length} components: ${Object.keys(out).join(', ')}`);
