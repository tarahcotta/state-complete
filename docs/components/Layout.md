# Layout

Four primitives: **Divider**, **Container**, **MediaObject** and **ListContainer**.

## Divider
- Plain, with a label ("or"), or with an action ("Show more").
- Decorative by default (`aria-hidden`). Set `decorative={false}` only when the break means something a screen reader user should hear.

## Container
- Caps line length: `narrow` 640px for forms and reading, `default` 1024px, `wide` 1280px for data.
- Pads 16px at 320px so nothing touches the screen edge.

## MediaObject
- An avatar or thumbnail beside text. Top-aligned by default so the media stays with the first line when text wraps; use `center` only for one-line rows.

## ListContainer
- `card` on a plain page, `flush` inside a Card, `separated` for standalone objects.
- Each child becomes an `<li>`. Name the list with `label` when there's no visible heading.

## Accessibility
- Cards in a grid stack to one column at 320px (WCAG 1.4.10).
