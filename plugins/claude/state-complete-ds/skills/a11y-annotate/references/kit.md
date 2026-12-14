# A11y Annotations Kit — Figma components

Kit: https://www.figma.com/community/file/1714061036849737376/a11y-annotations-kit (Figma Community; work in the user's duplicate, which has the same pages: Cover, How to use, Annotations, Example)

| Component | Type | Properties |
|---|---|---|
| Pin | Component set | Kind = Focus stop, Skip link, Focus trap, Name-role-state, Image, Live region, Motion · Number (text) |
| Spec card | Component set | Category = Focus stop, Skip link, Focus trap, Name-role-state, Heading, Landmark, Image, Live region, Motion · Ref, Title, Details (text) |
| Heading tag | Component | Level (text "H1"), Heading text (text), Show text (boolean) |
| Landmark region | Component (resize the instance) | Landmark (text "<main>"), Name (text), Show name (boolean) |

Colors live in the "Annotation" variable collection: annot/focus #a21caf, annot/name-role-state #1d4ed8, annot/structure #0f766e, annot/image #c2410c, annot/live #15803d, annot/motion #92400e. White text passes at least 5:1 on each.

Placement: a pin sits just outside the element's top-right or left edge, never covering its label. Heading tags sit in the gutter left of the heading. Cards go 60px to the right of the frame, two columns of 296px, 16px gap.

WCAG map: focus 2.4.3 / 2.4.7 / 2.4.1 / 2.1.2 · name-role-state 4.1.2 / 2.5.3 · headings and landmarks 1.3.1 / 2.4.6 · images 1.1.1 · live regions 4.1.3 · motion 2.2.2 / 2.3.1 (2.3.3 is AAA).
