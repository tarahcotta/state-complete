# ButtonGroup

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
