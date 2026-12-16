# Avatar

A person's photo, falling back to initials, then a generic glyph. **AvatarGroup** overlaps several.

## Rules
- Sizes 24, 32 and 48.
- Set `nameShown` when the name is printed next to it, so screen readers don't hear the name twice.
- Status (online, away, busy, offline) is a dot plus words, never the dot alone.

## Accessibility
- The image's alt is the person's name, or empty with `nameShown` (WCAG 1.1.1).
- A broken image falls back to initials.
- AvatarGroup's "+3" is named "3 more people".
