A Date field picks a date. Markup: a normal Field (`.tp-field` > `label.tp-label` + `.tp-control` + `.tp-help`) whose control holds `<input type="date">`.

- It uses the device's native date picker, which is accessible, localized and works on touch. A custom calendar popover is not built yet; if a design needs ranges or a month grid, say so instead of drawing one.
- Same states as Input: default, hover, focused (2px `border-primary` ring), filled, disabled, `.tp-danger` / `.tp-success` with helper text.
- Label above, always visible. Helper text shows the expected format when it is not obvious. Validate on blur ("Enter a date after today").
- Props: `status`; `state`; `label`; `value`; `helperText`; `min`; `max`.
