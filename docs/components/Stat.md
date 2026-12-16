# Stat

A labeled number with its trend. **StatGroup** puts several in a row.

## Rules
- The trend reads as words plus an arrow ("Up 12% vs last month").
- `sentiment` colors it: up is good by default, but set `sentiment="bad"` for churn or cost.
- No data shows a dash and says why (`noDataText`), never 0.

## Accessibility
- Color is never the only signal (WCAG 1.4.1): the arrow and the word carry the direction.
- Built as `dl`/`dt`/`dd`; `summary` adds a screen reader sentence when the number needs context.
