// Unit tests for the Token Sync mapping: a Figma snapshot built from tokens.json must
// compare clean, merge back to identical values, and names must round-trip.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const core = require('../plugins/figma/token-sync/sync-core.js');
const tokens = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } };

// names
for (const t of tokens.color.tokens) ok(core.figmaNameToToken(core.tokenToFigmaColorName(t.name)) === t.name, `color name round trip ${t.name}`);
for (const g of tokens.type.groups) for (const s of g.styles) ok(core.styleNameToToken(core.tokenToStyleName(s.name)) === s.name, `style name round trip ${s.name}`);
ok(core.styleNameToToken('Heading/M') === 'heading-m' && core.styleNameToToken('Display') === 'display', 'Figma style names');
ok(core.toHex(core.fromHex('#0e0e1080')) === '#0e0e1080' && core.toHex(core.fromHex('#4f46e5')) === '#4f46e5', 'hex round trip');

// snapshot that mirrors tokens.json exactly
const snap = { themes: tokens.color.themes, colors: {}, spacing: {}, radius: {}, styles: {} };
for (const t of tokens.color.tokens) snap.colors[t.name] = { value: t.value };
for (const f of ['spacing', 'radius']) for (const t of tokens[f].tokens) snap[f][t.name] = { value: t.value };
for (const g of tokens.type.groups) for (const s of g.styles) snap.styles[s.name] = { fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, letterSpacing: s.letterSpacing };
ok(core.compare(snap, tokens).length === 0, 'identical snapshot compares clean');
const merged = core.mergeIntoTokens(snap, tokens);
ok(JSON.stringify(merged.color.tokens) === JSON.stringify(tokens.color.tokens), 'merge keeps colors and usage notes');
ok(JSON.stringify(merged.type.fonts) === JSON.stringify(tokens.type.fonts), 'merge keeps fonts');

// a design change is detected and merged
snap.colors['bg-accent'] = { value: { light: '#4338ca', dark: '#818cf8' } };
const ch = core.compare(snap, tokens);
ok(ch.length === 1 && ch[0].kind === 'changed' && ch[0].detail === 'light', 'detects one changed color');
ok(core.mergeIntoTokens(snap, tokens).color.tokens.find(t => t.name === 'bg-accent').value.light === '#4338ca', 'merge applies the change');
snap.colors['bg-brand'] = { value: { light: '#000000', dark: '#ffffff' } };
ok(core.compare(snap, tokens).some(c => c.kind === 'figma-only' && c.name === 'bg-brand'), 'detects a new Figma token');

console.log(fails ? `${fails} failed` : 'token sync: all tests passed');
process.exit(fails ? 1 : 0);
