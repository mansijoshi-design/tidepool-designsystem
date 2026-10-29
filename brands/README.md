# Brands

A brand is a token override for one client: primary colour family, optional secondary (tag and chart) colour, fonts and corner radius. Components never change.

## Use a brand
```html
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<link rel="stylesheet" href="brands/northlight/tokens.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600&family=Bricolage+Grotesque:wght@400;600&display=swap">
<body data-theme="light" data-brand="northlight"><div class="tp-app"> ... </div></body>
```
`data-brand` goes on the same element as `data-theme`. The brand file must load after `tokens.css`.

## What a brand may set
- `foreground-primary*`, `background-primary*`, `border-primary*` (light and dark).
- One tag and chart slot: `tag-background-<hue>` and `tag-foreground-<hue>`. The class name stays, for example `tp-coral`.
- `font-sans`, `font-display`, `radius-sm|md|lg`.

## What a brand may not set
Status colours (success, warning, danger), the other secondary hues, neutrals, spacing, touch targets, shadows. Never edit `css/components.css` for a brand.

## Make a brand
Use Tidepool Brand Studio. It darkens the primary colour where white button text would fail 4.5:1, derives hover, active and tinted states, checks contrast in light and dark, and exports this file. Paste its Claude Code prompt to add the brand through a pull request.

## Before shipping a brand
- Contrast checks all pass in the Studio, and the client has seen the preview.
- Fonts are licensed for web embedding and cover every script the product uses.
- Check one screen in light and dark, at desktop and mobile width.

## Files
- `northlight/tokens.css`: example brand. Fictional, for testing.
