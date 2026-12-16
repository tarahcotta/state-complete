# DescriptionList

Read-only facts as term and value pairs, with an optional Edit per row.

## Rules
- Two-column stacks to one column under 480px. Long values wrap; they never truncate.
- An empty value says "Not set" (`emptyText`), never a blank.
- `onEdit` adds an Edit button per row; editing happens in a Drawer or inline form.

## Accessibility
- Built as `dl`, `dt` and `dd`.
- Each Edit button is named "Edit <term>" (WCAG 2.4.6).
