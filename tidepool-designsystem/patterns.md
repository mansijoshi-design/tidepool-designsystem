# Patterns

## Forms

- One column. Label above the field, always visible: never use placeholder text as the label.
- Mark optional fields "(optional)"; do not mark required ones with asterisks.
- Validate when the user leaves a field, not on every keystroke. Show errors next to the field with `foreground-danger` text, a `border-danger` outline and an icon.
- Error text says what to fix ("Enter a date after today"), not what went wrong ("Invalid input").
- Put the primary button first in reading order. A secondary or neutral button sits beside it; never two primary buttons.

## Feedback

- Inline confirmation (an alert on the page) for results that matter to the next step. Transient notifications (raised surface, `shadow-md`) for background events.
- Status always has an icon and a title word. Color alone never carries it.
- Info uses the primary tint; do not invent a fifth status hue.

## Destructive actions

- Use `background-danger` only for the final confirming button, in a dialog that names what will be lost.
- Prefer undo over confirmation when the action is reversible.
- Never make the destructive option the default focus.

## Empty and loading states

- Empty states say what the area is for and give one next step. A `display-lg` title is fine here.
- Show a skeleton on `background-subtle` for loads over a second; do not animate color.

## Mobile

- Design at 390px wide first. Touch targets are at least 44px; leave `space-2` between neighbors.
- One screen title. Root screens use `heading-lg` with a flat Top bar; detail screens show Back and `heading-md`.
- Destructive confirmations use a bottom sheet Dialog with stacked full-width buttons: the danger action first, then the cancel action.
- Prefer autosave on notes and drafts; show a quiet "Saved" confirmation rather than a blocking dialog.
