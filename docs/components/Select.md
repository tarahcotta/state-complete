# Select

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
