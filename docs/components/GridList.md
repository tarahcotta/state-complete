# GridList

Cards in a responsive grid: files, projects, media.

## Rules
- One column at 320px; set `minColumnWidth` for wider cards.
- The title link stretches over the whole card, so the card is one target.
- Selection uses a checkbox per card, not the card click.

## Accessibility
- A named list. Each checkbox is named "Select <title>".
- Thumbnails are decorative by default; the title names the card.
- Loading sets `aria-busy` with skeleton cards.
