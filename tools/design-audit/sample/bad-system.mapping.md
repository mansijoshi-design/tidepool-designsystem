# Mapping to Tidepool

File: `sample/bad-system.css`

All mappings are SUGGESTED. A designer confirms them.

## Brand inputs for the Brand Studio
- Primary: `#1a73e8` (variable named --brand)
- Secondary: none found
- Font: no distinctive font found; Client body font is Arial, Helvetica, sans-serif
- Corner radii: sm 2px, md 6px, lg 12px

## Colours

| Client colour | Used as | Becomes | Confidence | Note |
|---|---|---|---|---|
| `#ffffff` --white | bg×5, fg×10 | fg: `foreground-on-emphasis`; bg: `background-default` | high |  |
| `#1a73e8` --blue, --brand | bg×2, fg×1 | fg: `foreground-primary`; bg: `background-primary` | high |  |
| `#202124` --dark | fg×2 | fg: `foreground-default` | medium |  |
| `#80868b` --text-grey | fg×2 | fg: `foreground-subtle` | medium |  |
| `#1b74e9` --blue2 | bg×1 | bg: `background-primary` (same as `#1a73e8`) | high |  |
| `#dadce0` --grey3 | bg×1 | bg: `background-recessed` | medium |  |
| `#9aa0a6` --grey4 | fg×1, bg×1 | fg: `foreground-subtle`; bg: `background-neutral-active` | medium |  |
| `#e0392d` --red2 | bg×1 | bg: `background-danger` | high |  |
| `#f9ab00` --orange | bg×1 | bg: `background-warning` | low | warning colour used as a button fill; Tidepool keeps warning for alerts and uses one primary button |
| `#333333` | fg×1 | fg: `foreground-default` | medium |  |
| `#9e9e9e` | fg×1 | fg: `foreground-subtle` (same as `#9aa0a6`) | medium |  |
| `#1765cc` | hover×1 | hover: `background-primary-hover` | medium |  |
| `#cccccc` | bd×1 | bd: `border-default` | medium |  |
| `#555555` | fg×1 | fg: `foreground-default` | medium |  |
| `#bdc1c6` --grey5 | bd×1 | bd: `border-default` | medium |  |
| `#fafafa` --offwhite | bg×1 | bg: `background-default` (same as `#ffffff`) | high |  |
| `#f1f3f4` --grey1 | bg×1 | bg: `background-subtle` | high |  |
| `#fbbc04` --yellow | bg×1 | bg: `background-warning` | high |  |
| `#1e8e3e` --green | bg×1 | bg: `background-success` | high |  |
| `#8ab4f8` --light-blue | bg×1 | bg: `background-primary` | medium |  |
| `#fdecea` | bg×1 | bg: `background-danger-subtle` | medium |  |
| `#f44336` | fg×1 | fg: `foreground-danger` | high |  |
| `#e0e0e0` | bd×1 | bd: `border-default` | medium |  |
| `#5f6368` | fg×1 | fg: `foreground-subtle` | medium |  |
| `#e8f0fe` | bg×1 | bg: `background-primary-subtle` | medium |  |
| `#616161` | bg×1 | bg: `background-neutral-active` | medium |  |

## Spacing

| Client | Becomes | Shift |
|---|---|---|
| 2px | space-1 (4px) | +2px |
| 3px | space-1 (4px) | +1px |
| 4px | space-1 (4px) | +0px |
| 5px | space-1 (4px) | -1px |
| 7px | space-2 (8px) | +1px |
| 8px | space-2 (8px) | +0px |
| 9px | space-2 (8px) | -1px |
| 10px | space-2 (8px) | -2px |
| 12px | space-3 (12px) | +0px |
| 13px | space-3 (12px) | -1px |
| 14px | space-3 (12px) | -2px |
| 15px | space-4 (16px) | +1px |
| 16px | space-4 (16px) | +0px |
| 17px | space-4 (16px) | -1px |
| 19px | space-5 (20px) | +1px |
| 20px | space-5 (20px) | +0px |
| 22px | space-5 (20px) | -2px |
| 30px | space-8 (32px) | +2px |

## Corner radius

| Client | Becomes |
|---|---|
| 2px | radius-sm |
| 3px | radius-sm |
| 4px | radius-sm |
| 5px | radius-sm |
| 6px | radius-sm |
| 8px | radius-sm |
| 10px | radius-md |
| 12px | radius-md |
| 999px | radius-pill |

## Font sizes

| Client | Becomes |
|---|---|
| 11px | 12px step |
| 12px | 12px step |
| 13px | 12px step |
| 14px | 14px step |
| 15px | 14px step |
| 19px | 18px step |
| 23px | 24px step |
| 28px | 24px step |

## Shadows

| Client | Becomes |
|---|---|
| `0 1px 3px rgba(0,0,0,.2)` | shadow-sm |
| `0 2px 8px rgba(0,0,0,.25)` | shadow-md |
| `0 10px 40px rgba(0,0,0,.4)` | shadow-lg |
| `0 4px 12px rgba(0,0,0,.3)` | shadow-md |

## Components

| Client | Becomes |
|---|---|
| `.btn` | Button variant=primary (same job as the other plain buttons; one primary per view) |
| `.btn-danger` | Button variant=primary color=danger (final destructive step only) |
| `.btn-new` | Button variant=primary (same job as the other plain buttons; one primary per view) |
| `.btn-primary` | Button variant=primary |
| `.btn-secondary` | Button variant=outlined |
| `.button` | Button variant=primary (same job as the other plain buttons; one primary per view) |
| `.card` | Card (one component; use the raised variant) |
| `.card2` | Card (one component; use the raised variant) |
| `.badge` | Tag (status tags use status colour plus a word or icon) |
| `.badge-green` | Tag (status tags use status colour plus a word or icon) |
| `.tag` | Tag (status tags use status colour plus a word or icon) |
| `.form-field` | Input |
| `.input` | Input |
| `.select` | Select |
| `.modal` | Dialog |
| `.alert` | Alert |
| `.table` | Table |
| `.dropdown` | Menu |
| `.tooltip` | Tooltip |
| `.avatar` | Avatar |

Add from Tidepool (client has none): Checkbox, Radio, Switch, Tabs, Toast, Progress, Breadcrumb, Sidebar, Empty state, Pagination, Top bar, Divider
