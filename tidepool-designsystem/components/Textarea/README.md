Textareas collect multi-line text: notes, descriptions, comments. Markup: `.tp-field` > `label.tp-label` + `.tp-control.tp-textarea` > `<textarea>` + `.tp-help`.

- Same control as Input: `radius-md`, `border-emphasis`, 2px `border-primary` focus ring (offset 2px), `border-danger` for errors with helper text in `foreground-danger`.
- Status: add `.tp-danger` or `.tp-success` on the field. Disabled: the `disabled` attribute on the textarea.
- Minimum height is 96px; it resizes vertically. Set `rows` for a taller default.
- Always show a visible label; placeholder text is a hint, never the label. Mark optional fields "(optional)".
- Validate on blur and say what to fix ("Write at least 10 characters").
