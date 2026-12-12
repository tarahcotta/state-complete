# Tabs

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
