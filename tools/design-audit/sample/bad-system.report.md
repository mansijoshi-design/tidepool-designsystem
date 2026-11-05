# Design system audit

File: `sample/bad-system.css`

**Health score: 21 / 100**

MEASURED lines are counted from the file. SUGGESTED lines are judgements a designer should confirm.

| Area | Score |
|---|---|
| Colour | 12 |
| Naming | 11 |
| Spacing | 0 |
| Type and shape | 54 |
| Contrast | 33 |
| Dark mode | 0 |
| Components | 28 |

## Colour (12)
- MEASURED: 30 distinct colours in the light theme (30 raw values written straight into rules, 19 defined as variables)
- MEASURED: 6 groups of very close colours: #ffffff, #fafafa | #9e9e9e, #9aa0a6 | #1a73e8, #1b74e9 | #e0e0e0, #dadce0
- SUGGESTED: merge each group of very close colours into one colour and keep one neutral ramp. A designer should choose which value to keep.

## Naming (11)
- MEASURED: 2 of 19 colour variables are named by role (primary, danger, border...); 18 are named by appearance or number (blue, grey3...)
- SUGGESTED: rename by role (background-primary, foreground-default, border-danger). Tidepool's names are the target.

## Spacing (0)
- MEASURED: 18 distinct spacing values; 13 are off a 4px grid (2px, 3px, 5px, 7px, 9px, 10px, 13px, 14px)
- SUGGESTED: snap to the 4px scale (space-1 to space-12) and review components that visibly change.

## Type and shape (54)
- MEASURED: 8 font sizes (11px, 12px, 13px, 14px, 15px, 19px, 23px, 28px)
- MEASURED: 8 corner radii (2px, 3px, 4px, 5px, 6px, 8px, 10px, 12px)
- MEASURED: 4 different shadows
- SUGGESTED: reduce to one type scale, three radii and three shadows (sm, md, lg).

## Contrast (33)
- MEASURED: 10 of 15 text and background pairs are below 4.5:1 (.btn-primary 4.4:1, .btn-secondary 1.9:1, .btn-danger 4.4:1, .btn-new 1.9:1, .badge 1.7:1, .badge-green 4.2:1)
- SUGGESTED: darken the foreground or the fill until each pair reaches 4.5:1; confirm brand colours with the client.

## Dark mode (0)
- MEASURED: No dark mode found
- SUGGESTED: generate dark values from the repaired tokens, as the Brand Studio does.

## Components (28)
- MEASURED: 11 of 23 common components have styles: missing Checkbox, Radio, Switch, Tabs, Toast, Progress, Breadcrumb, Sidebar, Empty state, Pagination, Top bar, Divider
- MEASURED: Parallel versions: 3 unrelated button classes (.btn, .btn-new, .button) doing the same job; 2 card variants (.card, .card2)
- SUGGESTED: merge parallel versions into one component with variants, and add the missing components from Tidepool.
