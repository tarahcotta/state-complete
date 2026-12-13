---
name: a11y-annotate
description: Writes accessibility hand-off annotations (focus order, names/roles/states, headings, landmarks, alt text, live regions, motion) in the A11y Annotations Kit format of numbered pins plus spec cards. Use when the user runs /a11y-annotate, or asks to "annotate this for accessibility", "write a11y specs", "add focus order", "spec the ARIA" or "prepare accessibility hand-off" for a screen, flow, Figma frame or screenshot.
argument-hint: "[Figma link, screenshot, or screen description]"
---

# /a11y-annotate

Produce annotations an engineer can build from. Annotate decisions, not defaults.

## 1. Read the screen
Figma link: use the Figma connector for structure and a screenshot. Screenshot or description: work from it, and list your assumptions.

## 2. Five passes, in this order
1. **Landmarks:** header/banner, nav (name each when there are two or more), main (one), aside, footer, and the dialog when it is open.
2. **Headings:** one h1, no skipped levels. Tab labels and card meta are not headings.
3. **Focus order:** a skip link first, then every tab stop in DOM order. Composite widgets (tabs, radio groups, menus, grids) count as ONE stop with arrow keys inside. For dialogs, give initial focus, the trap, Esc, and the focus return target. Note where focus goes after an action (delete item → next item or the list heading).
4. **Name · role · state:** only where HTML doesn't already say it. That covers icon-only controls, custom widgets, changing states (aria-expanded / selected / checked / pressed / current / invalid / busy), and names that differ from the visible label (keep the visible text inside the name, WCAG 2.5.3).
5. **Media and change:** alt text (informative, decorative `alt=""`, complex with a long description), live regions (`role="status"` polite vs `role="alert"`, region present before the message), and motion (duration, the `prefers-reduced-motion` behavior, no more than 3 flashes per second).

When the screen uses State-Complete components, take each component's names, roles, states and key patterns from its section in the design system skill's `references/wcag-2.2-aa.md`, and cite the same criterion numbers on the card. Annotate only where the screen adds something the component rule doesn't already cover.

Skip what needs no annotation: text buttons, plain descriptive links, native inputs with a visible label, and focus order that simply follows reading order (one card says so).

## 3. Output
Number the pins per kind, using the kit's prefixes: Focus stop `1…n`, `Skip 1`, `Trap 1`, `N1…` (name-role-state), `Alt 1…`, `Live 1…`, `Motion 1…`, plus heading tags `H1`/`H2` and landmark labels.

For each pin, write a spec card:

```
[CATEGORY] Ref
Title: element name
Key: value lines with exact attribute names (role, aria-*, keys, focus target)
WCAG: criterion number(s)
```

Finish with a **Test script**: 5–8 keyboard and screen-reader steps that verify the annotations after build.

If the A11y Annotations Kit components (Pin, Spec card, Heading tag, Landmark region) are available in the user's Figma file and the user asks for it in Figma, place them with the Figma connector: pins next to their elements, and cards in a column to the right of the frame, in pin order. See `references/kit.md` for component names and properties.
