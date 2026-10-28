Toasts confirm a background result without blocking: "Note deleted", "Saved". Markup: `.tp-toast` (`role="status"`) with a status icon, `.tp-toast-text` and an optional text Button.

- Raised surface: `background-raised`, `border-default`, `shadow-md`, `radius-md`. It floats above the content at the bottom (`.tp-toast-region`), full width on mobile, max 420px elsewhere.
- Status `success` | `warning` | `danger` | info (default); always an icon plus words. Use an Alert instead for results the person must act on.
- Prefer undo over a confirmation dialog for reversible actions: put "Undo" in the toast as a text primary small Button.
- Auto-dismiss after about 5 seconds, longer when there is an action; pause on hover and focus. One toast at a time; queue the rest. Never use a toast for errors that block the task.
- Props: `status`; `message`; `action` (optional).
