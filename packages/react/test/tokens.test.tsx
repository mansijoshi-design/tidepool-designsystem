import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import figma from './figma-variables.json';
import { tokens } from '../src';

const css = readFileSync('../../css/tokens.css', 'utf8');
const read = (from: number) => Object.fromEntries([...css.slice(from, css.indexOf('}', from)).matchAll(/--([a-z0-9-]+):([^;]+)/g)].map((m) => [m[1], m[2]]));
const code = { light: read(0), dark: read(css.indexOf('[data-theme=dark]{')) };

test.each(Object.entries(figma.variables))('%s matches Figma in light and dark', (name, value) => {
  const key = name.replaceAll('/', '-');
  expect({ light: code.light[key], dark: code.dark[key] }).toEqual(value);
  expect(tokens).toHaveProperty(key);
});

test('components use tokens only, no raw hex', () => {
  const components = readFileSync('../../css/components.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  expect(components.match(/#[0-9a-f]{3,8}\b/gi)).toBeNull();
  // every variable a component reads exists
  const local = new Set([...components.matchAll(/--([a-z-]+):/g)].map((m) => m[1]).concat('value', 'len', 'off', 'level', 'arrow', 'tp-p'));
  const unknown = [...components.matchAll(/var\(--([a-z0-9-]+)/g)].map((m) => m[1]!).filter((n) => !(n in tokens) && !local.has(n));
  expect(unknown).toEqual([]);
});
