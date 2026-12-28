# Tidepool CSS

Two files make a screen. Link both, then wrap the app.

```html
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=Fraunces:wght@600&display=swap">
<body data-theme="light"><div class="tp-app"> ... </div></body>
```

Tokens exist only inside an element with `data-theme="light"` or `"dark"` (put it on `<body>` or `<html>`). Switch themes by changing that attribute.

## Class pattern
Every class starts with `tp-`. A component is a base class plus modifiers: `tp-btn tp-primary tp-lg`. Modifier names match the prop values in `components.md`.

## Snippets
```html
<button class="tp-btn tp-primary">Save note</button>
<button class="tp-btn tp-outlined tp-danger">Delete</button>
<button class="tp-icon-btn" aria-label="Back"><svg class="tp-icon tp-icon-24">...</svg></button>

<div class="tp-field">
  <label class="tp-label" for="t">Title</label>
  <div class="tp-control"><svg class="tp-icon">...</svg><input id="t"></div>
  <span class="tp-help">Helper text</span>
</div>
<div class="tp-field tp-danger">...</div>      <!-- error state -->
<div class="tp-control tp-textarea"><textarea></textarea></div>

<label class="tp-choice"><input type="checkbox" class="tp-check"> Label</label>
<label class="tp-choice"><input type="radio" class="tp-radio" name="a"> Label</label>
<label class="tp-choice"><input type="checkbox" class="tp-switch" role="switch"> Label</label>

<div class="tp-alert tp-success"><svg class="tp-icon">...</svg><div><span class="tp-alert-title">Saved</span>Message</div></div>
<span class="tp-tag tp-violet">Work</span>   <button class="tp-tag tp-selected">All</button>

<article class="tp-card"> ... </article>   <!-- .tp-raised .tp-subtle .tp-tinted .tp-hero .tp-compact .tp-comfortable .tp-success .tp-danger -->
<div class="tp-scrim tp-sheet"><div class="tp-dialog" role="alertdialog">
  <div class="tp-dialog-head"><h2 class="tp-h2">Title</h2></div><div class="tp-dialog-body">...</div>
  <div class="tp-dialog-foot"><button class="tp-btn tp-danger">Delete</button></div></div></div>

<ul class="tp-list"><li class="tp-list-item"><span class="tp-avatar tp-olive">GR</span><div class="tp-list-text"><span class="tp-list-title">Groceries</span><span class="tp-list-sub">Today</span></div><span class="tp-list-trailing tp-danger">−SAR 186</span></li></ul>
<div class="tp-stat"><span class="tp-stat-label">Spent in October</span><span class="tp-stat-value">SAR 3,420</span></div>
<div class="tp-toast" role="status"><svg class="tp-icon">...</svg><span class="tp-toast-text">Note deleted</span><button class="tp-btn tp-text tp-primary tp-sm">Undo</button></div>
<div class="tp-control"><input type="date"></div>   <!-- Date field -->

<header class="tp-topbar"> ... </header>   <nav class="tp-tabbar"> ... </nav>   <div class="tp-tabs"> ... </div>
```

Motion, progress and charts (see `components/Motion`, `Progress`, `SegmentedControl`, `Charts`):
```html
<div class="tp-stagger"> <article class="tp-card tp-hero">..</article> <article class="tp-card">..</article> </div>
<div class="tp-progress tp-warning" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100" aria-label="Dining" style="--value:90"><span></span></div>
<div class="tp-segmented" role="radiogroup" aria-label="Type"><button role="radio" aria-checked="true">Expense</button><button role="radio" aria-checked="false">Income</button></div>
<div class="tp-bars" role="img" aria-label=".."><div class="tp-bar tp-selected" style="--value:62"><span class="tp-bar-value">SAR 620</span><span class="tp-bar-fill"></span><span class="tp-bar-label">Mon</span></div></div>
<div class="tp-donut"><svg viewBox="0 0 36 36" role="img" aria-label=".."><circle class="tp-donut-track" cx="18" cy="18" r="15.9155"/><circle class="tp-donut-seg tp-olive" cx="18" cy="18" r="15.9155" pathLength="100" style="--len:40;--off:0"/></svg><div class="tp-donut-center">..</div></div>
```

## Brands
For a client brand, also link `brands/<client>/tokens.css` after `tokens.css` and set `data-brand="<client>"` on the same element as `data-theme`. See `brands/README.md`.

## Rules
- Do not write one-off CSS for a component. If something is missing, say so; it needs a new prop or variant, not new styles.
- Layout (page padding, stacks, grids) can use `space-*` tokens in your own CSS; use `space-4` gutters on mobile.
- Icons are Material icons (24px glyphs, `tp-icon` shows them at 20px).
