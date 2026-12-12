# Card

A bordered surface that groups related content, with optional header, actions and footer.

## Rules
- Use a card when its content is a unit someone can scan, act on or move. Don't wrap every section in one: nested cards and card grids that hold single lines add borders without adding structure.
- Separate with `border-subtle` and the `bg-surface` / `bg-canvas` contrast, not shadows. Shadows are for things that float (menus, dialogs).
- The footer holds actions for the whole card, right-aligned, with the primary action last.
- Making the whole card clickable? Put one real link on the title and stretch its hit area with CSS, rather than wrapping the card in a link. Screen readers would otherwise read the entire card as the link text.

## Slots
`children` (body), `actions` (header right), `footer`. The Figma Card's Body slot maps to `children`.

## Accessibility
- Renders `<section>`. With a `title`, the heading names it. Without one, pass `label`.
- Set `headingLevel` so the card's title fits the page outline: an h1 page title, then h2 sections, then h3 cards inside them. Don't skip levels.
