---
name: state-complete-design-system
description: The State-Complete Components design system (tokens, components, states, writing rules, WCAG AA baseline). Use whenever building, mocking up, styling, theming or reviewing UI, screens, pages, forms, components or front-end code for this user, or when asked to "use my design system", "use State-Complete", "match my kit", or to pick colors, type, spacing, icons or component states.
---

# State-Complete Components

Apply this system to any UI work. Every component ships every state it can be in, and every color is a semantic token that works in Light and Dark.

## Sources (read only what the task needs)
- `references/tokens.json`: all tokens. Colors carry `light` and `dark` values; spacing, radius, type and the focus-ring shadow follow.
- `references/components.md`: usage rules for Button, TextField, Checkbox, Toggle, Badge, Alert, Tabs, Card and Icon.
- `references/index.d.ts`: component props.
- `references/bundle.js` + `references/bundle.css`: a working React 18 implementation on `window.StateKit` (no build step). Reuse it in HTML artifacts and prototypes instead of rewriting components. Load React 18 UMD from jsDelivr first.
- `references/icons.json`: 57 outline glyphs (16×16 viewBox, 1.5 stroke, `currentColor`), keyed by name.
- `references/brand-book.md`: principles, content rules, the full color-role table, the slots model, and how to re-theme.
- `references/wcag-2.2-aa.md`: when a component passes WCAG 2.2 AA. Two baselines, 33 component-level criteria (pass rule + how to test), and the extra rules for each of the 39 components. Read the section for every component you build or review.

## Non-negotiables
1. **Tokens only.** Use `--bg-*`, `--text-*`, `--border-*`, `--spacing-*`, `--radius-*`, `--focus-ring`. Never use raw hex in component code. Emit the tokens as CSS custom properties for `:root, [data-theme="light"]` and `[data-theme="dark"]`, taken from tokens.json.
2. **Design every state.** For each interactive element, cover default, hover, pressed, focus-visible, disabled, and loading where an action takes time. For each data region, cover loading, empty (first use and no results), error, partial and success. If a state is intentionally left out, say so.
3. **Buttons stay enabled.** Validate on click, show inline errors, and move focus to the first invalid field. If a button truly can't act, use `aria-disabled="true"` (not `disabled`) with a visible reason.
4. **AA in both themes.** Text 4.5:1 (3:1 at 24px+). Control boundaries, focus rings and meaningful icons 3:1. Targets at least 24×24. Use the existing pairs: they are pre-checked. Anything new gets checked before it ships.
5. **`text-on-accent` flips to dark ink in Dark** because the accent turns light. Never hard-code white on accent.
6. **One primary action per view.** Danger fill only for destructive actions. Status always pairs color with words or an icon.
7. **Focus:** `box-shadow: var(--focus-ring)` on `:focus-visible` for every interactive element.
8. **Pass WCAG 2.2 AA, component by component.** A component passes when its baseline (every component: 1.4.1, 1.4.3, 1.4.4, 1.4.10, 1.4.12; interactive adds 1.4.11, 2.1.1, 2.4.7, 2.5.8, 3.2.1, 4.1.2) and the rules listed for it in `references/wcag-2.2-aa.md` all pass, in Light and Dark, at 320px and at 200% zoom. When you build a component, meet each rule. When you review one, report each criterion as passes, fails or not testable here. Never claim a pass you could only check in code (keyboard, screen reader, zoom) from a design file or screenshot.

## Writing rules
- Buttons: verb + object ("Save changes", "Send invite"). Never "OK" or "Submit".
- Errors: what happened + how to fix it. Never blame the user.
- Sign-in: generic pattern "Email or password is incorrect"; identifier-first pattern may say "No account found for {email}". Password reset always confirms neutrally.
- Destructive confirmations name the object and the scope, and say it can't be undone.
- Sentence case everywhere. Empty states explain what goes there and offer one action.

## Type, space, shape
Inter (UI) and Roboto Mono (IDs, codes, shortcuts), self-hosted. Styles: display 40/48 700 (32/40 under 640px; empty states and first-run only), heading-l 24/32 600 (h1), heading-m 20/28 600 (dialog titles, h2), heading-s 16/24 600 (cards and sections), body-m 14/20, body-s 12/16, label-m 14/20 500, label-s 12/16 500, mono-s 12/16. The heading level follows the outline, not the size. Numbers that change or line up use tabular-nums. Running text is 65ch max. Spacing 2/4/8/12/16/24/32/48. Radius 4 (checkbox, badge), 8 (button, input), 12 (card, dialog), full (toggle, avatar). Flat surfaces: border-subtle plus the canvas/surface contrast. Shadows only for floating layers.

## Icons
Use only glyphs from icons.json at 16 (default) or 24 (stroke 2). Decorative next to a label: `aria-hidden`. Icon-only control: `aria-label` on the control and a 24×24 target. Names describe shapes, not meanings.

## Sizes
Controls come in four sizes set by a container attribute, not per component: `data-size="sm"` (dense tools), default md, `"lg"`, `"touch"` (phones: 44px targets, 16px input text). Pick one per region; don't mix sizes inside a form. In Figma it's the **Size** variable mode on the frame.

## Components that exist only in Figma
Avatar, Dropdown, Textarea, Radio group, Action panel, Form layout, Sign-in form, Password reset, Data list, Grid list, Feed, Description list, Stats, Calendar, Notification, Drawer, Breadcrumbs, Pagination, Progress/Steps, Vertical nav, Sidebar, Navbar, Command palette, Headings, Layout primitives, App shell. When building one of these in code, follow the tokens and rules above, and say that it's a new implementation and not from the bundle.

Figma kit: https://www.figma.com/community/file/1713411722747473225/state-complete-components-kit (duplicate it from Community) · Published system: https://claude.ai/artifact/NZzaEoEvPEpBEngPCsczpq
