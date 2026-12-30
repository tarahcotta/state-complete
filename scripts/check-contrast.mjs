// WCAG AA contrast check for the token pairs the components use, in every theme.
// Fails (exit 1) if any pair drops below its minimum. Usage: node scripts/check-contrast.mjs
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
const byName = Object.fromEntries(tokens.color.tokens.map(t => [t.name, t.value]));
const themes = tokens.color.themes.map(t => t.id);

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = c => { const [r, g, b] = hex(c).map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const val = (name, theme) => { const v = byName[name]; return typeof v === 'string' ? v : v[theme] ?? v[themes[0]]; };

const pairs = [];
for (const bg of ['bg-canvas', 'bg-surface', 'bg-subtle', 'bg-secondary-hover', 'bg-accent-subtle']) for (const fg of ['text-primary', 'text-secondary']) pairs.push([fg, bg, 4.5]);
for (const bg of ['bg-canvas', 'bg-surface']) for (const fg of ['text-accent', 'text-danger', 'text-success', 'text-warning']) pairs.push([fg, bg, 4.5]);
pairs.push(['text-accent', 'bg-accent-subtle', 4.5], ['text-danger', 'bg-danger-subtle', 4.5], ['text-success', 'bg-success-subtle', 4.5], ['text-warning', 'bg-warning-subtle', 4.5]);
for (const bg of ['bg-accent', 'bg-accent-hover', 'bg-accent-pressed', 'bg-danger', 'bg-danger-hover', 'bg-danger-pressed']) pairs.push(['text-on-accent', bg, 4.5]);
for (const bg of ['bg-canvas', 'bg-surface', 'bg-subtle']) pairs.push(['border-default', bg, 3]); // read-only fields sit on bg-subtle
for (const fg of [ 'border-focus', 'border-danger', 'bg-accent', 'bg-danger']) for (const bg of ['bg-canvas', 'bg-surface']) pairs.push([fg, bg, 3]);

let fails = 0;
for (const theme of themes) for (const [fg, bg, min] of pairs) {
  const r = ratio(val(fg, theme), val(bg, theme));
  if (r < min) { fails++; console.log(`FAIL ${theme}: ${fg} on ${bg} = ${r.toFixed(2)} (needs ${min})`); }
}
console.log(`${pairs.length * themes.length} pairs checked, ${fails} failures`);
process.exit(fails ? 1 : 0);
