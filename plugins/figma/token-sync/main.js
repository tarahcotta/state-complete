// Token Sync — plugin entry. code.js = sync-core.js + this file (built by scripts/build.mjs).
figma.showUI(__html__, { width: 460, height: 760, themeColors: true, title: 'Token Sync' });

function parse(json) {
  if (!json || !json.trim()) throw new Error('Paste or choose your tokens.json first.');
  try { return JSON.parse(json); } catch (e) { throw new Error('That isn’t valid JSON: ' + e.message); }
}
function counts(snap) { return { colors: Object.keys(snap.colors).length, themes: snap.themes.map(t => t.name).join(' + '), spacing: Object.keys(snap.spacing).length, radius: Object.keys(snap.radius).length, styles: Object.keys(snap.styles).length }; }

(async () => {
  const saved = await figma.clientStorage.getAsync('tokens.json');
  figma.ui.postMessage({ type: 'restore', json: saved || '', wcag: { criteria: WCAG_JSON.criteria.length, components: Object.keys(WCAG_JSON.components).length } });
})();

figma.ui.onmessage = async msg => {
  try {
    if (msg.json !== undefined) await figma.clientStorage.setAsync('tokens.json', msg.json);
    if (msg.type === 'compare') {
      const tokens = parse(msg.json); const snap = await readFigma(figma);
      figma.ui.postMessage({ type: 'diff', changes: compare(snap, tokens), counts: counts(snap) });
    } else if (msg.type === 'export') {
      const tokens = msg.json && msg.json.trim() ? parse(msg.json) : null; const snap = await readFigma(figma);
      const merged = mergeIntoTokens(snap, tokens);
      figma.ui.postMessage({ type: 'exported', json: JSON.stringify(merged, null, 2) + '\n', changes: tokens ? compare(snap, tokens) : null, counts: counts(snap) });
    } else if (msg.type === 'preview-import') {
      const tokens = parse(msg.json); const snap = await readFigma(figma);
      figma.ui.postMessage({ type: 'import-preview', log: await applyToFigma(figma, tokens, snap, { dryRun: true }) });
    } else if (msg.type === 'apply-import') {
      const tokens = parse(msg.json); const snap = await readFigma(figma);
      const log = await applyToFigma(figma, tokens, snap, { dryRun: false });
      figma.ui.postMessage({ type: 'imported', log });
    } else if (msg.type === 'wcag-compare') {
      const r = await wcagApply(figma, WCAG_JSON, { dryRun: true });
      figma.ui.postMessage({ type: 'wcag-diff', changes: r.changes, log: r.log });
    } else if (msg.type === 'wcag-apply') {
      const r = await wcagApply(figma, WCAG_JSON, { dryRun: false });
      figma.ui.postMessage({ type: 'wcag-applied', log: r.log });
    }
  } catch (e) {
    figma.ui.postMessage({ type: 'error', message: e && e.message ? e.message : String(e) });
  }
};
