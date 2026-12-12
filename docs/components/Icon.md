# Icon

57 outline glyphs on a 16px grid with a 1.5px stroke and round caps, drawn to match Inter at 14px. The same set is the Icon component in the Figma kit.

## Use
- `size` 16 (default) goes inside buttons, fields, menus, nav and alerts. Use 24 (2px stroke) for empty states, page headers and mobile tab bars. Avoid other sizes: the strokes leave the pixel grid and blur.
- The icon takes its color from the surrounding text through `currentColor`. Set it with text tokens only: `text-secondary` for meta, `text-accent` for selected, and `text-danger` / `-success` / `-warning` for status. Don't color a glyph differently from its label.
- Names describe the shape, not the meaning: `trash`, not `delete`. One glyph can serve several meanings.

## Accessibility
- **Next to a label:** leave out `label`. The SVG is `aria-hidden` and the text names the control.
- **Icon-only control:** name the control itself (`<button aria-label="More actions">`) and keep its target at least 24×24.
- **Standalone meaningful icon** (a status with no text): pass `label`, which renders `role="img"` with that name. Better still, add visible text.
- Status icons repeat what the words say, so color is never the only cue (WCAG 1.4.1). The `text-*` colors give at least 3:1 (WCAG 1.4.11).

## The consumer provides
- Any glyph that isn't in the set. Draw it on the same grid: 16×16 viewBox, 1.5 stroke, round caps and joins, about 1.5px inset.
