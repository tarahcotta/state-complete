---
name: state-audit
description: Audits a screen, component, Figma frame, screenshot or front-end code for missing or broken UI states against the State-Complete state matrix. Use when the user runs /state-audit, or asks "what states am I missing", "is this state-complete", "check the states", "audit this component" or "review this screen for edge cases".
argument-hint: "[Figma link, file, screenshot, or component name]"
---

# /state-audit

Find the states a design or implementation is missing, and say which ones matter most.

## 1. Get the subject
- Figma link: read it with the Figma connector (screenshot plus structure). List the variants of each component set.
- Code: read the files and find every state the code can reach (props, conditional classes, loading/error flags, empty arrays).
- Screenshot or description: work from what is visible, and mark findings as "not visible, may exist".
- Nothing given: ask for one, in one question.

## 2. Inventory
List each interactive element and each data region in the subject.

## 3. Check against the matrix
**Interactive elements:** default · hover · pressed · focus-visible (ring visible against its background in both themes) · disabled (with a reason; `aria-disabled` for buttons) · loading (when the action takes more than ~300 ms) · selected / checked / expanded / current, where applicable · error, for inputs.

**Data regions** (lists, tables, cards, feeds, dashboards): loading (skeleton matching the final layout) · empty, first use (explains and offers one action) · empty, no results (shows the query and a way to clear it) · error (says what failed, keeps what loaded, offers retry) · partial (some items failed or are still loading) · success · long content (truncation, wrapping, 1 vs 1,000 items, 30% longer translated strings).

**Flows:** saving · saved confirmation (polite live region) · failed save keeps the input · offline or timeout · permission denied · destructive confirm names object and scope · undo where reversible.

**Both themes:** each state checked in Light and Dark.

Use the State-Complete design system skill for token and rule references.

## 4. Report
Start with one line: the count of missing states and the single most important one.

Then a table:

| Element | Missing / broken state | Why it matters | Fix (token or component) | Priority |

Priority: **P1** blocks a task or fails WCAG AA · **P2** the user gets confused or loses work · **P3** polish.

For a P1 accessibility finding, name the WCAG 2.2 criterion (for example "1.4.11 Non-text Contrast") and use the pass rule for that component from the design system skill's `references/wcag-2.2-aa.md`. A missing state that breaks one of the component's listed rules is P1 (for example a Calendar day state with only a color change breaks 1.4.1).

Then list the states that exist and are correct, in one line each, so the audit can be trusted.

Don't praise. Don't invent states the subject can't reach (a static label has no hover).
