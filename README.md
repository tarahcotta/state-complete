# State-Complete Components

A neutral, platform-agnostic design system in which every component ships every state it can be in (default, hover, pressed, focus, disabled, loading, empty, error, partial, success), each with the reason it looks that way. WCAG 2.2 AA in Light and Dark.

| | |
|---|---|
| **Figma kit** | [State-Complete Components Kit](https://www.figma.com/community/file/1713411722747473225/state-complete-components-kit) on Figma Community: 60+ component sets, state matrices with guidance, 4 page examples, 57 icons |
| **Figma a11y kit** | [A11y Annotations Kit](https://www.figma.com/community/file/1714061036849737376/a11y-annotations-kit): pins, spec cards, heading tags and landmark regions |
| **HCI laws** | [HCI Laws Reference](https://www.figma.com/community/file/1714108171789452010/hci-laws-reference): 19 laws in 5 groups, each with its evidence, a diagram, how to design for it and where it shows up in this kit |
| **Research boards (FigJam)** | [Heuristic Evaluation Board](https://www.figma.com/community/file/1714063056378856103): Nielsen's 10 heuristics, severity, fix-first table · [Usability Test Synthesis Board](https://www.figma.com/community/file/1714087993026211524): study plan with predictions, session notes, affinity map, findings to fixes |
| **Tokens** | [`tokens/tokens.json`](tokens/tokens.json) → [`tokens/tokens.css`](tokens/tokens.css) |
| **React** | [`packages/react`](packages/react): a counterpart for every component page in the Figma kit (46 exports), from Button and Table to Calendar, Drawer and CommandPalette |
| **Code Connect** | [`packages/react/code-connect`](packages/react/code-connect): Figma → React mappings for Dev Mode (Figma Organization and Enterprise plans) |
| **Fonts** | [`fonts`](fonts): Inter (OFL 1.1) and Roboto Mono (Apache 2.0), self-hosted variable woff2 |
| **Icons** | [`icons`](icons): 57 outline glyphs, 16px grid, 1.5px stroke |
| **Claude plugin** | [`plugins/claude/state-complete-ds`](plugins/claude/state-complete-ds): the design system as a skill, plus `/state-audit` and `/a11y-annotate` |
| **Figma plugins** | [`token-sync`](plugins/figma/token-sync): syncs Figma variables and text styles with `tokens.json` · [`component-state-coverage`](plugins/figma/component-state-coverage): checks components against State-Complete's state conventions (not yet published) |
| **More Figma plugins** | Heuristic Review, Prediction Tracker, A11y Annotation Placer, Loop Doctor and Contrast in Context are in [tarahcotta/figma-plugins](https://github.com/tarahcotta/figma-plugins) |
| **Docs** | [Brand book](docs/brand-book.md) · [Component guidelines](docs/components) · [WCAG 2.2 AA criteria](docs/wcag-2.2-aa.md) · [Changelog](CHANGELOG.md) |

## Using the Figma kit from Community

You duplicated the [kit from Figma Community](https://www.figma.com/community/file/1713411722747473225/state-complete-components-kit) and want to use it with code. Everything below works from your copy.

1. **Tokens (any plan).** Copy [`tokens/tokens.css`](tokens/tokens.css) and the [`fonts`](fonts) folder into your project. Pick variables by role, set `data-theme` for Light or Dark and `data-size` for sm, lg or touch. Your copy's Light, Dark and size variables already match; the kit's AAA modes are in Figma only for now.
2. **React (any plan).** Load React 18, then `tokens.css`, [`packages/react/src/bundle.css`](packages/react/src/bundle.css) and [`bundle.js`](packages/react/src/bundle.js). Components are on `window.StateKit`; types are in [`index.d.ts`](packages/react/src/index.d.ts). Each component's rules are in [`docs/components`](docs/components).
3. **Your own colors (any plan).** Edit the variables in your copy, export with the [Token Sync plugin](plugins/figma/token-sync), and rebuild with `node scripts/build.mjs`. CI checks contrast.
4. **Code Connect (Organization or Enterprise plan only).** Figma only publishes Code Connect from files on those plans. On Professional or Starter, Dev Mode shows each component's description instead: a React example, how Figma properties map to props, and a link to the doc. On Organization or Enterprise:
   1. Fork this repo.
   2. In [`packages/react/figma.config.json`](packages/react/figma.config.json), set `"<KIT>"` to your copy's URL (Share → Copy link, then delete everything after the file name).
   3. Create a Figma personal access token with **File content: read** and **Code Connect: write**.
   4. Check, then publish:
      ```
      npm i --no-save --prefix packages/react @figma/code-connect@1
      FIGMA_TOKEN=<your token> node scripts/check-code-connect.mjs
      cd packages/react && FIGMA_ACCESS_TOKEN=<your token> npx figma connect publish
      ```
      The check confirms every Figma property the mappings use exists in your copy and names any that don't. Fix those first, or publish shows wrong code.
   5. To publish from CI instead, add the token as the `FIGMA_TOKEN` secret and set the repository variable `CODE_CONNECT_PUBLISH` to `true`.

Your copy doesn't get updates from the original. New versions are listed in [Releases](https://github.com/tarahcotta/state-complete/releases) and the [changelog](CHANGELOG.md). Bugs and missing states: [open an issue](https://github.com/tarahcotta/state-complete/issues).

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

## Run the Figma plugins

Figma desktop app → **Plugins → Development → Import plugin from manifest…** → `plugins/figma/token-sync/manifest.json` or `plugins/figma/component-state-coverage/manifest.json`. The A11y Annotation Placer, which places annotations from the [A11y Annotations Kit](https://www.figma.com/community/file/1714061036849737376/a11y-annotations-kit), is now in [figma-plugins](https://github.com/tarahcotta/figma-plugins/tree/main/annotation-placer).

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
