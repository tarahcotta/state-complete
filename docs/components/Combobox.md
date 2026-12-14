# Combobox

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
