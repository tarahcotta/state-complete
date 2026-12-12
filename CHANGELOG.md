# Changelog

This project follows [Semantic Versioning](https://semver.org). Token renames and removed props are breaking changes.

## Unreleased

### Figma
- Every component is auto layout, including Avatar, Radio, Toggle track, progress track, icon frames and glyph frames (219 frames converted). The Toggle thumb now moves by alignment instead of x position.
- Responsive pass, checked by resizing all 310 variants to 70% and 160%: 23 fixed children now Fill, 39 long texts wrap, Select/Combobox values truncate, Breadcrumbs wrap, Pagination spreads, Steps share the width, and progress fill scales with the track.
- Bug: Combobox options were 2px wider than their list.
- Minimum widths: Sign-in and Password reset 280, Calendar, Table, Pagination.

### React
- Tabs scroll horizontally on narrow screens instead of widening the page; the focus ring is inset so scrolling can't clip it; arrow keys scroll the focused tab into view.

## 0.1.0 — 2026-12-11

First public release.

### Tokens
- 32 semantic color tokens in Light and Dark, 8 spacing steps, 4 radii, 7 type styles (Inter), and a focus-ring shadow.
- WCAG AA verified in both themes: 76 token pairs, plus 4,340 text layers in the Figma kit checked against their actual backgrounds.
- Dark `bg-accent-subtle` moved to indigo-950 so accent and secondary text pass 4.5:1 on selected rows.

### React
- Button, TextField, Checkbox, Toggle, Badge, Alert, Tabs, Card, Icon (`window.StateKit`, React 18, no build step).
- Buttons use `aria-disabled` and stay focusable. Tabs follow the WAI-ARIA tabs pattern. Toggle is `role="switch"`. Alert picks `role="alert"` or `role="status"` by tone.

### Icons
- 57 original outline glyphs at 16 and 24.

### Plugins
- Claude plugin `state-complete-ds`: design-system skill, `/state-audit`, `/a11y-annotate`.
- Figma plugin A11y Annotation Placer: pins, heading tags, landmarks and spec cards; reading-order numbering, renumbering, and markers that follow their layers.

### Figma
- Close buttons on Alert, Notification, Modal and Drawer now have a 24×24 target (WCAG 2.5.8).
- Dark preview frames on every component page, plus Dark copies of the page examples.
