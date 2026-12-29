# Component props overview

Props are lowercase and typed, and match the Figma properties one to one. See each component's README for tokens and states.

| Component | Props |
|---|---|
| Button | variant contained|outlined|text; color primary|neutral|danger; size small|medium|large; state default|hover|pressed|focused|disabled; leadingIcon, trailingIcon, label |
| Icon button | variant, color, size, state as Button; icon (swappable); needs an accessible name |
| Input | variant outlined|filled; size; status default|danger|success; state default|hover|focused|filled|disabled|readonly; label, value, helperText, leadingIcon, trailingIcon |
| Textarea | status default|danger|success; state default|hover|focused|filled|disabled; label, value, helperText, rows |
| Select | variant outlined|filled; size; status; state default|hover|focused|open|filled|disabled; label, value, helperText, leadingIcon |
| Combobox | size; status; state default|hover|focused|open|filled|disabled; label, value, helperText |
| Checkbox | checked unchecked|checked|indeterminate; state default|hover|focused|disabled; size small|medium; label |
| Radio | checked unchecked|checked; state; size small|medium; label |
| Switch | checked unchecked|checked; state; size small|medium; label |
| Alert | variant subtle|outlined|filled; color neutral|primary|success|warning|danger; title, message, action, dismiss, leadingIcon |
| Tag | variant; color (status and five category hues); size; shape; leadingIcon, trailingIcon, dismiss |
| Surface | elevation recessed|default|subtle|raised; shadow sm|md|lg on raised only |
| Card | variant outlined|raised|subtle|tinted|hero; padding compact|default|comfortable; status default|success|danger (outlined only); media, title, description, actions (primary, secondary nested buttons) |
| Dialog | size small|medium|large; status; title, message, close, footer (nested buttons) |
| Menu / Menu item | item color default|danger; state default|hover|selected|disabled; leadingIcon, trailingIcon |
| Tooltip | placement top|bottom|left|right; title; text; leadingIcon, trailingIcon |
| Top bar | title; leading icon button (back); trailing icon buttons; flat true|false |
| Tab bar | 3 to 5 items (icon + label); current |
| Tabs | 2 to 5 items; selected |
| Empty state | title; message; one action |
| List | leading avatar|icon|none; trailing value|chevron|none; interactive true|false |
| Avatar | size small|default|large; tone neutral|violet|magenta|coral|olive|cobalt; content initials|icon|image |
| Stat | size default|small; label; value; note; noteStatus default|success|danger |
| Toast | status info|success|warning|danger; message; action |
| Date field | status; state; label; value; helperText; min; max |
| Divider | orientation horizontal|vertical |
| Table cell / row / table / footer | type header|body; align start|end; state default|hover|selected|sorted; density compact|default|comfortable; selectable, showFooter |

Class names for each component are in `css/README.md` (`tp-` + the modifier values above).

Icon slots are always `leadingIcon` and `trailingIcon`. Icons are Material icons from MUI.
