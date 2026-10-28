Tables compare records across columns. The consumer provides the columns, rows and any selection and sort handlers. Components: Table cell, Table row, Table, Table footer.

Props: cell `type` header | body, `align` start | end, `state` default | hover | selected | sorted, `density` compact (36) | default (44) | comfortable (52). Table `density`, `selectable`, `showFooter`. Row `showSelection`.

- Header cell: `background-subtle`, `label` text, 1px `border-default` underline. Body cell: `background-default`, `body` text; secondary columns `foreground-subtle`.
- Hover: header `background-recessed`, body `background-subtle`. Selected: `background-primary-subtle`, with a checked Checkbox so selection is not shown by color alone. Header checkbox is indeterminate when only some rows are selected.
- Sorted: header label `foreground-primary` with a 2px `border-primary` underline and a chevron (down descending, up ascending); body cells `background-subtle`.
- Table: `radius-lg`, `border-default`. Footer: summary in `caption` plus Previous / Next buttons.
- Align numbers to the end and text to the start. Use real table markup; sortable headers expose `aria-sort`.
