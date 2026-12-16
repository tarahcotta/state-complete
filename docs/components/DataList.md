# DataList

A list of records with every state: loading, empty, error, partial and success. Rows are **ListItem**s.

## States
- **Loading**: skeleton rows plus "Loading" for screen readers.
- **Empty**: first use (what goes here and how to add one) or no results (how to widen the search). Pass `empty`.
- **Error**: what failed, with `onRetry`.
- **Partial**: the rows that loaded, with a warning above them.

## Rules
- Row actions are always visible and in the Tab order, never hover-only.
- The title is a real link when the row opens something (`href`).

## Accessibility
- Named by its title. Errors use `role="alert"`; the loading list sets `aria-busy`.
