# Breadcrumbs

Where this page sits in the hierarchy.

## Rules
- Start at the top level, end at the current page.
- Over `maxItems` (4), the middle collapses behind a "…" button. Collapse first; what's left may wrap at 320px rather than be cut off.
- Don't use breadcrumbs for steps in a flow; use Steps.

## Accessibility
- `nav` named "Breadcrumb" with an ordered list.
- The current page has `aria-current="page"` and isn't a link.
- The "…" button is named "Show 2 more breadcrumbs".
