# Tidepool design system: rules for AI agents

Read this before writing UI. Tokens live in `tokens.light.dtcg.json` / `tokens.dark.dtcg.json` (W3C Design Tokens format).

## Tokens
- Use **semantic tokens only** (`foreground-default`, `background-primary-hover`, `border-danger`, `space-4`, `radius-md`). Never use primitives (`teal-700`) or raw hex in components.
- Names are role-based: `<property>-<role>[-<modifier>][-<state>]`. Pick by purpose, never by appearance.
- No pixel values outside the `space-*` and `radius-*` scales. No one-off shadows; use `shadow-sm|md|lg`.
- Secondary hues (violet, magenta, coral, olive, cobalt) are for tags and charts only, never buttons or alerts.

## Build with React
- In a React app, use the components in `packages/react` (`@tidepool/react`), not the raw classes. Setup and the component list are in `packages/react/README.md`; exact props are the TypeScript types in `packages/react/src/components`.
- Wrap the app once in `TidepoolProvider` (`theme`, `brand`, `layout`) and import `@tidepool/react/styles.css`. Do not add `className` or `style` to change how a component looks; `style` is for placement only.
- React components render the same `tp-*` classes, so a style change belongs in `css/components.css`, once, for both.

### In the app at the repo root (Figma Code Layers and Figma Make)
- `import { … } from '@tidepool/react'` already works. `vite.config.ts` points it at `packages/react/src`, and `src/index.css` already loads the styles and `index.html` the fonts.
- Do not add `@tidepool/react` to the root `package.json` (`link:`, `file:` or npm) and do not import from `packages/react/dist`. `dist` is not in Git, so the build fails with "Can't resolve '@tidepool/react/styles.css'".
- Build screens in `src/`. Do not edit `packages/react` or `css/` to make one screen work.

## Build with the CSS
- Link `css/tokens.css` and `css/components.css`, set `data-theme` on `<body>`, and wrap the app in `class="tp-app"`. Use the `tp-*` classes from `css/README.md`; never copy CSS out of previews and never write one-off component styles.
- If the design needs something the library lacks, say so in your answer instead of improvising silently.

## Components
- One component per job. Need a new look? Add a prop or variant to the existing component; never create a parallel one or write one-off CSS.
- Components: Button, Icon button, Input, Textarea, Select, Combobox, Checkbox, Radio, Switch, Alert, Tag, Surface, Card, Dialog, Menu, Menu item, Tooltip, Divider, Table cell, Table row, Table, Table footer, Top bar, Tab bar, Tabs, Empty state, List, Avatar, Stat, Toast, Date field, Progress, Segmented control, Bar chart, Donut chart, Days, Sidebar, Breadcrumb, Message, Rating, Line chart, Sparkline, Heat map.
- Props are lowercase and typed: `variant`, `color`, `size`, `state`, `status`, `shape`, `density`. Icon slots are always `leadingIcon` and `trailingIcon` (never start / end).
- Figma property names match code props one to one. Full props per component: `components.md`.
- Icons are Material icons from MUI (`@mui/icons-material`), filled, 24px glyphs shown at 20px, colored by a semantic foreground token. Never draw one-off icons.
- Button: one contained primary per view; labels start with a verb; danger only for the final confirming step of a destructive action.

## Brands
- A client brand is a token override in `brands/<client>/tokens.css`, applied with `data-brand="<client>"` next to `data-theme`. See `brands/README.md`.
- Brands may change the primary colour family, one secondary tag/chart slot, `font-sans`, `font-display` and `radius-*`. Never edit components, status colours, spacing or neutrals for a brand.
- Generate brand files with Tidepool Brand Studio so contrast is checked in both themes. Do not hand-pick shades.
- Display text uses `var(--font-display)`; never name a font in a component.

## Desktop
- Wrap web apps in `tp-app tp-desktop` > `tp-shell` (`tp-sidebar` + `tp-main`). Design at 1440px wide first; see `components/Desktop`.

## Mobile
- Wrap every phone screen in `tp-app tp-mobile` and build it from `tp-page`, `tp-section` and `tp-actionbar` (see `components/Mobile`). Design at 390px wide first. Touch targets are at least 44px; page gutters `space-4`; one primary Button per screen, placed above the Tab bar.
- Navigation: Top bar for the title and back; Tab bar for 3 to 5 areas; Tabs for sibling views of one area.

## Themes and accessibility
- Every screen must work in Light and Dark. Check both before finishing.
- Text meets 4.5:1; borders and focus rings meet 3:1. Focus ring is 2px, `border-primary`.
- Status is never color alone: pair it with a word or icon.

## Checks (enforce with lint, not just this file)
- Reject raw hex, `rgb()`, and font sizes in px outside tokens.
- Build, view both themes, check mobile width, run a contrast check.
