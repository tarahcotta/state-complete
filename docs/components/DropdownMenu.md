# DropdownMenu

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
