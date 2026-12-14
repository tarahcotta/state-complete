# @state-complete/react

The nine components that are live in code: Button, TextField, Checkbox, Toggle, Badge, Alert, Tabs, Card and Icon.

For now this is a single classic script (`src/bundle.js`) that assigns `window.StateKit`, plus `src/bundle.css`. There's no build step and no npm package yet, so it drops into prototypes, HTML pages and Claude artifacts as is.

```html
<link rel="stylesheet" href="../../tokens/tokens.css">
<link rel="stylesheet" href="src/bundle.css">
<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="src/bundle.js"></script>
<script>
  const { Button, Icon } = window.StateKit;
  ReactDOM.createRoot(document.getElementById('app')).render(
    React.createElement(Button, { leading: React.createElement(Icon, { name: 'plus' }) }, 'New project'));
</script>
```

Props are documented in `src/index.d.ts`. Usage rules for each component are in [`docs/components`](../../docs/components).

**Roadmap:** ES module + TypeScript source, an npm package, and the remaining 50+ components from the Figma kit (Table, Modal, Select and Combobox first).

## Code Connect
`code-connect/*.figma.tsx` maps each Figma component to its React component, so Dev Mode can show real usage instead of generated CSS. Edit a mapping when you rename a prop here or a property in Figma; CI fails if a mapping points at a Figma property or option that no longer exists.

Publishing needs a Figma Organization or Enterprise plan. Working from a Community copy of the kit? Follow [Using the Figma kit from Community](../../README.md#using-the-figma-kit-from-community) in the main README. When the kit's file is on one, set the repository variable `CODE_CONNECT_PUBLISH` to `true` (Settings → Secrets and variables → Actions → Variables) and make sure the `FIGMA_TOKEN` secret has the Code Connect write scope. Every push to `main` then publishes.
