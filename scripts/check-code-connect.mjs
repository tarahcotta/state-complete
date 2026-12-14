// Code Connect checks.
// 1. Parses every packages/react/code-connect/*.figma.tsx (fails on any unreadable file).
// 2. With FIGMA_TOKEN: checks that every Figma property and option a mapping uses still exists
//    on the live component, so a renamed variant in Figma fails CI instead of silently breaking Dev Mode.
// Run: npm i --no-save --prefix packages/react @figma/code-connect@1 && node scripts/check-code-connect.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = 'packages/react';
const out = join(mkdtempSync(join(tmpdir(), 'cc-')), 'parsed.json');
execFileSync(join(process.cwd(), dir, 'node_modules/.bin/figma'), ['connect', 'parse', '--skip-update-check', '--exit-on-unreadable-files', '-o', out], { cwd: dir, stdio: ['ignore', 'ignore', 'inherit'] });
const parsed = JSON.parse(readFileSync(out, 'utf8'));
console.log(`code connect: ${parsed.length} mappings parsed`);

// What each mapping needs from Figma: { nodeId: { property: Set(options) } }
const need = {};
for (const m of parsed) {
  const id = decodeURIComponent(m.figmaNode.split('node-id=')[1]).replace('-', ':');
  const e = need[id] = need[id] || {};
  const walk = p => {
    if (Array.isArray(p)) return p.forEach(walk);
    if (!p || typeof p !== 'object') return;
    if (p.args && p.args.figmaPropName) { const s = e[p.args.figmaPropName] = e[p.args.figmaPropName] || new Set(); Object.keys(p.args.valueMapping || {}).forEach(k => s.add(k)); }
    Object.values(p).forEach(walk);
  };
  walk(m.templateData && m.templateData.props);
  for (const [k, v] of Object.entries(m.variant || (m.templateData && m.templateData.variant) || {})) (e[k] = e[k] || new Set()).add(v);
}

if (!process.env.FIGMA_TOKEN) { console.log('FIGMA_TOKEN not set: skipped the check against the live Figma file.'); process.exit(0); }
// The Figma file comes from figma.config.json (the <KIT> URL), the one setting someone with their own copy changes.
const cfg = JSON.parse(readFileSync(join(dir, 'figma.config.json'), 'utf8')).codeConnect;
const KEY = ((cfg.documentUrlSubstitutions || {})['<KIT>'] || '').match(/\/(?:design|file)\/([0-9a-zA-Z]+)/)?.[1];
if (!KEY) { console.error('figma.config.json: set documentUrlSubstitutions["<KIT>"] to your Figma file URL'); process.exit(1); }
const r = await fetch(`https://api.figma.com/v1/files/${KEY}/nodes?ids=${encodeURIComponent(Object.keys(need).join(','))}&depth=1`, { headers: { 'X-Figma-Token': process.env.FIGMA_TOKEN } });
if (!r.ok) { console.error(`Figma API ${r.status}`); process.exit(1); }
const { nodes } = await r.json();
const problems = [];
let checked = 0;
for (const [id, props] of Object.entries(need)) {
  const doc = nodes[id] && nodes[id].document;
  if (!doc) { problems.push(`${id}: node not found in file ${KEY}. If this is your own copy, its components may have new node IDs: copy each component's link in Figma and update its URL in the mapping.`); continue; }
  const defs = {};
  for (const [k, v] of Object.entries(doc.componentPropertyDefinitions || {})) defs[k.split('#')[0]] = v;
  for (const [p, opts] of Object.entries(props)) {
    checked++;
    const d = defs[p];
    if (!d) { problems.push(`${doc.name}: property "${p}" no longer exists`); continue; }
    if (d.type === 'VARIANT') for (const o of opts) if (!d.variantOptions.includes(o)) problems.push(`${doc.name}: ${p} has no option "${o}"`);
  }
}
if (problems.length) { console.error('Code Connect mappings out of date with Figma:\n- ' + problems.join('\n- ')); process.exit(1); }
console.log(`code connect: ${checked} property references match Figma`);
