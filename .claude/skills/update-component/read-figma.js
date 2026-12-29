// Run with the Figma tool `use_figma` on file crhbUByF4I9PtVyTpAL5yW. Read-only.
// Returns the `components` part of packages/react/test/figma-components.json.
const skip = /^---$|UI Design|Icons|Cover|Getting|Code Layer/;
const out = {};
for (const page of figma.root.children) {
  if (skip.test(page.name)) continue;
  await page.loadAsync();
  const sets = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
    .filter((n) => n.type === 'COMPONENT_SET' || n.parent.type !== 'COMPONENT_SET');
  for (const set of sets) {
    const options = {};
    for (const [name, def] of Object.entries(set.componentPropertyDefinitions)) {
      if (def.type === 'VARIANT') options[name] = def.variantOptions;
    }
    out[set.name] = { id: set.id, options };
  }
}
return out;
