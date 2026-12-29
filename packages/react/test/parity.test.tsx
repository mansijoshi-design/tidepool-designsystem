// Compares each Figma component's options with the matching React component's props.
// Needs docs/props.json: run `npm run props` first (CI does).
import { expect, test } from 'vitest';
import figma from './figma-components.json';
import props from '../docs/props.json';

type Prop = { name: string; options?: string[] };
const code = props as unknown as Record<string, { props: Prop[] }>;
const gaps = figma.knownGaps as Record<string, string[]>;

// Figma draws these as variants; in code they are browser states, content or runtime values.
const runtime = new Set(['state', 'checked', 'selected', 'current', 'title', 'value', 'stars', 'selectable']);
// Figma parts that are built inside a larger React component, not exported on their own.
const parts = new Set(['Tab item', 'Tab', 'Table cell', 'Table row', 'Segment', 'Day', 'Breadcrumb item', 'Nav item']);
const codeName = (name: string) => name.split(' ').map((w) => w[0]!.toUpperCase() + w.slice(1)).join('');
const list = (values: string[] = []) => [...values].sort().join(' | ') || 'missing';

export const differences = (name: string, options: Record<string, string[]>) => {
  const component = code[codeName(name)];
  if (!component) return [`${codeName(name)}: no React component`];
  const inFigma = Object.fromEntries(Object.entries(options).map(([k, v]) => [k.toLowerCase(), v]).filter(([k]) => !runtime.has(k as string))) as Record<string, string[]>;
  const inCode = Object.fromEntries(component.props.filter((p) => p.options && !runtime.has(p.name)).map((p) => [p.name, p.options!]));
  return [...new Set([...Object.keys(inFigma), ...Object.keys(inCode)])]
    .filter((prop) => list(inFigma[prop]) !== list(inCode[prop]))
    .map((prop) => `${prop}: Figma ${list(inFigma[prop])}; code ${list(inCode[prop])}`);
};

// A new difference fails. A fixed one also fails until it is removed from knownGaps, so the list stays honest.
test.each(Object.entries(figma.components).filter(([name]) => !parts.has(name)))('%s has the same options in Figma and code', (name, { options }) => {
  expect(differences(name, options as unknown as Record<string, string[]>)).toEqual(gaps[name] ?? []);
});
