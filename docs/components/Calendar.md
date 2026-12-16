# Calendar

A month grid for one date or a range, with a typed date field beside it.

## Rules
- Always keep the typed field (`showInput`) unless the date has a typed field elsewhere: typing is faster than navigating months.
- Mark unavailable days with `min`, `max` or `isDateDisabled`.
- Range: the first pick is the start, the second the end. Picking a day before the start moves the start.

## Accessibility
- `role="grid"` with one Tab stop. Arrows move by day and week, PageUp/PageDown by month (Shift for a year), Home/End to the week's edges, Enter or Space selects.
- Each day is named in full ("Wednesday, December 16, 2026"), with "start of range", "end of range" or "unavailable" added.
- Selections are announced; today has `aria-current="date"`.
- Days shrink to 34px at 320px, still above 24px (WCAG 2.5.8).
