A List shows rows of related items: transactions, contacts, settings. Markup: `ul.tp-list` > `li.tp-list-item` > optional `.tp-avatar`, `.tp-list-text` (`.tp-list-title` + `.tp-list-sub`), optional `.tp-list-trailing`.

- Rows are at least 56px tall with a 1px `border-default` divider between them; the last has none. `.tp-inset` adds `space-4` side padding when the list sits on a page edge.
- Tappable rows use `<a>` or `<button>` with `.tp-interactive`: hover `background-subtle`, pressed `background-recessed`, focus ring 2px `border-primary`.
- Trailing text is for a value or status (an amount, a date). Color it with `.tp-danger` or `.tp-success` only when it also carries a sign or a word ("−SAR 186"), never color alone.
- Title is one line; subtitle is secondary information in `foreground-subtle`. Truncate, never wrap, the title.
- Props: `leading` avatar|icon|none; `trailing` value|chevron|none; `interactive` true|false.
