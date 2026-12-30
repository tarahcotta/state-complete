# Component guidelines

## ActionPanel

One consequential action with a heading that says what it does, a sentence on the consequence, and the button.

## States
- **Default** and **Destructive** (red border, danger Button).
- **Blocked**: `blockedReason` says what to change first. Point the Button's `disabledReasonId` at `blockedReasonId`.
- **Loading**: put `loading` on the Button.
- **Success**: `success` text appears beside the action.

## Rules
- The heading names the action ("Delete project"), never "Danger zone".
- The description states what is lost and for whom ("Removes the project and its 31 files for everyone").

## Accessibility
- The section is named by its heading.
- Success is announced politely and focus stays on the action (WCAG 4.1.3).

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

## AppShell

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

## Avatar

A person's photo, falling back to initials, then a generic glyph. **AvatarGroup** overlaps several.

## Rules
- Sizes 24, 32 and 48.
- Set `nameShown` when the name is printed next to it, so screen readers don't hear the name twice.
- Status (online, away, busy, offline) is a dot plus words, never the dot alone.

## Accessibility
- The image's alt is the person's name, or empty with `nameShown` (WCAG 1.1.1).
- A broken image falls back to initials.
- AvatarGroup's "+3" is named "3 more people".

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

## Breadcrumbs

Where this page sits in the hierarchy.

## Rules
- Start at the top level, end at the current page.
- Over `maxItems` (4), the middle collapses behind a "…" button. Collapse first; what's left may wrap at 320px rather than be cut off.
- Don't use breadcrumbs for steps in a flow; use Steps.

## Accessibility
- `nav` named "Breadcrumb" with an ordered list.
- The current page has `aria-current="page"` and isn't a link.
- The "…" button is named "Show 2 more breadcrumbs".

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
`loading` swaps the leading icon for a spinner and sets `aria-busy`. Change the label to the verb in progress ("Saving…") at the same time. The button keeps the width it had, so the layout doesn't jump, and repeat clicks are ignored. Use it for actions that take longer than about 1 second; faster ones don't need it.

## The consumer provides
- The label: a specific verb and object ("Save changes", "Send invite"), not "OK" or "Submit".
- Icons for the `leading` / `trailing` slots: 16px and decorative (`aria-hidden`). An icon-only button needs an `aria-label`.

## Accessibility
- Focus ring: `--focus-ring` with a 2px gap, so it stays visible on accent fills in both themes.
- Target is 40px tall by default, 32 in sm, 48 in lg and 44 in touch (WCAG 2.5.8 asks for at least 24×24).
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

## Calendar

A month grid for one date or a range, with a typed date field beside it.

## Rules
- Always keep the typed field (`showInput`) unless the date has a typed field elsewhere: typing is faster than navigating months.
- Mark unavailable days with `min`, `max` or `isDateDisabled`.
- Range: the first pick is the start, the second the end. Picking a day before the start moves the start.

## Accessibility
- `role="grid"` with one Tab stop. Arrows move by day and week, PageUp/PageDown by month (Shift for a year), Home/End to the week's edges, Enter or Space selects.
- Each day is named in full ("Wednesday, December 16, 2026"), with "start of range", "end of range" or "unavailable" added.
- Selections are announced; today has `aria-current="date"`.
- Days are 40×36, or 44×44 in touch. In a 320px viewport they narrow to 34px (about 39px in touch) so seven fit, still above 24px (WCAG 2.5.8).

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
- **Nothing is chosen until people choose it.** Free text is not a value.
- **Typed text is never thrown away.** Leaving the field with text that matches no option keeps the text, sets the value to `null` and shows an error (`unmatchedText` to reword it). Text that matches an option exactly chooses it.
- **Unknown text stops Save, even on an optional field.** Optional means the field can be empty, not wrong. The input is marked invalid with the browser's own validation, so a normal form submit stops and focus moves to the field. Enter checks the text before it can submit.
- **"No matches" offers a way forward** in your `emptyText` when you can: "No matches. Check the spelling or browse all cities."
- **Use Select instead for short lists** people scan rather than search.

## The consumer provides
- `label`, `options` (with optional `description` per option), `helper` or `error`.
- `value` and `onChange`, called with the option's value, or `null` when cleared. When the text matches nothing it's `null` too, with a third argument, `{ unmatched: "Porto" }`, so you can tell it from a blank.
- If you save without a normal form submit (a `noValidate` form, autosave, a button with `onClick`), check `form.checkValidity()` or `info.unmatched` first. The Combobox can't stop those.

## CommandPalette

Search and run commands from one box.

## Rules
- Always pair the shortcut (⌘K) with a visible button that opens it.
- Show recent commands before the user types.
- `keywords` lets a command match words not in its label.

## Accessibility
- A modal dialog holding a combobox and a listbox. Focus starts in the search box.
- ↑/↓ move, Enter runs, Esc closes and returns focus to what opened it.
- The result count is announced ("3 results", "No results").

## DataList

A list of records with every state: loading, empty, error, partial and success. Rows are **ListItem**s.

## States
- **Loading**: skeleton rows plus "Loading" for screen readers.
- **Empty**: first use (what goes here and how to add one) or no results (how to widen the search). Pass `empty`.
- **Error**: what failed, with `onRetry`.
- **Partial**: the rows that loaded, with a warning above them.

## Rules
- Row actions are always visible and in the Tab order, never hover-only.
- The title is a real link when the row opens something (`href`).

## Accessibility
- Named by its title. Errors use `role="alert"`; the loading list sets `aria-busy`.

## DescriptionList

Read-only facts as term and value pairs, with an optional Edit per row.

## Rules
- Two-column stacks to one column under 480px. Long values wrap; they never truncate.
- An empty value says "Not set" (`emptyText`), never a blank.
- `onEdit` adds an Edit button per row; editing happens in a Drawer or inline form.

## Accessibility
- Built as `dl`, `dt` and `dd`.
- Each Edit button is named "Edit <term>" (WCAG 2.4.6).

## Drawer

A side panel for details or editing without leaving the page.

## States
- Details, Edit, Unsaved changes (`dirty`) and Loading.

## Rules
- Title names the object or task. Footer holds Save and Cancel.
- With `dirty`, closing first asks to discard, inside the drawer.
- Full width under 480px.

## Accessibility
- A native `<dialog>` named by its heading. Modal by default: focus moves in, Tab wraps, Esc closes and focus returns to the trigger.
- `modal={false}` leaves the page usable and doesn't trap focus.
- The close button is named "Close".

## DropdownMenu

A menu button: a short list of actions for one object.

## Rules
- Actions only. For picking a value use Select or Combobox; for navigation use links.
- Five to seven items. Put destructive items last and mark them `destructive`.
- Shortcuts are shown but must also work on their own.
- `checked` turns an item into a checkbox item; use it for view options, not for settings that need saving.

## Accessibility
- WAI-ARIA menu button: the trigger has `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`.
- Enter, Space or ↓ opens on the first item, ↑ on the last. ↑/↓ move, Home/End jump, a letter jumps to the next item starting with it.
- Esc closes and returns focus to the trigger; Tab closes and moves on.
- Opens upward when there isn't room below. An icon-only trigger needs `aria-label`.

## Feed

Recent activity: comments, events and system messages, newest first.

## Rules
- Group repeated events ("moved 3 files") with `count`.
- Unread items show a dot and bold; system items show an icon instead of an avatar.
- Give relative times a machine-readable `datetime`.

## Accessibility
- An ordered list named "Activity".
- Unread is also said in words ("Unread: ").
- New items are announced as one batch ("2 new updates"), not one by one (WCAG 4.1.3).

## FormSection

A titled group of fields with a footer for the submit button and save status.

## Rules
- Validate on submit, then pass `errors` (`{ fieldId, message }`) and bump `submitCount`. Also give each field its own `error`.
- Messages say how to fix it ("Enter your name"), not what's wrong with the user.
- `status="saving"` then `"saved"` for autosave or after submit. Don't disable the button while saving; set `loading` on it.

## Accessibility
- With `onSubmit` it renders a `<form noValidate>` named by its title.
- After a failed submit the error summary takes focus and lists each problem as a link to its field (WCAG 3.3.1).
- Saving and Saved are announced politely (WCAG 4.1.3).

## GridList

Cards in a responsive grid: files, projects, media.

## Rules
- One column at 320px; set `minColumnWidth` for wider cards.
- The title link stretches over the whole card, so the card is one target.
- Selection uses a checkbox per card, not the card click.

## Accessibility
- A named list. Each checkbox is named "Select <title>".
- Thumbnails are decorative by default; the title names the card.
- Loading sets `aria-busy` with skeleton cards.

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

## Layout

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

## Modal

A dialog that blocks the page until people respond, built on the native `<dialog>` element with `showModal()`.

## Behavior
- **Focus:** moves to the first field or button in the body (or `initialFocusRef`) when it opens, wraps with Tab and Shift+Tab, and returns to the trigger when it closes.
- **The page behind is inert** and doesn't scroll.
- **Esc and Close call `onClose`** with the reason. So does a click on the backdrop, unless the dialog holds a form field or a danger button: a stray click must not lose typed input or dismiss a destructive question. `closeOnBackdrop` overrides that. Set `dismissible={false}` only when a choice is required; then provide the choice in the footer.
- **Named by its title** (`aria-labelledby`) and described by `description` (`aria-describedby`).
- **At 320px** it fits the screen with a 16px margin, the body scrolls inside, and footer buttons stack full width with the main action on top.

## Rules
- **Use a modal only when people must answer before going on.** For information or optional tasks, use a Drawer, an inline panel or a new page.
- **Destructive confirmations name the object and the consequence:** title "Delete Checkout redesign?", description "The project and its 31 files are deleted for everyone. This can't be undone." The danger button repeats the verb: "Delete project".
- **Footer order:** cancel first, main action last.
- **Don't stack modals.** If a modal needs another one, it should be a page.

## The consumer provides
- `open` and `onClose` (you control visibility), `title`, `description`, body content and `footer` buttons.

## Navbar

Top navigation: brand, a few links and account actions.

## Rules
- Up to five links. More belong in a Sidebar.
- Below 768px of its own width, links move into a Menu button.

## Accessibility
- A `header` with a `nav` named "Main". The current link has `aria-current="page"`.
- The Menu button has `aria-expanded` and `aria-controls`; Esc closes the menu and returns focus to it.

## Notification

A toast confirming something the user did, or reporting background work. **NotificationStack** is the region toasts render into.

## Types
- **success**: closes itself after 6 seconds.
- **undo**: with an Undo action; stays until closed.
- **error**: what failed and a Retry; stays until closed.
- **progress**: a bar for background work; stays until it finishes.

## Rules
- Never use a toast for something the user must act on; use an Alert or Modal.
- Render the NotificationStack once, when the app loads, and add toasts into it.

## Accessibility
- Never takes focus (WCAG 4.1.3). Errors use `role="alert"`, so they interrupt; everything else is announced politely.
- Auto-dismiss pauses while the pointer or focus is on the toast (WCAG 2.2.1), and never applies with an action.
- Action and Close are real buttons; Close is named "Dismiss notification".

## PageHeading

The title of a page, section or card, with optional breadcrumbs, description, meta, actions and tabs.

## Slots
- **breadcrumbs** above the title, **meta** (dates, owner, Badges) and **description** below it.
- **actions**: at most one primary Button. Wraps under the title on narrow screens instead of overflowing.
- **tabs** under the heading for sub-pages.

## Rules
- `level="page"` once per page (an h1). Sections are h2, cards h3. Use `headingLevel` when the outline needs a different level, but never skip one.
- The title names the thing ("Checkout redesign"), not the screen type ("Project details").

## Accessibility
- Real heading elements, so screen reader users can jump between them (WCAG 1.3.1, 2.4.6).
- Actions stay in reading order after the title.

## Pagination

Moving through pages of results.

## Rules
- Show the range in `summary` ("Showing 41–50 of 118").
- Use `getHref` for real links so pages can be bookmarked; use `onChange` for in-place updates.
- The current page is a filled accent button.
- Previous and Next collapse to arrows on narrow screens.

## Accessibility
- `nav` named "Pagination". The current page has `aria-current="page"`.
- Number buttons are named "Page 6"; arrows are named "Previous page" and "Next page".
- Page numbers follow the size mode: 36px by default, 44px in touch.
- At the ends, Previous or Next stays visible and focusable with `aria-disabled`.

## ProgressBar

Progress of one task. **Steps** shows progress through a multi-step flow.

## ProgressBar states
- **active** with a value, or `indeterminate` when the end isn't known.
- **paused**, **error** (with what failed) and **complete**.

## Steps rules
- Three to seven steps. Completed steps can link back (`href`).
- Each step shows an icon and a word for its state. Errors use `text-danger`, never the destructive `bg-danger` fill.

## Accessibility
- `role="progressbar"` named by its label, with a value and `aria-valuetext`. Indeterminate drops the value and sets `aria-busy`.
- Complete and error are announced politely (WCAG 4.1.3).
- Steps is a `nav` with an ordered list; the current step has `aria-current="step"`.

## RadioGroup

One choice from two to six visible options.

## Rules
- Use when the options need to be compared side by side. More than six: Select or Combobox.
- Pick a default only when one is safe and most likely; otherwise leave none selected and require a choice.
- Option descriptions explain consequences ("Standard rates apply").

## Accessibility
- A `<fieldset>` with a `<legend>`, built from native radios: Tab enters and leaves, arrow keys move the choice.
- An error is one message on the group. The rings stay neutral: no single option is wrong.
- `error` and `helper` are linked with `aria-describedby`; option descriptions are linked to their radio.
- The whole label is the 24px+ target (WCAG 2.5.8).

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

## Sidebar

A side column for navigation that can collapse to icons.

## Rules
- Holds a VerticalNav, with an optional header (workspace) and footer.
- Remember the collapsed state per user.

## Accessibility
- An `aside` named "Sidebar".
- The collapse button says what it does ("Collapse sidebar" / "Expand sidebar") and exposes `aria-expanded`.

## Stat

A labeled number with its trend. **StatGroup** puts several in a row.

## Rules
- The trend reads as words plus an arrow ("Up 12% vs last month").
- `sentiment` colors it: up is good by default, but set `sentiment="bad"` for churn or cost.
- No data shows a dash and says why (`noDataText`), never 0.

## Accessibility
- Color is never the only signal (WCAG 1.4.1): the arrow and the word carry the direction.
- Built as `dl`/`dt`/`dd`; `summary` adds a screen reader sentence when the number needs context.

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
Label, then input, then helper. When `error` is set it replaces the helper, the outline turns `border-danger`, the message starts with "Error:", and the input gets `aria-invalid="true"`. The message is tied to the input with `aria-describedby`, so screen readers read it on focus.

## Rules
- **Label is always visible.** A placeholder disappears as soon as someone types, so it can't be the label (recognition over recall). Use the placeholder for format only ("name@example.com").
- **Placeholder contrast.** Placeholders use `text-secondary`, not `text-disabled`, so they pass 4.5:1. Many kits get this wrong.
- **Validate on blur, not on every keystroke.** Errors that appear mid-typing punish people for being unfinished.
- **Error copy says what happened and how to fix it**: "Add the domain after @, like name@example.com", not "Invalid input".
- **Don't type "Error:" yourself.** The component adds it, so the meaning never rests on color. Translate it with `errorPrefix`.
- **Mark the minority.** If most fields are required, mark only the optional ones with `optional`.
- **Read-only over disabled.** For a value the user can see but not change, `readOnly` keeps it focusable and copyable. Its outline stays `border-default`, because people still need to find the field. Disabled fields drop out of the tab order and fail contrast by design.

## The consumer provides
- `label`, and `helper` and `error` text.
- `autoComplete` for personal data (`email`, `name`, `current-password`). WCAG 1.3.5 requires it.
- Slot content: `leading` (decorative 16px icon) and `trailing` (an icon, or an icon button such as Show password with its own `aria-label` and a 24×24 target).

## Textarea

Multi-line text, with an optional character limit.

## Rules
- State the limit before typing (`maxLength` shows "Up to 280 characters").
- Let people type past the limit and then say by how much. Never cut their text.
- Give it enough `rows` for the expected answer.

## Accessibility
- The count is linked with `aria-describedby` but not read on every keystroke. It is announced at 20 and 10 characters left and when over (WCAG 4.1.3).
- Over the limit becomes an error: "Shorten this to 40 characters. It's 5 over."
- Read-only stays focusable and copyable; prefer it to disabled.

## Toggle

A switch for a setting that takes effect the moment it's flipped, with no Save button.

## When to use
- Settings and preferences that apply immediately: notifications, appearance, feature switches.
- **Not** inside a form that needs Save or Submit. There, a toggle suggests the change already happened. Use Checkbox.

## Rules
- The label names the setting ("Weekly digest email"), not the action ("Turn on digest"). On or off is the state.
- Flip it right away, then save. Set the new `checked` value together with `loading`: the knob moves, shows a spinner and ignores further flips until the save resolves. If it fails, flip back and say why near the toggle. Waiting for the server before moving the knob feels broken, and people click again.
- If a toggle is disabled, say why in `description`: "Only workspace owners can change this."

## Accessibility
- Rendered as `<button role="switch" aria-checked>`. Space and Enter flip it, and screen readers announce "switch, on" and "switch, off".
- The label and description are wired with `aria-labelledby` and `aria-describedby`.
- On/off doesn't rely on color alone: the knob position changes too. The off-state knob (`border-default`) and track outline meet 3:1 (WCAG 1.4.11).
- The whole row is the target: clicking the label or description flips the switch. The track itself is 40×24.

## VerticalNav

A list of navigation items, grouped into optional sections.

## Rules
- Icons are optional but should be on every item or none.
- Counts are for things that need attention (unread), not totals.
- Sections can be `collapsible`.

## Accessibility
- A `nav` named by `label`. The current item has `aria-current="page"` plus a bar and weight, not color alone.
- Collapsible section headings are buttons with `aria-expanded`.
- In a collapsed Sidebar, items keep their names for screen readers and show a tooltip on hover or focus; Esc hides it (WCAG 1.4.13).
