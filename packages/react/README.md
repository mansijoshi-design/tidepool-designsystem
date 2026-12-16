# @tidepool/react

Tidepool as React components. Names, variants and tokens match the Figma library. Styles come from the repo's `css/` folder, so plain HTML pages and React apps share one source.

## Use it

```tsx
import { TidepoolProvider, TopBar, Page, Button, AddIcon } from '@tidepool/react';
import '@tidepool/react/styles.css';

<TidepoolProvider theme="system" layout="mobile">
  <TopBar variant="flat" title="Tasks" />
  <Page><Button leadingIcon={<AddIcon />}>Add task</Button></Page>
</TidepoolProvider>
```

Load the fonts once in the page's `<head>`:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=Fraunces:wght@600&family=JetBrains+Mono&display=swap">
```

The package is not on npm yet. Two ways to install it:

**From a release.** Pushing a tag `react-v<version>` (it must match `version` in `package.json`) runs the checks in `.github/workflows/react.yml` and attaches the packed file to a GitHub Release. Download the `.tgz` from the release page, then:

```sh
npm install ./tidepool-react-0.1.0.tgz
```

**From the source.** Build it and install the file:

```sh
cd packages/react && npm install && npm run build && npm pack
cd ../../../my-app && npm install ../tidepool-designsystem/packages/react/tidepool-react-0.1.0.tgz
```

## Conventions
- `variant`, `color`, `size`, `status` use the Figma values. Figma's `state` is not a prop: hover, focus and pressed happen by themselves, `disabled` and `readOnly` are the HTML attributes.
- Icon slots are `leadingIcon` and `trailingIcon`. They take Tidepool icons, any `@mui/icons-material` icon or your own svg.
- Native fields (`Input`, `Textarea`, `DateField`, `Checkbox`, `Switch`) use the normal `onChange(event)`. Components that pick a value (`Select`, `Combobox`, `RadioGroup`, `Tabs`, `SegmentedControl`, `TabBar`, `Sidebar`) use `onValueChange(value)`. Set `value` to control them or `defaultValue` to let them keep their own state.
- `useToast()` shows a toast: `toast({ message: 'Note deleted', actionLabel: 'Undo', onAction })`.
- `brand="northlight"` applies `brands/northlight/tokens.css`. Every folder in `brands/` is bundled.
- `tokens['space-4']` gives a token with autocomplete for layout styles.

## Components
- Actions: Button, IconButton, Menu, MenuItem
- Forms: Input, Textarea, Select, Combobox, DateField, Checkbox, RadioGroup, Radio, Switch, SegmentedControl
- Feedback: Alert, Toast (`useToast`), Dialog, Tooltip, Tag, Progress, EmptyState
- Content: Card, Surface, List, ListItem, Table, TableFooter, Avatar, Stat, Trend, Days, Message, Rating, Divider, Text
- Navigation and layout: TopBar, TabBar, Tabs, Sidebar, Breadcrumb, AppShell, PageHead, Toolbar, Grid, Page, Section, ActionBar
- Charts: LineChart, BarChart, DonutChart, Sparkline, HeatMap, ChartLegend

## Storybook
```sh
cd packages/react && npm install && npm run storybook
```
Opens on http://localhost:6006. The toolbar switches Light/Dark and the Tidepool/Northlight brand. Every example in `docs/examples.tsx` is a story, grouped like the docs, with the source to copy and a props table. Stories are generated from that file by `scripts/build-stories.mjs`, so they cannot drift from the docs: add an example there and it appears. The **Playground** group has hand-written stories with live controls (`stories/Playground.stories.tsx`). `npm run build-storybook` makes a static site in `storybook-static`.

## Work on it
| Command | Does |
|---|---|
| `npm run dev` | Docs site with live examples |
| `npm test` | Behavior, accessibility and tokens compared with the Figma values in `test/figma-variables.json` |
| `npm run build` | `dist/` with ES and CommonJS code, types and one stylesheet |
| `npm run docs` | Docs site as one HTML file in `docs/dist` |
| `npm run storybook` | Storybook on port 6006 |
| `npm run build-storybook` | Static Storybook in `storybook-static` |

Change a look in `css/components.css`, not here. To add an icon, add its Material name in `scripts/build-icons.mjs` and run it.

## Not built
Date ranges, multi-select and file upload. They are not in the Figma library either.
