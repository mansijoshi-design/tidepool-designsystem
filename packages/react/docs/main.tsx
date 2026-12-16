import { createElement, StrictMode, useEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/figtree';
import '@fontsource-variable/fraunces';
import '../../../css/tokens.css';
import '../../../brands/northlight/tokens.css';
import '../../../css/components.css';
import './docs.css';
import * as Tidepool from '../src';
import * as examples from './examples';
import source from './examples.tsx?raw';
import propData from './props.json';

const { Alert, AppShell, Button, Card, Combobox, IconButton, Input, Select, SegmentedControl, Sidebar, Switch, Tabs, Tag, Text, TidepoolProvider, TopBar, useToast } = Tidepool;

interface PropInfo { name: string; type: string; options?: string[]; required: boolean; default?: string; description: string }
const props = propData as unknown as Record<string, { description: string; props: PropInfo[] }>;
const library = Tidepool as unknown as Record<string, ComponentType<Record<string, unknown>>>;

/* ---------- What the docs cover ---------- */

interface Entry {
  title: string;
  /** Component whose examples are shown. Their names start with it. */
  name: string;
  /** Other components documented on the same page. */
  also?: string[];
  /** Starting props for the playground. Only props that can be typed or picked get a control. */
  play?: Record<string, unknown>;
  /** Extra text props to offer in the playground. */
  text?: string[];
  rules?: string[];
}
const groups: { label: string; items: Entry[] }[] = [
  { label: 'Actions', items: [
    { title: 'Button', name: 'Button', play: { children: 'Save changes' }, text: ['children'], rules: ['One contained primary button per view.', 'Start the label with a verb: “Add task”, not “New”.', 'Keep danger for the last step of something that cannot be undone.'] },
    { title: 'Icon button', name: 'IconButton', play: { icon: <Tidepool.AddIcon />, 'aria-label': 'Add task', variant: 'contained', color: 'primary' }, rules: ['Always set aria-label.', 'Add a Tooltip when the icon is not obvious.', 'Use the large size on touch screens.'] },
    { title: 'Menu', name: 'Menu', also: ['MenuItem'], rules: ['Menus hold actions. To pick a value, use Select.', 'Put destructive actions last, after a Divider.'] },
  ] },
  { label: 'Forms', items: [
    { title: 'Input', name: 'Input', play: { label: 'Full name', helperText: 'As written on your ID', placeholder: 'Mira Shah' }, text: ['label', 'helperText'], rules: ['The label stays visible. A placeholder never replaces it.', 'An error says what to fix.'] },
    { title: 'Textarea', name: 'Textarea', play: { label: 'Notes', helperText: 'Only your team sees this' }, text: ['label', 'helperText'] },
    { title: 'Select', name: 'Select', play: { label: 'Role', options: [{ value: 'view', label: 'Can view' }, { value: 'edit', label: 'Can edit' }, { value: 'admin', label: 'Admin' }] }, text: ['label', 'helperText'], rules: ['Use it for 4 to 12 options. Fewer: Radio. More: Combobox.'] },
    { title: 'Combobox', name: 'Combobox', play: { label: 'Language', options: ['Arabic', 'English', 'French', 'German', 'Hindi', 'Japanese', 'Portuguese', 'Spanish'].map((l) => ({ value: l, label: l })) }, text: ['label', 'helperText'], rules: ['Use it for 12 or more options.'] },
    { title: 'Date field', name: 'DateField', play: { label: 'Start date' }, text: ['label', 'helperText'], rules: ['It opens the device’s own date picker. Date ranges are not built yet.'] },
    { title: 'Checkbox', name: 'Checkbox', play: { label: 'Remember me' }, text: ['label'] },
    { title: 'Radio', name: 'RadioGroup', also: ['Radio'], rules: ['Show 2 to 5 options together.', 'Use cards when each option needs an explanation.'] },
    { title: 'Switch', name: 'Switch', play: { label: 'Email summaries' }, text: ['label'], rules: ['A switch works right away. If there is a Save button, use a Checkbox.'] },
    { title: 'Segmented control', name: 'SegmentedControl', rules: ['Two to four short options that change one value.'] },
  ] },
  { label: 'Feedback', items: [
    { title: 'Alert', name: 'Alert', play: { title: 'Changes saved', children: 'Everyone in the project can see them now.' }, text: ['title', 'children'], rules: ['Status is never color alone: keep the icon and a clear title.'] },
    { title: 'Toast', name: 'Toast', rules: ['Offer Undo instead of asking “Are you sure?” when the action can be reversed.', 'For an error that blocks the task, use an Alert.'] },
    { title: 'Dialog', name: 'Dialog', rules: ['One primary action, placed last.', 'Name the buttons after what they do, not “Yes” and “No”.'] },
    { title: 'Tooltip', name: 'Tooltip', rules: ['Never the only place for something people need.'] },
    { title: 'Tag', name: 'Tag', play: { children: 'Approved', color: 'success' }, text: ['children'], rules: ['One to three words.', 'The five hues are for categories. Keep one category per hue.'] },
    { title: 'Progress', name: 'Progress', play: { 'aria-label': 'Goal', value: 60 } },
    { title: 'Empty state', name: 'EmptyState', rules: ['Say what belongs here and give one next step.'] },
  ] },
  { label: 'Content', items: [
    { title: 'Card', name: 'Card', play: { title: 'Weekly report', description: 'Numbers for all active projects.' }, text: ['title', 'description'], rules: ['One hero card per screen.', 'Never put a raised card inside a raised card.'] },
    { title: 'Surface', name: 'Surface' },
    { title: 'List', name: 'List', also: ['ListItem'] },
    { title: 'Table', name: 'Table', also: ['TableFooter'], rules: ['Align numbers to the end.', 'On phones, prefer a List. Wide tables scroll sideways.'] },
    { title: 'Avatar', name: 'Avatar', play: { initials: 'MS' }, text: ['initials'] },
    { title: 'Stat', name: 'Stat', also: ['Trend'] },
    { title: 'Days', name: 'Days' },
    { title: 'Message', name: 'Message', play: { author: 'Mira Shah', time: '10:42', children: 'Can we move the call to Thursday?' }, text: ['children'] },
    { title: 'Rating', name: 'Rating' },
    { title: 'Divider', name: 'Divider' },
    { title: 'Text', name: 'Text', play: { children: 'Plan the week in five minutes', variant: 'heading-lg' }, text: ['children'] },
  ] },
  { label: 'Navigation', items: [
    { title: 'Top bar', name: 'TopBar' },
    { title: 'Tab bar', name: 'TabBar', rules: ['3 to 5 areas, always with a label.'] },
    { title: 'Tabs', name: 'Tabs', rules: ['For 2 to 5 sibling views. To move between areas, use the Tab bar or Sidebar.'] },
    { title: 'Sidebar', name: 'Sidebar' },
    { title: 'Breadcrumb', name: 'Breadcrumb' },
    { title: 'Page layouts', name: 'Layout', also: ['AppShell', 'PageHead', 'Toolbar', 'Grid', 'Page', 'Section', 'ActionBar'] },
  ] },
  { label: 'Charts', items: [
    { title: 'Line chart', name: 'LineChart', also: ['ChartLegend'] },
    { title: 'Bar chart', name: 'BarChart' },
    { title: 'Donut chart', name: 'DonutChart', also: ['ChartLegend'], rules: ['Up to five parts, and always a legend with the numbers.'] },
    { title: 'Sparkline', name: 'Sparkline' },
    { title: 'Heat map', name: 'HeatMap' },
  ] },
];
const entries = groups.flatMap((g) => g.items);
const slug = (title: string) => title.toLowerCase().replaceAll(' ', '-');

/* ---------- Small parts ---------- */

function CodeBlock({ code }: { code: string }) {
  const toast = useToast();
  const copy = () =>
    navigator.clipboard.writeText(code).then(
      () => toast({ message: 'Code copied', status: 'success', duration: 2000 }),
      () => toast({ message: 'Copy is blocked here. Select the code and copy it.', status: 'warning' }),
    );
  return (
    <div className="docs-code">
      <pre tabIndex={0}><code>{code}</code></pre>
      <IconButton size="small" icon={<Tidepool.ContentCopyIcon />} aria-label="Copy code" onClick={copy} />
    </div>
  );
}

function Example({ title, code, children, flush }: { title?: string; code: string; children: ReactNode; flush?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="docs-example">
      <div className={flush ? 'docs-stage docs-flush' : 'docs-stage'}>{children}</div>
      <div className="docs-example-foot">
        {title && <h3 className="tp-strong">{title}</h3>}
        <Button size="small" variant="text" leadingIcon={<Tidepool.CodeIcon />} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide code' : 'Show code'}</Button>
      </div>
      {open && <CodeBlock code={code} />}
    </section>
  );
}

/** The body of an exported example: just the JSX when there is no state, the whole function otherwise. */
function sourceOf(key: string) {
  const start = source.indexOf(`export function ${key}(`);
  const body = source.slice(start, source.indexOf('\n}\n', start) + 2);
  const only = body.match(/^export function \w+\(\) \{\n {2}return \(?\n?([\s\S]*?)\n? {0,2}\)?;\n\}$/);
  if (only && !body.includes('const ') && !body.includes('use')) return only[1]!.replace(/^ {4}/gm, '').trim();
  return body.replace(/^export function \w+?_(\w+)/, (_, n: string) => `function ${n.split('_').map((w) => w[0]!.toUpperCase() + w.slice(1)).join('')}`);
}

function PropsTable({ name }: { name: string }) {
  const list = props[name]?.props ?? [];
  return (
    <div className="tp-table-wrap">
      <div className="tp-table-scroll" tabIndex={0} role="region" aria-label={`${name} props`}>
        <table className="tp-table docs-props">
          <thead><tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Default</th><th scope="col">What it does</th></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.name}>
                <td><code className="tp-code">{p.name}</code>{p.required && <Tag size="small" color="primary">Required</Tag>}</td>
                <td><code className="tp-code tp-muted">{p.options ? p.options.join(' | ') : p.type}</code></td>
                <td><code className="tp-code tp-muted">{p.default ?? ''}</code></td>
                <td>{p.description.replaceAll('`', '')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const toCode = (name: string, values: Record<string, unknown>, defaults: Record<string, string | undefined>) => {
  const { children, ...rest } = values;
  const attrs = Object.entries(rest)
    .filter(([k, v]) => v !== undefined && v !== '' && v !== false && String(v) !== defaults[k])
    .map(([k, v]) => {
      if (v === true) return k;
      if (typeof v === 'string') return `${k}="${v.replaceAll('"', '&quot;')}"`;
      if (typeof v === 'number') return `${k}={${v}}`;
      return `${k}={${k === 'options' ? 'options' : '<AddIcon />'}}`;
    });
  const open = attrs.join(' ').length > 60 ? `<${name}\n  ${attrs.join('\n  ')}\n` : `<${[name, ...attrs].join(' ')}`;
  return children ? `${open}>${open.endsWith('\n') ? '\n  ' : ''}${children}${open.endsWith('\n') ? '\n' : ''}</${name}>` : `${open}${open.endsWith('\n') ? '' : ' '}/>`;
};

const skipControls = new Set(['as', 'hideLabel', 'href', 'name', 'id', 'selectable', 'selected', 'checked', 'layout']);

function Playground({ entry }: { entry: Entry }) {
  const info = useMemo(() => [...(props[entry.name]?.props ?? []), { name: 'disabled', type: 'boolean', required: false, description: '' }], [entry]);
  const defaults = Object.fromEntries(info.map((p) => [p.name, p.default]));
  const [values, setValues] = useState<Record<string, unknown>>(entry.play ?? {});
  const set = (name: string, value: unknown) => setValues((v) => ({ ...v, [name]: value }));
  const canDisable = ['Button', 'IconButton', 'Input', 'Textarea', 'Select', 'Combobox', 'DateField', 'Checkbox', 'Switch'].includes(entry.name);
  const picks = info.filter((p) => p.options && !skipControls.has(p.name));
  const toggles = info.filter((p, i) => p.type === 'boolean' && !skipControls.has(p.name) && (p.name !== 'disabled' || canDisable) && info.findIndex((q) => q.name === p.name) === i);
  return (
    <section className="docs-play">
      <div className="docs-stage docs-play-stage"><div className="docs-play-item">{createElement(library[entry.name]!, values)}</div></div>
      <div className="docs-controls">
        {picks.map((p) => {
          const value = String(values[p.name] ?? p.default ?? '');
          const none = !p.default && !p.required && values[p.name] === undefined;
          return p.options!.length <= 3 && !none && p.options!.join('').length < 26 ? (
            <div key={p.name} className="docs-control"><Text variant="label">{p.name}</Text><SegmentedControl aria-label={p.name} items={p.options!.map((o) => ({ value: o, label: o }))} value={value} onValueChange={(v) => set(p.name, v)} /></div>
          ) : (
            <Select key={p.name} label={p.name} placeholder="not set" options={p.options!.map((o) => ({ value: o, label: o }))} value={value} onValueChange={(v) => set(p.name, v)} />
          );
        })}
        {(entry.text ?? []).map((t) => <Input key={t} label={t === 'children' ? 'text' : t} value={String(values[t] ?? '')} onChange={(e) => set(t, e.target.value)} />)}
        {toggles.length > 0 && <div className="docs-toggles">{toggles.map((p) => <Switch key={p.name} label={p.name} checked={Boolean(values[p.name])} onChange={(e) => set(p.name, e.target.checked)} />)}</div>}
      </div>
      <CodeBlock code={toCode(entry.name, values, defaults)} />
    </section>
  );
}

/* ---------- Pages ---------- */

function ComponentPage({ entry }: { entry: Entry }) {
  const list = Object.entries(examples).filter(([k]) => k.startsWith(`${entry.name}_`)).sort(([a], [b]) => source.indexOf(`function ${a}(`) - source.indexOf(`function ${b}(`));
  const documented = [...(props[entry.name] ? [entry.name] : []), ...(entry.also ?? [])];
  const about = props[entry.name]?.description ?? 'Frames for phone and desktop screens. They set the gutters, the gaps and the safe areas, so screens line up without custom CSS.';
  return (
    <article className="docs-page">
      <header className="docs-head">
        <Text variant="display-lg">{entry.title}</Text>
        <Text variant="body-lg" color="subtle">{about.replaceAll('`', '')}</Text>
        <CodeBlock code={`import { ${documented.join(', ')} } from '@tidepool/react';`} />
      </header>
      {entry.play && <Playground entry={entry} />}
      {list.length > 0 && <Text variant="heading-lg" as="h2">Examples</Text>}
      {list.map(([key, Demo]) => {
        const words = key.split('_').slice(1).join(' ');
        return <Example key={key} title={words[0]!.toUpperCase() + words.slice(1)} code={sourceOf(key)} flush={entry.name === 'Layout'}><Demo /></Example>;
      })}
      {entry.rules && (
        <>
          <Text variant="heading-lg" as="h2">Good to know</Text>
          <ul className="docs-rules">{entry.rules.map((r) => <li key={r}><Tidepool.CheckCircleIcon />{r}</li>)}</ul>
        </>
      )}
      <Text variant="heading-lg" as="h2">Props</Text>
      <Text color="subtle">Standard HTML attributes such as onClick, style and data-* work too.</Text>
      {documented.length > 1 ? <Tabs key={entry.name} aria-label="Props of" items={documented.map((n) => ({ value: n, label: n, content: <PropsTable name={n} /> }))} /> : <PropsTable name={documented[0]!} />}
    </article>
  );
}

function Home({ go }: { go: (id: string) => void }) {
  return (
    <article className="docs-page docs-home">
      <header className="docs-hero">
        <div className="docs-hero-copy tp-stagger">
          <Text variant="display-xl">Tidepool in React</Text>
          <Text variant="body-lg">{Object.keys(props).length} components with the same names, variants and tokens as the Figma library. Light and dark, and ready for a client’s brand.</Text>
          <div className="docs-row"><Button size="large" onClick={() => go('button')}>Browse components</Button><Button size="large" variant="outlined" onClick={() => go('colors')}>See the tokens</Button></div>
        </div>
        <div className="docs-hero-art"><examples.Layout_phone_screen /></div>
      </header>
      <Text variant="heading-lg" as="h2">Start a screen</Text>
      <CodeBlock code={`import { TidepoolProvider, TopBar, Page, Card, Stat, ActionBar, Button } from '@tidepool/react';
import '@tidepool/react/styles.css';

export function App() {
  return (
    <TidepoolProvider theme="system" layout="mobile">
      <TopBar variant="flat" title="Good morning" />
      <Page>
        <Card variant="hero">
          <Stat display label="Saved this month" value="SAR 1,240" />
        </Card>
      </Page>
      <ActionBar>
        <Button size="large" fullWidth>Add money</Button>
      </ActionBar>
    </TidepoolProvider>
  );
}`} />
      <Text variant="heading-lg" as="h2">What you can count on</Text>
      <div className="docs-cards">
        <Card title="One source for styles" description="Components read css/tokens.css and css/components.css, the same files plain HTML pages use." />
        <Card title="Brand without rework" description="A client brand is one token file. Set brand on the provider and every component follows. Try Northlight in the bar above." />
        <Card title="Built for keyboards and screen readers" description="Focus, arrow keys, Escape and names are handled inside the components." />
      </div>
    </article>
  );
}

const tokenNames = Object.keys(Tidepool.tokens);
function Colors() {
  const sets = [
    ['Background', tokenNames.filter((n) => n.startsWith('background-'))],
    ['Foreground', tokenNames.filter((n) => n.startsWith('foreground-'))],
    ['Border', tokenNames.filter((n) => n.startsWith('border-'))],
    ['Tag and chart hues', tokenNames.filter((n) => n.startsWith('tag-'))],
  ] as const;
  return (
    <article className="docs-page">
      <header className="docs-head"><Text variant="display-lg">Colors</Text><Text variant="body-lg" color="subtle">Pick a color by its job, never by its look. The values change with the theme and the brand, the names stay.</Text></header>
      {sets.map(([title, names]) => (
        <section key={title} className="docs-set">
          <Text variant="heading-lg" as="h2">{title}</Text>
          <div className="docs-swatches">{names.map((n) => <div key={n} className="docs-swatch"><span style={{ background: `var(--${n})` }} /><code className="tp-code">{n}</code></div>)}</div>
        </section>
      ))}
    </article>
  );
}

function Foundations() {
  return (
    <article className="docs-page">
      <header className="docs-head"><Text variant="display-lg">Type, spacing and shape</Text><Text variant="body-lg" color="subtle">Eleven text styles, a 4px spacing scale, four corner sizes and three shadows.</Text></header>
      <Text variant="heading-lg" as="h2">Text styles</Text>
      <div className="docs-type">
        {(['display-xl', 'display-lg', 'heading-lg', 'heading-md', 'body-lg', 'body', 'label', 'caption', 'code', 'stat', 'stat-sm'] as const).map((v) => (
          <div key={v}><code className="tp-code tp-muted">{v}</code><Text variant={v} as="span">{v.startsWith('stat') ? '12,480' : 'Plan the week in five minutes'}</Text></div>
        ))}
      </div>
      <Text variant="heading-lg" as="h2">Spacing</Text>
      <div className="docs-type">{tokenNames.filter((n) => n.startsWith('space-')).map((n) => <div key={n}><code className="tp-code tp-muted">{n}</code><span className="docs-bar" style={{ width: `var(--${n})` }} /></div>)}</div>
      <Text variant="heading-lg" as="h2">Corners and shadows</Text>
      <div className="docs-cards">
        {tokenNames.filter((n) => n.startsWith('radius-')).map((n) => <div key={n} className="docs-shape" style={{ borderRadius: `var(--${n})`, border: '1px solid var(--border-emphasis)' }}><code className="tp-code">{n}</code></div>)}
        {tokenNames.filter((n) => n.startsWith('shadow-')).map((n) => <div key={n} className="docs-shape" style={{ borderRadius: 'var(--radius-lg)', background: 'var(--background-raised)', boxShadow: `var(--${n})` }}><code className="tp-code">{n}</code></div>)}
      </div>
    </article>
  );
}

function Icons() {
  const [query, setQuery] = useState('');
  const toast = useToast();
  const names = Object.keys(Tidepool).filter((n) => /^[A-Z]\w+Icon$/.test(n) && n.toLowerCase().includes(query.trim().toLowerCase()));
  const copy = (n: string) => navigator.clipboard.writeText(`<${n} />`).then(() => toast({ message: `${n} copied`, status: 'success', duration: 2000 }), () => toast({ message: `Copy is blocked here. The name is ${n}.` }));
  return (
    <article className="docs-page">
      <header className="docs-head"><Text variant="display-lg">Icons</Text><Text variant="body-lg" color="subtle">Material icons from MUI’s official package. Any other MUI icon or svg works in the same slots.</Text></header>
      <Input label="Find an icon" leadingIcon={<Tidepool.SearchIcon />} value={query} onChange={(e) => setQuery(e.target.value)} style={{ maxWidth: 360 }} />
      {names.length ? <div className="docs-icons">{names.map((n) => <button key={n} type="button" onClick={() => copy(n)}>{createElement(library[n]!)}<span>{n.replace(/Icon$/, '')}</span></button>)}</div> : <Alert color="neutral" title="No icon with that name">Any icon from @mui/icons-material also works.</Alert>}
    </article>
  );
}

/* ---------- Frame ---------- */

const foundations = [
  { value: 'home', label: 'Get started', icon: <Tidepool.HomeIcon /> },
  { value: 'colors', label: 'Colors', icon: <Tidepool.PaletteIcon /> },
  { value: 'type-and-spacing', label: 'Type and spacing', icon: <Tidepool.DescriptionIcon /> },
  { value: 'icons', label: 'Icons', icon: <Tidepool.StarIcon /> },
];
const pages = [...foundations.map((f) => ({ value: f.value, label: f.label })), ...entries.map((e) => ({ value: slug(e.title), label: e.title }))];
const fromHash = () => (pages.some((p) => p.value === location.hash.slice(1)) ? location.hash.slice(1) : 'home');
const startTheme = (): Tidepool.Theme | 'system' => {
  const t = document.documentElement.dataset.theme;
  return t === 'dark' || t === 'light' ? t : 'system';
};

function ThemeButton({ onPick }: { onPick: (t: Tidepool.Theme) => void }) {
  const { theme } = Tidepool.useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  return <IconButton icon={next === 'dark' ? <Tidepool.DarkModeIcon /> : <Tidepool.LightModeIcon />} aria-label={`Switch to ${next} theme`} onClick={() => onPick(next)} />;
}

function App() {
  const [theme, setTheme] = useState(startTheme);
  const [brand, setBrand] = useState('tidepool');
  const [page, setPage] = useState(fromHash);
  useEffect(() => {
    const onHash = () => setPage(fromHash());
    window.addEventListener('hashchange', onHash);
    const observer = new MutationObserver(() => setTheme(startTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      window.removeEventListener('hashchange', onHash);
      observer.disconnect();
    };
  }, []);
  const go = (id: string) => {
    if (!id) return;
    location.hash = id;
    setPage(id);
  };
  useEffect(() => {
    document.querySelector('.docs-app > .tp-shell > .tp-main > .tp-content')?.scrollTo(0, 0);
    document.querySelector('.docs-app > .tp-shell > .tp-sidebar [aria-current=page]')?.scrollIntoView({ block: 'nearest' });
  }, [page]);
  const entry = entries.find((e) => slug(e.title) === page);

  return (
    <TidepoolProvider theme={theme} brand={brand === 'tidepool' ? undefined : brand} layout="desktop" className="docs-app">
      <AppShell
        sidebar={
          <Sidebar
            brand="Tidepool"
            brandMark={<Tidepool.GridViewIcon />}
            value={page}
            onValueChange={go}
            groups={[{ items: foundations }, ...groups.map((g) => ({ label: g.label, items: g.items.map((e) => ({ value: slug(e.title), label: e.title, icon: null })) }))]}
          />
        }
        topBar={
          <TopBar
            leading={<Combobox className="docs-find" label="Go to" hideLabel placeholder="Find a component" options={pages} value={page === 'home' ? '' : page} onValueChange={go} />}
            trailing={
              <>
                <Select className="docs-brand" label="Brand" hideLabel options={[{ value: 'tidepool', label: 'Tidepool' }, { value: 'northlight', label: 'Northlight (example)' }]} value={brand} onValueChange={setBrand} />
                <ThemeButton onPick={setTheme} />
              </>
            }
          />
        }
      >
        {entry ? <ComponentPage key={page} entry={entry} /> : page === 'colors' ? <Colors /> : page === 'type-and-spacing' ? <Foundations /> : page === 'icons' ? <Icons /> : <Home go={go} />}
      </AppShell>
    </TidepoolProvider>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
