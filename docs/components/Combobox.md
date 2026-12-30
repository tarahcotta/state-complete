# Combobox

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
