# Changelog

This project follows [Semantic Versioning](https://semver.org). Token renames and removed props are breaking changes.

## Unreleased

### Changed
Fixes from the 30 Dec 2026 audit. The Figma kit, the docs and the code gave conflicting instructions on 18 topics; each now has one answer, and `packages/react/test/rules.cjs` holds the code to it.

- **`border-subtle` is decorative.** Its value doesn't change here (Figma's goes back to match it), and its note no longer lets a control rely on it. A read-only TextField did: it now uses `border-default`.
- **Touch targets are 44px.** New `size-target` token (24px, 44px in touch) on Close buttons, the Combobox toggle, page numbers, calendar days and arrows, table sort buttons and checkboxes, menu, nav and breadcrumb links. Exceptions: links inside a sentence, and calendar days on a 320px screen (44 tall, about 39 wide).
- **Behaviour changes to check when you upgrade:**
  - Modal: a click on the backdrop no longer closes a dialog that holds a form field or a danger button. `closeOnBackdrop` overrides this either way.
  - Combobox: leaving the field with text that matches nothing keeps the text, shows an error and sets the value to `null`. It used to restore the old value silently. An exact match is chosen, and emptying the field clears it. New `unmatchedText` prop. Unknown text also stops a form from submitting, on optional fields too, and `onChange` gets `{ unmatched: text }` as a third argument so it isn't mistaken for a blank.
  - Toggle: the root is a `<label>`, so the whole row switches it.
  - Field errors start with "Error: ". New `errorPrefix` prop for other languages.
  - Notification: only error toasts are `role="alert"`; the rest are announced politely.
  - Button: keeps its width while loading, so the label can change to "Saving…".
- RadioGroup errors leave the rings neutral. The current page is a filled accent. ProgressBar and Steps errors use `text-danger`, because `bg-danger` is for destructive actions. Table and group headings are in sentence case.
- Bug: a disabled Toggle that was on turned accent on hover.

### Renamed
- State Coverage Checker is now **Component State Coverage** (`plugins/figma/component-state-coverage`, dev id `component-state-coverage-dev`), before its first publish, then submitted to Figma Community as plugin id `1714782994514343965` (in review). Saved results and mapping files keep working: the plugin data namespace (`state_coverage`) and the mapping format (`state-coverage-mapping`) are unchanged.

### Moved
- Heuristic Review, Prediction Tracker, A11y Annotation Placer and Loop Doctor moved to [tarahcotta/figma-plugins](https://github.com/tarahcotta/figma-plugins), with their history, because they don't depend on the design system. Token Sync and State Coverage Checker stay here. `plugins/figma/heuristic-review` and `plugins/figma/prediction-tracker` keep a README pointing to the new home, because the published plugin and widget link there.

### Figma plugin
- New **Heuristic Review** (`plugins/figma/heuristic-review`). Pin findings (heuristic, severity 0–4 with definitions, problem, fix) on the layer they're about. Coverage lists heuristics and screens with no findings. Export pastes into the Heuristic Evaluation Board's Severity counts and Fix first tables and as stickies. Solo: pins show as you go, and **Re-rate with fresh eyes** compares a second, blind rating with your first. Team: each evaluator sees only their own findings until everyone is done, then a reveal groups possible duplicates with every rating and marks spreads of 2+ to discuss. Findings are stored per evaluator, so simultaneous work never overwrites. CI typechecks it, tests the logic and checks `code.js` is built.

- Accessibility fixes from the 14 Dec usability audit, re-tested with Figma's real theme colours (not fallbacks) in Light and Dark at 100% and 200% zoom:
  - **Heuristic Review:** links and accents readable in dark mode (2.2:1 → 7:1); Delete and early Reveal confirm inside the panel instead of `confirm()`, which a plugin iframe can silently refuse; tabs and severity buttons wrap at 200% zoom; **Add finding** stays enabled and says what's missing; repeated buttons name their finding for screen readers; plain-language errors with **Copy details**.
  - **A11y Annotation Placer** and **Token Sync:** secondary, danger and success text and the blue buttons now pass 4.5:1 (Figma's own tokens don't at 12 px). Annotation kinds are grouped under headings instead of by colour alone; reflow at 200%. Token Sync checks JSON in the panel and names the line, clears old results on error, and no longer uses red for safe actions.
  - New in the repo: **State Coverage Checker** and **Loop Doctor** (`plugins/figma/state-coverage-checker`, `plugins/figma/loop-doctor`), not yet published. Loop Doctor's filled button is now the recommended fix, never a "Mark as…" claim.

### Widget
- **Prediction Tracker:** unselected chips have a visible outline (1.3:1 → 4.8:1); Lock shows what's missing next to the field instead of a toast; **+ Add participant** and **Remove** sit under the rows; selected chips say "Click again to clear".
- New **Prediction Tracker** for FigJam and Figma Design files (`plugins/figma/prediction-tracker`). Check tasks: set a prediction (*At least 4 of 5 pass without help*) and a decision, then lock it before session 1; locking stamps the time and name and makes it read-only. Record Pass, Pass with help, Fail or No-show per participant; the verdict decides early when the rest can't change it. Explore tasks lock a question and just count. Posts the result next to itself: a sticky in FigJam, a card in Design files. CI typechecks it, tests the verdict logic and checks `code.js` is built.

### React
- **Every component page in the Figma kit now has a React counterpart.** 32 new exports for the 24 pages that were Figma-only: AppShell, PageHeading, Divider, Container, MediaObject, ListContainer, DropdownMenu, RadioGroup, Textarea, ActionPanel, FormSection, Avatar, AvatarGroup, ListItem, DataList, DescriptionList, Feed, GridList, Stat, StatGroup, Calendar, ProgressBar, Steps, Notification, NotificationStack, Drawer, CommandPalette, Breadcrumbs, Pagination, Navbar, VerticalNav and Sidebar. Each ships the states its Figma page shows (loading, empty, error, partial, success, disabled), uses tokens only, and follows its rules in `a11y/wcag-2.2-aa.json`. Types in `index.d.ts`, docs in `docs/components/`.
- New CI test `packages/react/test/more.cjs` (95 checks): keyboard models (menu button, calendar grid, the command palette's combobox), focus moving into and back out of the Drawer and CommandPalette, live announcements, 320px reflow, and axe-core WCAG 2.2 AA in Light and Dark at 1280px and 320px.
- 42 more Code Connect mappings (61 in all) for the new components, every Figma property and option checked against the file.
- Bug: in Table's Scroll layout, tabbing to a cell could leave it under the sticky columns or against the container edge, hiding or clipping its focus ring. Focus now scrolls the cell clear of both.
- Code Connect mappings for all 14 React components (19 mappings, including the four Modal types and the Tab and Button group items) in `packages/react/code-connect/`. CI parses them on every run and checks each Figma property and option they use against the live file, so renaming a variant in Figma fails the build. Publishing to Dev Mode needs a Figma Organization or Enterprise plan; it switches on with the repository variable `CODE_CONNECT_PUBLISH`. Until then, each component's Figma description carries a React example, the property-to-prop mapping and a link to its doc.
- README: a "Using the Figma kit from Community" section for people working from a duplicate: tokens, React, own colors, and Code Connect (Organization or Enterprise only). The Code Connect check now reads the Figma file from `figma.config.json`, so pointing it at your copy is one setting. The kit's How to use page has a matching "Use with code" section and links the repo.
- New CI check `packages/react/test/focus-audit.cjs`: focuses every control from the keyboard in Light and Dark and checks from screen pixels that its focus ring shows on all four sides. Catches rings covered by a neighbor (shared borders, sticky columns) or clipped by a scrolling parent. First run: 122 controls, one real bug (above).

## 0.2.0 — 2026-12-13

### Sizes
- New `size` tokens with four modes: **md** (default), **sm** (dense tools and tables), **lg** (marketing and onboarding) and **touch** (phones and kiosks: every target at least 44px, input text 16px so iOS doesn't zoom). 13 tokens cover control, item and tab heights, padding, gap, label text, checkbox and toggle geometry.
- CSS: set `data-size="sm|lg|touch"` on any container; md is the default on `:root`. New text styles `control-label` and `control-value` follow the mode.
- Figma: new **Size** variable collection with the same four modes, bound in 136 variants across 15 component sets (Button, Button group, Text field, Select, Combobox, Textarea, Menu item, Option, Top nav link, Nav item, Page item, Tab, Checkbox, Radio, Toggle). Switch a frame's mode to resize everything inside it. New **Sizes** page shows all four side by side. Token Sync reads, compares and imports sizes; first compare against the live file: zero differences.
- sm keeps every checkbox and radio row at 24px, so it still passes WCAG 2.5.8.

### React
- New components: **Select** (native), **Combobox** (WAI-ARIA 1.2, filtering, announced result count), **Modal** (native `<dialog>`, focus wraps and returns, scroll lock) and **Table** (sorting with `aria-sort` and an announcement, selection with a mixed select-all, loading and empty states, and the Scroll and Stacked narrow layouts chosen by container width). Types in `index.d.ts`, docs in `docs/components/`.
- Button, TextField, Checkbox, Toggle and Tabs use the size tokens. **Changed:** at md, Button and TextField are now 40px (were 36) and Tab is 44px (was 40), matching Figma. Check fixed-height layouts around them.
- New **ButtonGroup**: `type="single"` is a radiogroup (arrow keys select, disabled items skipped) with the weight indicator; `type="multiple"` is a set of `aria-pressed` toggles with a check. Same shared-border rule as Figma: state is drawn inside each item, and the bold width is reserved so selecting never shifts the group. `fill` gives equal widths. A single-choice group refuses the check indicator.
- `packages/react/test/`: browser tests in Chrome for sizes, keyboard and focus behavior, both Table layouts, and axe-core WCAG 2.2 AA in Light and Dark. Run in CI.
- Tabs scroll horizontally on narrow screens instead of widening the page; the focus ring is inset so scrolling can't clip it; arrow keys scroll the focused tab into view.

### Accessibility: WCAG 2.2 AA pass criteria
- New source `a11y/wcag-2.2-aa.json`: two baselines (every component; every interactive component), 33 Level A and AA criteria a component can pass or fail on its own, and the extra rules for each of the 39 component pages. The build validates it (unknown criterion, unknown baseline or empty rule fails) and generates `docs/wcag-2.2-aa.md`.
- Brand book: the accessibility section now defines when a component passes and links to the criteria.
- Claude plugin: the design system skill ships `references/wcag-2.2-aa.md` and a rule to report each criterion as passes, fails or not testable; `/state-audit` names the criterion for P1 findings; `/a11y-annotate` reuses the component rules.
- Pull request template: the single contrast and target checkboxes are replaced by a WCAG 2.2 AA section (baseline checks, per-component rules, and keeping the JSON and Figma in step).
- Figma: new **WCAG 2.2 AA** page after Inventory, and a “Passes WCAG 2.2 AA when” section on every component page (in the state matrix, or as a card on pages without one).
- One source for the rules: the Figma sections are generated from the JSON. **Token Sync** gains **Compare criteria** and **Rebuild changed sections**, using `wcag-core.js`, which the build and CI share. The plugin carries the JSON from its last build.
- CI: `scripts/test-wcag-sync.mjs` tests the compare logic; `scripts/check-figma-wcag.mjs` reads the live Figma file when a `FIGMA_TOKEN` secret is set (skipped otherwise). When Figma differs it warns on pull requests, warns once on the push to `main` that changed the JSON, and fails any other push to `main`; the job summary says which case applied and why.
- First run against the live file: all 39 component sections matched; the reference page had 24 hand-written differences and was rebuilt from the JSON.

### Table
- Figma: narrow layouts as a new `Layout` property. **Scroll** keeps the columns and scrolls inside a labeled region, with the identifying column visible, the next one peeking in, an edge shadow (works in Light and Dark) and a note naming the hidden columns. **Stacked** turns each row into a card that keeps every field, its label, the checkbox and the row actions. The state matrix says when to use each: Scroll for comparing across rows, Stacked for acting on one item at a time. Variant count is now 319.
- WCAG rules for Table cover both layouts (1.3.1, 1.4.10).

### Calendar
- Figma: date-range steps as a new `Step` property (Start picked, Preview, Start reset, End missing, Complete) and three day states (Range start, Range end, Range preview). A click earlier than the start becomes the new start and the summary says so; Continue stays enabled and End missing explains what's needed. Variant count is now 317.

### Token sync
- New Figma plugin **Token Sync**: compares Figma variables and text styles with `tokens.json`, exports Figma changes into it (keeping usage notes, fonts and shadows), and imports code changes into Figma with a preview. Imported colors stay aliased to matching primitives. Verified against the live kit: 32 colors × 2 themes, 8 spacing, 4 radius, 10 text styles, zero differences.
- `scripts/diff-tokens.mjs`: readable token diff; CI writes it to the job summary on every pull request. Removed tokens are flagged as breaking.
- `scripts/test-token-sync.mjs`: mapping tests, run in CI.
- Pull request template with a token-sync, contrast, states, 320px/Dark and changelog checklist.
- Figma How to use page: “Keep code in sync” section (export after design changes, import after merges, compare before releases).

### Figma
- Cover shows current numbers (65 components · 319 variants, 57 icons, Light + Dark · WCAG 2.2 AA, 100% auto layout, 4 page examples).
- Inventory adds Foundations and Quality cards; item labels wrap instead of pushing status pills out.
- Every component is auto layout, including Avatar, Radio, Toggle track, progress track, icon frames and glyph frames (219 frames converted). The Toggle thumb now moves by alignment instead of x position.
- Responsive pass, checked by resizing all 310 variants to 70% and 160%: 23 fixed children now Fill, 39 long texts wrap, Select/Combobox values truncate, Breadcrumbs wrap, Pagination spreads, Steps share the width, and progress fill scales with the track.
- Bug: Combobox options were 2px wider than their list.
- Minimum widths: Sign-in and Password reset 280, Calendar, Table, Pagination.
- Bug: Button group items overlap by 1px so neighbors share a border, and the next item painted over any state drawn on that edge: the focus ring and the Selected border lost their right side, and a Disabled item's lighter border broke the group outline. The shared border now never changes with state; Focus is a 2px inset ring with a 1px gap, Selected a 1px accent ring just inside the border, and Disabled dims only the label.
- Button group: Selected now meets the kit's own 1.4.1 rule (more than color). **Weight** (default, single choice): the label goes to 600 using the new `Control/Label strong` style, and a hidden bold copy reserves the width so selecting never shifts the group. **Check** (new boolean property, multi-select toggle groups): adds a leading check. The state matrix has a row for each and says when to use which.

### Typography
- Self-hosted fonts: Inter and Roboto Mono variable woff2 (latin + latin-ext) in `fonts/`, with their licenses. `tokens.css` declares `@font-face`; nothing loads from Google Fonts.
- New styles: `heading-m` 20/28 (dialog and drawer titles), `display-s` 32/40 (display below 640px, applied automatically), `mono-s` 12/16 Roboto Mono (IDs, keys, shortcuts).
- Every style documents its usual HTML level; `display` is scoped to empty states and first-run headers.
- Utilities: `.tabular-nums` and `.prose` (65ch). Badges, tab counts and alerts use them.
- Figma: Heading/M, Display/S and Mono/S text styles; Modal titles use Heading/M; ⌘ shortcuts use Mono/S. Every text style's description carries its level and usage, including where to turn on tabular figures (the plugin API can't set OpenType features).

## 0.1.0 — 2026-12-11

First public release.

### Tokens
- 32 semantic color tokens in Light and Dark, 8 spacing steps, 4 radii, 7 type styles (Inter), and a focus-ring shadow.
- WCAG AA verified in both themes: 76 token pairs, plus 4,340 text layers in the Figma kit checked against their actual backgrounds.
- Dark `bg-accent-subtle` moved to indigo-950 so accent and secondary text pass 4.5:1 on selected rows.

### React
- Button, TextField, Checkbox, Toggle, Badge, Alert, Tabs, Card, Icon (`window.StateKit`, React 18, no build step).
- Buttons use `aria-disabled` and stay focusable. Tabs follow the WAI-ARIA tabs pattern. Toggle is `role="switch"`. Alert picks `role="alert"` or `role="status"` by tone.

### Icons
- 57 original outline glyphs at 16 and 24.

### Plugins
- Claude plugin `state-complete-ds`: design-system skill, `/state-audit`, `/a11y-annotate`.
- Figma plugin A11y Annotation Placer: pins, heading tags, landmarks and spec cards; reading-order numbering, renumbering, and markers that follow their layers.

### Figma
- Close buttons on Alert, Notification, Modal and Drawer now have a 24×24 target (WCAG 2.5.8).
- Dark preview frames on every component page, plus Dark copies of the page examples.
