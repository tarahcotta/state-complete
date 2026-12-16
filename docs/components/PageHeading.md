# PageHeading

The title of a page, section or card, with optional breadcrumbs, description, meta, actions and tabs.

## Slots
- **breadcrumbs** above the title, **meta** (dates, owner, Badges) and **description** below it.
- **actions**: at most one primary Button. Wraps under the title on narrow screens instead of overflowing.
- **tabs** under the heading for sub-pages.

## Rules
- `level="page"` once per page (an h1). Sections are h2, cards h3. Use `headingLevel` when the outline needs a different level, but never skip one.
- The title names the thing ("Checkout redesign"), not the screen type ("Project details").

## Accessibility
- Real heading elements, so screen reader users can jump between them (WCAG 1.3.1, 2.4.6).
- Actions stay in reading order after the title.
