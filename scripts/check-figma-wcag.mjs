// Drift check: does the Figma file still say what a11y/wcag-2.2-aa.json says?
// Reads the WCAG 2.2 AA page and each component page over the Figma REST API and compares them
// with the same core the Token Sync plugin uses. Needs a FIGMA_TOKEN (read-only personal access
// token with file content read scope); without one it prints a notice and exits 0.
//
// Usage: FIGMA_TOKEN=... node scripts/check-figma-wcag.mjs [--strict]
//   --strict   exit 1 when Figma differs (default: report only, because Figma is updated after merge)
//   --tree F   compare against a saved node tree (JSON array of pages) instead of calling the API
import { readFileSync, appendFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const FILE_KEY = process.env.FIGMA_FILE_KEY || 'YljESe4JWBm9RjhHxKZGHQ';
const require = createRequire(import.meta.url);
const core = require('../plugins/figma/token-sync/wcag-core.js');
const json = JSON.parse(readFileSync(new URL('../a11y/wcag-2.2-aa.json', import.meta.url), 'utf8'));
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const treeFile = args.includes('--tree') ? args[args.indexOf('--tree') + 1] : null;
const summary = s => { if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + '\n'); console.log(s); };

async function api(path) {
  const r = await fetch('https://api.figma.com/v1' + path, { headers: { 'X-Figma-Token': process.env.FIGMA_TOKEN } });
  if (!r.ok) throw new Error(`Figma API ${r.status} on ${path}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

let pages;
if (treeFile) pages = JSON.parse(readFileSync(treeFile, 'utf8'));
else {
  if (!process.env.FIGMA_TOKEN) {
    console.log('::notice::FIGMA_TOKEN is not set, so the Figma WCAG drift check was skipped. Add it as a repository secret to turn the check on.');
    process.exit(0);
  }
  const top = await api(`/files/${FILE_KEY}?depth=1`);
  const wanted = top.document.children.filter(p => p.name === core.WCAG_REF_PAGE || json.components[p.name]);
  const nodes = await api(`/files/${FILE_KEY}/nodes?ids=${wanted.map(p => encodeURIComponent(p.id)).join(',')}`);
  pages = wanted.map(p => nodes.nodes[p.id].document);
}

const changes = core.wcagCompare(core.wcagModel(json), core.wcagReadTree(pages, json));
if (!changes.length) {
  summary(`### WCAG criteria in Figma\n\nFigma matches \`a11y/wcag-2.2-aa.json\`: the reference page and ${Object.keys(json.components).length} component sections.`);
  process.exit(0);
}
const where = [...new Set(changes.map(c => c.where))];
const cell = s => String(s ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ').slice(0, 140);
summary(`### WCAG criteria in Figma\n\n${changes.length} difference(s) in ${where.length} section(s): ${where.join(', ')}.\n\nTo fix: open the Figma file, run **Token Sync → Compare criteria → Rebuild changed sections**, with the plugin built from this commit.\n\n| Where | What | Figma | JSON |\n|---|---|---|---|\n` +
  changes.slice(0, 60).map(c => `| ${cell(c.where)} | ${cell(c.kind + ' · ' + c.field)} | ${cell(c.have)} | ${cell(c.want)} |`).join('\n') + (changes.length > 60 ? `\n\n…and ${changes.length - 60} more.` : ''));
console.log(`::warning::Figma differs from a11y/wcag-2.2-aa.json in ${where.length} section(s). Run Token Sync → Rebuild changed sections.`);
process.exit(strict ? 1 : 0);
