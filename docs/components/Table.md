# Table

Rows of records with sortable headers, row selection, loading and empty states, and two layouts for narrow containers.

## Layouts
The table measures its own container, not the window. Below `breakpoint` (640px) it switches to `narrowLayout`:

| Layout | Use when | What changes |
|---|---|---|
| **scroll** (default) | People compare values across rows or columns: prices, logs, schedules, financial data. | Columns are kept. The table scrolls inside a focusable region labeled "Projects, scrolls sideways". The checkbox and first column stay put. A hint names how many columns there are. The page itself never scrolls sideways (WCAG 1.4.10). |
| **stacked** | People act on one item at a time: projects, orders, inbox items. | Each row becomes a card in a list (`ul`/`li`). The first column is the card title; every other field keeps its label in a `dl`. Select all and Sort by sit above the list. |

## Accessibility built in
- `caption` names the table (required; `captionHidden` hides it visually).
- The first column is the row header (`th scope="row"`).
- Sortable headers are buttons, the header cell carries `aria-sort`, and the new order is announced.
- Row checkboxes are named "Select <row>"; select-all shows a mixed state when some rows are selected.
- Loading sets `aria-busy` and shows skeleton rows; empty shows your `empty` content in one cell or card.

## Rules
- **Put the identifying column first.** It becomes the row header, the sticky column and the card title.
- **Right-align numbers** with `align: 'end'` (tabular figures).
- **Row actions must be reachable without hover.** Give icon-only actions an `aria-label` that names the row: "More actions for Checkout redesign".
- **Sorting is yours.** `onSortChange` tells you what was asked; re-order the rows and pass the new `sort` back.

## The consumer provides
- `caption`, `columns`, `rows` (with a unique `id`, or set `rowKey`).
- Optional: `sort` and `onSortChange`, `selected` and `onSelectionChange`, `rowActions`, `loading`, `empty`, `footer`, `narrowLayout`.
