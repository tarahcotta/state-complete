# State-Complete Components

A neutral, platform-agnostic UI kit in which every component ships every state it can be in: default, hover, pressed, focus, disabled, loading, empty, error, partial and success. Each state comes with the reason it looks the way it does.

The source is the Figma file [State-Complete Components Kit](https://www.figma.com/community/file/1713411722747473225/state-complete-components-kit) (on Figma Community; duplicate it to use it): 60+ component sets in 11 batches, four built page examples, and Light and Dark modes. This system carries its tokens, its rules, and 14 of its components as live React.

## Principles

1. **Design the unhappy paths first.** A component isn't finished until loading, empty, error and disabled are drawn. Engineers fill gaps on their own, and the results rarely match.
2. **Every state carries its reason.** The Figma matrices pair each state with its trigger and a USE WHEN / AVOID note. Keep that habit in code comments and PR descriptions.
3. **Tokens, not values.** Every color is a semantic token (`bg-*`, `text-*`, `border-*`). Theming swaps values; component code never changes.
4. **Accessible by construction.** AA contrast in both themes, 24×24 minimum targets, visible focus, and the right ARIA built into each component, not added afterwards.
5. **Neutral on purpose.** One accent hue, gray everything else, no gradients or decorative shadows. The kit should disappear under your brand.

## Content fundamentals

- **Buttons say what happens:** verb + object. "Save changes", "Send invite", "Delete project". Never "OK", "Submit", "Yes".
- **Errors say what happened and how to fix it:** "Add the domain after @, like name@example.com", not "Invalid email". Never blame the user.
- **Sign-in doesn't reveal which accounts exist** in the generic pattern: "Email or password is incorrect." The identifier-first pattern asks for the email on its own step, so it can say "No account found for sam@acme.com". Choose the pattern deliberately: identifier-first trades enumeration resistance for clarity. Rate-limit it either way.
- **Password reset always confirms neutrally:** "If an account exists for that email, a reset link is on its way."
- **Destructive confirmations name the object and the scope:** "Removes Acme Studio, its 24 projects and all files for every member. This can't be undone."
- **Sentence case everywhere**, including buttons, titles, table headers and group headings. Numerals for numbers ("3 days").
- **Empty states teach and offer one action:** what goes here, why it's useful, and the button that creates the first one.

## Visual foundations

### Color
Two themes, Light and Dark, with the same token names. Pick tokens by role:

| Role | Tokens | Rule |
|---|---|---|
| Page and surfaces | `bg-canvas`, `bg-surface`, `bg-subtle` | Canvas is the page and the inside of inputs; surface is panels, footers and the shell; cards are canvas; subtle is quiet fills. |
| Action | `bg-accent` (+ hover, pressed), `text-on-accent` | One primary action per view. |
| Destruction | `bg-danger` (+ hover, pressed) | Delete and revoke only. Errors use `text-danger`, `border-danger` and `bg-danger-subtle`. |
| Status | `bg-{success,warning,danger}-subtle` + matching `text-*` | Always paired with words or an icon. |
| Text | `text-primary`, `text-secondary` | Secondary is for helper and meta text. Its lowest pair is 4.57:1 on `bg-subtle` in Light. |
| Lines | `border-default` (controls, ≥3:1), `border-subtle` (dividers and card edges, decorative), `border-focus`, `border-danger` | A control's boundary always uses `border-default`, read-only fields included. |
| Disabled | `bg-disabled`, `text-disabled`, `border-disabled` | Fail contrast on purpose (WCAG exempts disabled controls). Never use them for placeholders or readable content. |

`text-on-accent` flips from white to near-black in Dark, because `bg-accent` turns light (#818cf8) there. Don't hard-code white on accent.

### Type
Inter for UI text and Roboto Mono for code. Both are self-hosted as variable fonts in `fonts/` (Inter under the SIL Open Font License 1.1, Roboto Mono under Apache 2.0), so nothing depends on Google Fonts.

| Style | Size / line | Weight | Use | Usual level |
|---|---|---|---|---|
| `display` | 40/48 (32/40 below 640px) | 700 | Empty states and first-run headers only, one per page. Not marketing heroes. | h1 |
| `heading-l` | 24/32 | 600 | Page title; stat values | h1 |
| `heading-m` | 20/28 | 600 | Dialog and drawer titles, major sections | h2 |
| `heading-s` | 16/24 | 600 | Card, form-section and panel titles | h2–h3 |
| `body-m` | 14/20 | 400 | Default text, field values | — |
| `body-s` | 12/16 | 400 | Helper text, field error messages, metadata. | — |
| `label-m` | 14/20 | 500 | Buttons, labels, tabs, menu items | — |
| `label-s` | 12/16 | 500 | Badges, counts, overlines | — |
| `mono-s` | 12/16 | 400 | IDs, keys, codes, shortcuts (`ws_8F2kQ9`, ⌘K) | — |

**The heading level follows the page outline, not the size.** A `heading-s` card title can be an h2 when it sits directly under the page title. Never skip levels.

**Numbers that change or line up** (counts, stats, prices, tables, pagination, calendars) use tabular figures: `.tabular-nums`, or `font-variant-numeric: tabular-nums`. In Figma, turn on Tabular figures in the text's Type details.

**Line length:** keep running text to 45–75 characters per line (`.prose`, `max-width: 65ch`). Alerts and card bodies already do this.

### Space and shape
Spacing runs `spacing-2xs` (2) to `spacing-3xl` (48) on a 4/8 grid: 16 inside cards, 24 between cards, 32 page gutters. Radius: `radius-sm` 4 (checkboxes, badges), `radius-md` 8 (buttons, inputs), `radius-lg` 12 (cards, dialogs), `radius-full` (toggles, avatars).

### Depth
Flat by default: surfaces separate with `border-subtle` and the canvas/surface contrast. Only floating layers (menus, dialogs, toasts) get elevation, and the scrim behind dialogs is `bg-scrim`.

### Focus
Every interactive element shows `--focus-ring` on `:focus-visible`: a 2px ring with a 2px gap in the canvas color, so it stays visible against accent fills in both themes.

## Sizes
Controls have four sizes, set once on a container with `data-size` (CSS) or the **Size** variable mode (Figma). Components never take a size prop, so a whole form or toolbar changes together.

| Mode | Control height | Use for |
|---|---|---|
| sm | 32 | Dense tools, table toolbars, filters. Checkbox and radio rows stay 24px (WCAG 2.5.8). |
| md (default) | 40 | Most product UI. |
| lg | 48 | Marketing, onboarding, one-question screens. |
| touch | 44 | Phones and kiosks. Every target at least 44px, input text 16px so iOS doesn't zoom on focus. Exceptions: links inside a sentence, and calendar days at 320px, which are 44 tall but 41 wide so a week fits. |

Use one size per region. Mixed sizes in one form read as a hierarchy that isn't there.

## Responsive behavior
- **Every Figma component is auto layout**, down to icon frames. Overlay shapes (status dots, focus rings, progress fill) are absolute children pinned or scaled inside an auto layout parent.
- **Containers fill their parent:** fields, menus, listboxes, alerts, cards, forms, tables, toasts. Long text wraps. Single-line values (Select, Combobox) truncate with an ellipsis.
- **Content-sized components hug:** Button, Badge, Tab, Crumb, Step, Button group, Avatar group. Don't stretch them: put them in a container that does the stretching.
- **Real minimum widths:** Sign-in and Password reset 280 (a 320px phone minus margins), Calendar (7 columns), Table (scrolls horizontally in code), Pagination (its page list).
- **Row patterns:** Breadcrumbs collapse their middle first, then wrap if they still don't fit, Pagination spreads across the width, Steps share it equally.
- **In code**, every component is tested at a 320px viewport. Tabs scroll sideways inside their own list (with an inset focus ring, so scrolling can't clip it), and arrow keys scroll the focused tab into view.

## Iconography
57 original outline glyphs (the **Icon** component in code and in Figma; SVGs in the Icons asset group). They sit on a 16px grid with a 1.5px stroke and round caps and joins, sized to match Inter at 14px. Use 16 by default and 24 (2px stroke) for empty states and page headers. Color comes from `currentColor`, so set it with `text-*` tokens. Interactive icons sit in 24×24 hit areas. Icons next to a text label are `aria-hidden`. An icon-only control needs an `aria-label` on the control. Names describe shapes (`trash`), not meanings (`delete`).

## Accessibility baseline (WCAG 2.2 AA)
A component passes WCAG 2.2 AA when every criterion that applies to it passes, in Light and Dark, at 320px wide and at 200% zoom, checked in code. What applies is its baseline plus the rules listed for that component in [`wcag-2.2-aa.md`](wcag-2.2-aa.md), which is the same text as the Figma file's WCAG 2.2 AA page and each component's “Passes WCAG 2.2 AA when” section.
- **Every component:** 1.4.1 Use of Color · 1.4.3 Contrast · 1.4.4 Resize Text · 1.4.10 Reflow · 1.4.12 Text Spacing.
- **Every interactive component adds:** 1.4.11 Non-text Contrast · 2.1.1 Keyboard · 2.4.7 Focus Visible · 2.5.8 Target Size · 3.2.1 On Focus · 4.1.2 Name, Role, Value.

What the kit already shows:
- **Contrast:** 4,340 text layers in the Figma file were checked against the backgrounds they actually sit on, in both themes: 0 failures. The token-pair audit (76 pairs) also passes. Control boundaries and focus rings meet 3:1.
- **Targets:** 24×24 minimum, 44×44 in touch. Close buttons on Alert, Notification, Modal and Drawer use a 24px hit area around a 16px icon (44px in touch).
- **Disabled buttons:** prefer enabled buttons that validate on click and move focus to the first error. When a button must be unavailable, use `aria-disabled` (still focusable and announced), not the `disabled` attribute.
- **Live regions:** a danger alert uses `role="alert"`; info, success and warning use `role="status"`. Toasts are polite, except errors, which use `role="alert"`.
- **Motion:** spinners slow down and toggles stop animating under `prefers-reduced-motion`.
- **Not proven by design files:** keyboard behavior, screen reader output, reflow at 320px (1.4.10), zoom (1.4.4) and text spacing (1.4.12). Each criterion in `wcag-2.2-aa.md` has a test; run them in code. Page-level criteria (page title, language, captions, consistent help) are the product's job, not the kit's.

## Slots
The Figma components use native slots (Button Leading/Trailing, Text field Leading/Trailing, Data list Items, Card Body, Alert Actions and others). In code, a slot is a prop that takes React nodes: `leading`, `trailing`, `actions`, `footer`, or `children`. Put kit components or your own content in them, the same way you'd drop instances into a Figma slot.

## Your own colors
Re-theme by changing token values, never component CSS:
1. Replace `bg-accent`, its hover and pressed steps, `text-accent` and `border-focus` with your brand hue, in both themes.
2. Re-check `text-on-accent` on all three accent fills (4.5:1). If your brand hue is light, switch `text-on-accent` to dark ink.
3. Keep `border-default` at 3:1 or more against `bg-canvas` and `bg-surface`.
4. Re-run a contrast check in both themes before shipping.

## Components here
Button, TextField, Checkbox, Toggle, Badge, Alert, Tabs, Card, Icon, Select, Combobox, Modal, Table and ButtonGroup: live React on `window.StateKit`, with all states in each preview.

## Not synced
- **Remaining Figma components**, still designed in Figma only: Button group, Avatar, Dropdown, Textarea, Radio group, Select, Combobox, Action panel, Form layout, Sign-in form, Password reset, Data list, Table, Grid list, Feed, Description list, Stats, Calendar, Notification, Modal dialog, Drawer, Breadcrumbs, Pagination, Progress bar and Steps, Vertical nav, Sidebar, Navbar, Command palette, Headings, Divider, List container, Media object, Container, App shell.
- **Effects:** none are defined in the source file. The focus ring is the only shadow.
- Primitive palette (gray, indigo, red, green, amber scales): only the semantic tokens are carried over.
