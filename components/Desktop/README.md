# Desktop app layer

Use for web apps at 1024px and wider. Wrap the app in `tp-app tp-desktop`, then `tp-shell` (sidebar + main).

| Class | Use |
| --- | --- |
| `tp-sidebar`, `tp-brand`, `tp-nav`, `tp-nav-item`, `tp-nav-badge`, `tp-nav-label` | Left navigation, 240px. Current page uses `aria-current="page"`. Badge counts only where something needs action. Every item has an icon and a label. |
| `tp-main`, `tp-topbar`, `tp-content` | Main column: Top bar (workspace, global search, bell, avatar), then scrolling content with `space-8` side padding. |
| `tp-pagehead` | Title and subtitle at the left, one primary Button at the right. |
| `tp-toolbar` | A row of search, filters and view toggles. |
| `tp-grid tp-cols-2|3|4` | Equal columns with `space-4` gaps. |
| `tp-breadcrumb` | Path back to the parent list. The last item is plain text. |

Also added with this layer: Tag status variants (`tp-success|warning|danger|info`), Table extras (`tp-table-wrap`, `tp-dense`, `tp-unread`, `tp-overdue`, `tp-table-foot`), Trend, Line chart, Sparkline, Legend, Heat map, Message, Rating. Snippets are in the comments of `css/components.css`.

One primary Button per view. Status is a word plus an icon, never color alone.
