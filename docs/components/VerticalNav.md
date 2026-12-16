# VerticalNav

A list of navigation items, grouped into optional sections.

## Rules
- Icons are optional but should be on every item or none.
- Counts are for things that need attention (unread), not totals.
- Sections can be `collapsible`.

## Accessibility
- A `nav` named by `label`. The current item has `aria-current="page"` plus a bar and weight, not color alone.
- Collapsible section headings are buttons with `aria-expanded`.
- In a collapsed Sidebar, items keep their names for screen readers and show a tooltip on hover or focus; Esc hides it (WCAG 1.4.13).
