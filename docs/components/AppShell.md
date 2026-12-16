# AppShell

The page frame: header, navigation, main content and footer, as real landmarks, with a skip link first.

## Layouts
- **stacked**: header on top, content below. Small apps and marketing pages.
- **sidebar**: navigation in a left column. Apps with more than five destinations.
- **multi-column**: sidebar plus an `aside` for secondary content (filters, details).

## Rules
- One AppShell per page. Put page content in `children`; it renders inside `<main>`.
- Below 768px the sidebar moves behind a header menu button. Keep the header short enough for 320px.
- Don't put primary actions in the footer.

## Accessibility
- The first Tab stop is "Skip to main content", which moves focus to `<main>` (WCAG 2.4.1).
- `header`, `main`, `footer` and the optional `aside` (named by `asideLabel`) are landmarks.
- The narrow-screen menu button has `aria-expanded` and `aria-controls`. Esc closes the menu and returns focus to the button.
