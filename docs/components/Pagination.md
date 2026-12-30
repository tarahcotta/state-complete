# Pagination

Moving through pages of results.

## Rules
- Show the range in `summary` ("Showing 41–50 of 118").
- Use `getHref` for real links so pages can be bookmarked; use `onChange` for in-place updates.
- The current page is a filled accent button.
- Previous and Next collapse to arrows on narrow screens.

## Accessibility
- `nav` named "Pagination". The current page has `aria-current="page"`.
- Number buttons are named "Page 6"; arrows are named "Previous page" and "Next page".
- Page numbers follow the size mode: 36px by default, 44px in touch.
- At the ends, Previous or Next stays visible and focusable with `aria-disabled`.
