# State-Complete Components

A neutral, platform-agnostic design system in which every component ships every state it can be in (default, hover, pressed, focus, disabled, loading, empty, error, partial, success), each with the reason it looks that way. WCAG 2.2 AA in Light and Dark.

| | |
|---|---|
| **Figma kit** | [State-Complete Components Kit](https://www.figma.com/design/YljESe4JWBm9RjhHxKZGHQ): 60+ component sets, state matrices with guidance, 4 page examples, 57 icons |
| **Figma a11y kit** | [A11y Annotations Kit](https://www.figma.com/design/tf3dtFoN32NlpTlZRlAnV8): pins, spec cards, heading tags and landmark regions |
| **Tokens** | [`tokens/tokens.json`](tokens/tokens.json) → [`tokens/tokens.css`](tokens/tokens.css) |
| **React** | [`packages/react`](packages/react): Button, TextField, Checkbox, Toggle, Badge, Alert, Tabs, Card, Icon |
| **Fonts** | [`fonts`](fonts): Inter (OFL 1.1) and Roboto Mono (Apache 2.0), self-hosted variable woff2 |
| **Icons** | [`icons`](icons): 57 outline glyphs, 16px grid, 1.5px stroke |
| **Claude plugin** | [`plugins/claude/state-complete-ds`](plugins/claude/state-complete-ds): the design system as a skill, plus `/state-audit` and `/a11y-annotate` |
| **Figma plugins** | [`annotation-placer`](plugins/figma/annotation-placer): places a11y annotations on any design · [`token-sync`](plugins/figma/token-sync): syncs Figma variables and text styles with `tokens.json` |
| **Docs** | [Brand book](docs/brand-book.md) · [Component guidelines](docs/components) · [WCAG 2.2 AA criteria](docs/wcag-2.2-aa.md) · [Changelog](CHANGELOG.md) |

## Use the tokens

```html
<link rel="stylesheet" href="tokens/tokens.css">
<html data-theme="dark"> <!-- or "light"; with no attribute it follows the OS -->
```

```css
.panel { background: var(--bg-surface); color: var(--text-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: var(--spacing-lg); }
.panel :focus-visible { outline: none; box-shadow: var(--focus-ring); }
```

Pick tokens by role, not by color. The [brand book](docs/brand-book.md) has the role table.

## Install the Claude plugin

```
/plugin install state-complete-ds --marketplace tarahcotta/state-complete
```

After that, Claude uses the system whenever it builds or reviews UI. `/state-audit` lists missing states, and `/a11y-annotate` writes accessibility hand-off annotations.

## Run the Figma plugin

Figma desktop app → **Plugins → Development → Import plugin from manifest…** → `plugins/figma/annotation-placer/manifest.json`.

## Sources of truth

| Edit this | Not this |
|---|---|
| `tokens/tokens.json` | `tokens/tokens.css`, the Claude plugin's references |
| `icons/icons.json` | `icons/svg/*` |
| `packages/react/src/*` | the Claude plugin's copies |

Run `node scripts/build.mjs` after editing, then `node scripts/check-contrast.mjs`. CI runs both and fails if a generated file is out of date or a token pair drops below AA.

Figma and `tokens.json` stay in step through the [Token Sync plugin](plugins/figma/token-sync): export after a design change, import after a code change. Every pull request that touches tokens gets a table of the changes in its CI summary.

## Principles

1. Design the unhappy paths first.
2. Every state carries its reason.
3. Tokens, not values.
4. Accessible by construction.
5. Neutral on purpose: one accent hue, so your brand can take over.

## License

Code (tokens, React, icons, plugins, scripts): [MIT](LICENSE). Fonts keep their own licenses: [Inter](fonts/LICENSE-Inter.txt) (SIL OFL 1.1), [Roboto Mono](fonts/LICENSE-RobotoMono.txt) (Apache 2.0). The Figma Community files are published under Figma's Community license (CC BY 4.0).
