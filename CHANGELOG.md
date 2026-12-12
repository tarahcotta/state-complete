# Changelog

This project follows [Semantic Versioning](https://semver.org). Token renames and removed props are breaking changes.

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
