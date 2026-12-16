# CommandPalette

Search and run commands from one box.

## Rules
- Always pair the shortcut (⌘K) with a visible button that opens it.
- Show recent commands before the user types.
- `keywords` lets a command match words not in its label.

## Accessibility
- A modal dialog holding a combobox and a listbox. Focus starts in the search box.
- ↑/↓ move, Enter runs, Esc closes and returns focus to what opened it.
- The result count is announced ("3 results", "No results").
