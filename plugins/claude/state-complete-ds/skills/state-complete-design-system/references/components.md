# Component guidelines

## Alert

An inline message about the page or a task: what happened, what it means, and what to do next.

## Tones
- **info**: context worth knowing (maintenance, a new limit).
- **success**: a background action finished.
- **warning**: something will go wrong soon unless someone acts (trial ending, storage nearly full).
- **danger**: something failed or is blocked now.

## Rules
- Title says the situation, body says the consequence or the fix, and at most one or two actions.
- **Dismissible only when ignoring it is safe.** Leave out `onDismiss` for a danger alert the user still has to resolve.
- Errors tied to a single field go under that field (TextField `error`), not in a page alert. A page alert can summarize them and link to each field.
- Confirming something the user just did belongs in a toast (Notification in the Figma kit), not here.

## Accessibility
- `danger` renders `role="alert"` (announced immediately). Other tones render `role="status"` (announced when the screen reader is idle). Insert the alert into a container that already exists on the page; live regions mounted at the same moment as their content are often skipped.
- The icon is decorative. The tone is also in the title, so color is never the only signal.
- The dismiss button is 24×24 (WCAG 2.5.8) with `aria-label="Dismiss"`. Override it with `dismissLabel` to name what's being dismissed.

## Badge

A short, read-only status label: Draft, In review, Published, Failed.

## Rules
- **Words carry the meaning, color supports it.** "Failed" in red, never a red dot alone. About 1 in 12 men can't tell red from green apart.
- **Tone follows meaning, not decoration:** neutral (inactive or draft), accent (in progress or selected), success (done), warning (needs attention soon), danger (failed or blocked).
- One to two words. Longer statuses belong in an Alert or helper text.
- Badges aren't interactive. For a removable filter, build a chip with its own button.

## The consumer provides
- The status text, and the mapping from your data states to the five tones. Write it down so "Expiring" doesn't end up red in one view and amber in another.

## Accessibility
- Every tone's text passes 4.5:1 on its own tint in both themes. Watch for one placement: a neutral badge on a row in its hover state shares the same `bg-subtle` fill, so the pill disappears. Use `dot` there, or the accent tone.

## Button

A button starts an action on the current page: save, send, delete, open a dialog.

## When to use
- **Primary**: the one action that finishes the task in this view. One per view, so the next step is never in doubt.
- **Secondary**: every other action, including Cancel.
- **Danger**: actions that destroy data (delete, remove, revoke). Not for errors, and not as decoration.
- To go to another page, use a link. Links navigate and buttons act; screen readers announce them differently.

## States
Default, Hover, Pressed, Focus, Disabled and Loading are all designed, because engineers otherwise invent the missing ones and they never match.

## Keep it enabled
Prefer an enabled button that validates on click: show the inline errors, then move focus to the first invalid field. Disabled buttons don't say what's missing.
When a button truly can't act, `disabled` sets `aria-disabled="true"`, not the HTML `disabled` attribute. The button stays in the tab order, screen readers still announce it, and clicks do nothing. Put the reason in visible text and pass its id as `disabledReasonId`.

## Loading
`loading` swaps the leading icon for a spinner and sets `aria-busy`. The label stays, so the width doesn't jump, and repeat clicks are ignored. Use it for actions that take longer than about 300 ms.

## The consumer provides
- The label: a specific verb and object ("Save changes", "Send invite"), not "OK" or "Submit".
- Icons for the `leading` / `trailing` slots: 16px and decorative (`aria-hidden`). An icon-only button needs an `aria-label`.

## Accessibility
- Focus ring: `--focus-ring` with a 2px gap, so it stays visible on accent fills in both themes.
- Target is 36px tall (WCAG 2.5.8 asks for at least 24×24).
- Label contrast: `text-on-accent` on `bg-accent` passes 4.5:1 in Light and Dark, including hover and pressed.

## ButtonGroup

A row of joined buttons for picking one option (a segmented control) or turning several on (a toggle group).

## Two types, two behaviors
| `type` | Use for | Built as | Keyboard | Selected shows |
|---|---|---|---|---|
| `single` (default) | One choice: Day / Week / Month, List / Board | `role="radiogroup"` with radios | Tab enters on the selected item; arrows move and select, skipping disabled items; Tab leaves | Tint, inner accent ring, 600 weight |
| `multiple` | Several can be on: Bold / Italic / Underline, filters | `role="group"` with `aria-pressed` buttons | Each item is a Tab stop; Space or Enter toggles | The same, plus a leading check |

The selected style and the behavior must match. A check says "several can be on", so a single-choice group ignores `indicator="check"` and warns in the console.

## Built in
- **Shared borders that never change with state.** Items overlap by 1px so neighbors share one border. Hover, selected and focus are drawn inside the item (inset shadows), where the next item can't paint over them. In forced-colors mode they switch to outlines.
- **No layout shift.** Each label reserves its 600-weight width in every state, so selecting never moves the group. Check mode adds an icon when an item turns on; use `fill` when the group sits in a tight space.
- **Focus ring:** 2px focus color inside the border plus a 1px gap.
- **Sizes:** follows `data-size` like the other controls.

## Rules
- Single-choice groups always have something selected. If "none" is valid, add it as an option ("All", "Any").
- Two to five short options. More than that, or long labels: use Select.
- A disabled item explains itself nearby ("Month view needs a paid plan"); a dimmed label alone doesn't say why.
- Don't use a ButtonGroup for navigation between pages or panels: use Tabs.

## The consumer provides
- `label` (always; hide it with `labelHidden` only when a visible heading already names the group), `options`, `value` and `onChange`.

## Card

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

## Checkbox

An independent yes/no choice that takes effect when the form is submitted.

## When to use
- One opt-in ("Email me updates"), or several independent choices in a list.
- **Not** for settings that apply immediately: use Toggle. **Not** for choosing exactly one option: use a radio group.

## Rules
- Word the label so that checked means yes: "Email me updates", not "Don't email me".
- The whole row (box + label) is the click target, at least 24px tall.
- **Mixed** (`checked: 'mixed'`) is only for a parent whose children are partly checked. Clicking it checks all of them.
- The input is a real `<input type="checkbox">`, so Space toggles it, it submits with the form, and screen readers announce checked, not checked and mixed without extra ARIA.

## The consumer provides
- `label`, and an optional `description` for consequences ("For 30 days on this browser").
- Group several checkboxes in a `<fieldset>` with a `<legend>` that names the question.

## Accessibility
- The box outline is `border-default` (3:1 against the background, WCAG 1.4.11). The checked fill is `bg-accent`, with the checkmark in `text-on-accent`.
- Focus draws `--focus-ring` around the box.

## Combobox

A text input that filters a list of options as people type (WAI-ARIA 1.2 combobox with a listbox popup).

## Keyboard
Type to filter. ↓ opens the list and moves down, ↑ moves up, Enter chooses, Esc closes the list and a second Esc clears the value, Tab leaves. The highlighted option is tracked with `aria-activedescendant`, so focus stays in the input.

## Rules
- **The result count is announced politely** ("5 results", or the empty text), so screen reader users know the list changed.
- **Nothing is chosen until people choose it.** Typed text that doesn't match a chosen option is put back on blur; free text is not a value.
- **"No matches" offers a way forward** in your `emptyText` when you can: "No matches. Check the spelling or browse all cities."
- **Use Select instead for short lists** people scan rather than search.

## The consumer provides
- `label`, `options` (with optional `description` per option), `helper` or `error`.
- `value` and `onChange`, called with the option's value, or `null` when cleared.

## Icon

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

## Modal

A dialog that blocks the page until people respond, built on the native `<dialog>` element with `showModal()`.

## Behavior
- **Focus:** moves to the first field or button in the body (or `initialFocusRef`) when it opens, wraps with Tab and Shift+Tab, and returns to the trigger when it closes.
- **The page behind is inert** and doesn't scroll.
- **Esc, the backdrop and Close all call `onClose`** with the reason. Set `dismissible={false}` only when a choice is required; then provide the choice in the footer.
- **Named by its title** (`aria-labelledby`) and described by `description` (`aria-describedby`).
- **At 320px** it fits the screen with a 16px margin, the body scrolls inside, and footer buttons stack full width with the main action on top.

## Rules
- **Use a modal only when people must answer before going on.** For information or optional tasks, use a Drawer, an inline panel or a new page.
- **Destructive confirmations name the object and the consequence:** title "Delete Checkout redesign?", description "The project and its 31 files are deleted for everyone. This can't be undone." The danger button repeats the verb: "Delete project".
- **Footer order:** cancel first, main action last.
- **Don't stack modals.** If a modal needs another one, it should be a page.

## The consumer provides
- `open` and `onClose` (you control visibility), `title`, `description`, body content and `footer` buttons.

## Select

A native `<select>` with the kit's label, helper and error. Use it for picking one option from a known list.

## Rules
- **Native on purpose.** Phones show their own picker, and keyboard, type-ahead and screen reader support come with the element. Don't rebuild it as a custom listbox unless options need rich content.
- **Over about 15 options, or when people know what they're looking for, use Combobox** so they can type.
- **Choosing never submits or navigates** (WCAG 3.2.2). Apply the choice with the form's own action.
- **A placeholder is a disabled first option** ("Choose a time zone"), not a fake choice like "None".
- **Sort options in the order people expect:** alphabetical, by frequency, or by a natural order (sizes, dates). Say which in the helper if it isn't obvious.

## The consumer provides
- `label`, `options`, and `helper` or `error` text.
- `value` and `onChange` (controlled), or `defaultValue`.

## Table

Rows of records with sortable headers, row selection, loading and empty states, and two layouts for narrow containers.

## Layouts
The table measures its own container, not the window. Below `breakpoint` (640px) it switches to `narrowLayout`:

| Layout | Use when | What changes |
|---|---|---|
| **scroll** (default) | People compare values across rows or columns: prices, logs, schedules, financial data. | Columns are kept. The table scrolls inside a focusable region labeled "Projects, scrolls sideways". The checkbox and first column stay put. A hint names how many columns there are. The page itself never scrolls sideways (WCAG 1.4.10). |
| **stacked** | People act on one item at a time: projects, orders, inbox items. | Each row becomes a card in a list (`ul`/`li`). The first column is the card title; every other field keeps its label in a `dl`. Select all and Sort by sit above the list. |

## Accessibility built in
- `caption` names the table (required; `captionHidden` hides it visually).
- The first column is the row header (`th scope="row"`).
- Sortable headers are buttons, the header cell carries `aria-sort`, and the new order is announced.
- Row checkboxes are named "Select <row>"; select-all shows a mixed state when some rows are selected.
- Loading sets `aria-busy` and shows skeleton rows; empty shows your `empty` content in one cell or card.

## Rules
- **Put the identifying column first.** It becomes the row header, the sticky column and the card title.
- **Right-align numbers** with `align: 'end'` (tabular figures).
- **Row actions must be reachable without hover.** Give icon-only actions an `aria-label` that names the row: "More actions for Checkout redesign".
- **Sorting is yours.** `onSortChange` tells you what was asked; re-order the rows and pass the new `sort` back.

## The consumer provides
- `caption`, `columns`, `rows` (with a unique `id`, or set `rowKey`).
- Optional: `sort` and `onSortChange`, `selected` and `onSelectionChange`, `rowActions`, `loading`, `empty`, `footer`, `narrowLayout`.

## Tabs

Switches between peer views of the same object without leaving the page.

## When to use
- Two to six sibling views of one thing (a project's Overview, Files, Activity).
- **Not** for steps in a sequence (use a step indicator) and **not** for site navigation (use links). If each view needs its own URL, build the tabs from links with `aria-current="page"` instead of this component.

## Rules
- Labels are short nouns. Keep them on one line: if they don't fit, you have too many tabs.
- A `count` reports quantity, not urgency. Don't use it as a notification dot.
- The selected tab is marked by both a color change and a 2px underline, so color isn't the only cue.
- On narrow screens the tab list scrolls sideways; labels never wrap. Arrow keys scroll the focused tab into view.

## Accessibility (WAI-ARIA tabs pattern)
- `role="tablist"` / `tab` / `tabpanel`, with `aria-selected`, `aria-controls` and `aria-labelledby` wired up.
- Roving tabindex: only the selected tab is in the tab order. ← → move between tabs, Home and End jump to the ends, and selection follows focus. Tab moves into the panel.
- Give the tablist a name with `label` ("Settings sections").

## The consumer provides
- `items` (label, optional count, panel content) and `label`. Control it with `selected` and `onChange` when the active tab lives in the URL or app state.

## TextField

A single-line text input with a persistent label, helper text, and an error message in the same slot.

## Anatomy
Label, then input, then helper. When `error` is set it replaces the helper, the outline turns `border-danger`, and the input gets `aria-invalid="true"`. The message is tied to the input with `aria-describedby`, so screen readers read it on focus.

## Rules
- **Label is always visible.** A placeholder disappears as soon as someone types, so it can't be the label (recognition over recall). Use the placeholder for format only ("name@example.com").
- **Placeholder contrast.** Placeholders use `text-secondary`, not `text-disabled`, so they pass 4.5:1. Many kits get this wrong.
- **Validate on blur, not on every keystroke.** Errors that appear mid-typing punish people for being unfinished.
- **Error copy says what happened and how to fix it**: "Add the domain after @, like name@example.com", not "Invalid input".
- **Mark the minority.** If most fields are required, mark only the optional ones with `optional`.
- **Read-only over disabled.** For a value the user can see but not change, `readOnly` keeps it focusable and copyable. Disabled fields drop out of the tab order and fail contrast by design.

## The consumer provides
- `label`, and `helper` and `error` text.
- `autoComplete` for personal data (`email`, `name`, `current-password`). WCAG 1.3.5 requires it.
- Slot content: `leading` (decorative 16px icon) and `trailing` (an icon, or an icon button such as Show password with its own `aria-label` and a 24×24 target).

## Toggle

A switch for a setting that takes effect the moment it's flipped, with no Save button.

## When to use
- Settings and preferences that apply immediately: notifications, appearance, feature switches.
- **Not** inside a form that needs Save or Submit. There, a toggle suggests the change already happened. Use Checkbox.

## Rules
- The label names the setting ("Weekly digest email"), not the action ("Turn on digest"). On or off is the state.
- Wait for the server: `loading` shows a spinner in the knob and ignores further flips until the save resolves. If it fails, flip back and show an error near the toggle.
- If a toggle is disabled, say why in `description`: "Only workspace owners can change this."

## Accessibility
- Rendered as `<button role="switch" aria-checked>`. Space and Enter flip it, and screen readers announce "switch, on" and "switch, off".
- The label and description are wired with `aria-labelledby` and `aria-describedby`.
- On/off doesn't rely on color alone: the knob position changes too. The off-state knob (`border-default`) and track outline meet 3:1 (WCAG 1.4.11).
- The track is 40×24, the minimum target size.
