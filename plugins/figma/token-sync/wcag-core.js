// WCAG sync core: shared by the Figma plugin (bundled into code.js), scripts/build.mjs and
// scripts/check-figma-wcag.mjs. The pure functions work on any node tree that has
// { name, type, characters, children }: the Figma Plugin API and the Figma REST API both do.

const WCAG_REF_PAGE = 'WCAG 2.2 AA';
const WCAG_REF_FRAME = 'WCAG 2.2 AA — Pass criteria';
const WCAG_ROW = 'Row / WCAG 2.2 AA';
const PRINCIPLES = ['Perceivable', 'Operable', 'Understandable', 'Robust'];

function wcagValidate(json) {
  const crit = new Map(json.criteria.map(c => [c.id, c]));
  const problems = [];
  for (const b of Object.values(json.baselines)) for (const id of b.criteria) if (!crit.has(id)) problems.push(`baseline lists unknown criterion ${id}`);
  for (const [name, c] of Object.entries(json.components)) {
    if (!json.baselines[c.baseline]) problems.push(`${name}: unknown baseline "${c.baseline}"`);
    for (const [id, rule] of c.rules) {
      if (!crit.has(id)) problems.push(`${name}: unknown criterion ${id}`);
      if (!rule || !String(rule).trim()) problems.push(`${name} ${id}: empty rule`);
    }
  }
  return problems;
}

function wcagDecidedBy(json, id) {
  const parts = [];
  for (const b of Object.values(json.baselines)) if (b.criteria.includes(id)) parts.push(`${b.label.toLowerCase()} (baseline)`);
  if (parts.length === 2) parts.splice(0, 2, 'every component (baseline)');
  const named = Object.entries(json.components).filter(([, c]) => c.rules.some(([r]) => r === id)).map(([n]) => n);
  if (named.length) parts.push(named.join(', '));
  const c = json.criteria.find(x => x.id === id);
  if (!parts.length && c && c.note) parts.push(c.note);
  return parts.join('; ');
}

// What Figma should say, derived only from the JSON.
function wcagModel(json) {
  const crit = new Map(json.criteria.map(c => [c.id, c]));
  const baselineLine = key => {
    const b = json.baselines[key];
    return `Baseline · ${b.label.toLowerCase()}: ${b.criteria.join(' · ')}. Rules and tests are on the ${WCAG_REF_PAGE} page.`;
  };
  const pages = {};
  for (const [name, c] of Object.entries(json.components)) {
    pages[name] = {
      baseline: baselineLine(c.baseline),
      rows: c.rules.map(([id, rule]) => ({ id, code: `${id} · ${crit.get(id).level}`, name: crit.get(id).name, rule })),
    };
  }
  const reference = {
    intro: `${json.standard} Each component page has a “Passes WCAG 2.2 AA when” section with the criteria it decides and the exact rule for that component.`,
    passes: json.passes.map(s => '•  ' + s),
    baselines: Object.entries(json.baselines).map(([key, b]) => ({ key, title: 'Baseline · ' + b.label.toLowerCase(), lines: b.criteria.map(id => `${id} ${crit.get(id).name}`) })),
    rows: json.criteria.map(c => ({ id: c.id, principle: c.principle, code: `${c.id} · Level ${c.level}`, name: c.name, passes: c.passes, test: c.test, decidedBy: wcagDecidedBy(json, c.id) })),
  };
  return { pages, reference };
}

// ---- reading a node tree ----
function texts(node) {
  const out = [];
  (function walk(n) { if (n.type === 'TEXT') out.push(n.characters); if (n.children) n.children.forEach(walk); })(node);
  return out;
}
function find(node, pred) {
  if (pred(node)) return node;
  for (const c of node.children || []) { const r = find(c, pred); if (r) return r; }
  return null;
}

// pages: array of page-like nodes ({ name, children }). Returns what Figma currently says.
function wcagReadTree(pages, json) {
  const snap = { pages: {}, reference: null };
  for (const name of Object.keys(json.components)) {
    const page = pages.find(p => p.name === name);
    if (!page) { snap.pages[name] = { missingPage: true }; continue; }
    const host = find(page, n => n.name === WCAG_ROW || n.name === WCAG_REF_FRAME);
    if (!host) { snap.pages[name] = null; continue; }
    const t = texts(host);
    const list = find(host, n => n.name === 'Criteria');
    const rows = list ? list.children.filter(r => r.name.startsWith('Criterion / ')).map(r => { const x = texts(r); return { id: r.name.slice('Criterion / '.length), code: x[0], name: x[1], rule: x[2] }; }) : [];
    snap.pages[name] = { baseline: t[2], rows };
  }
  const refPage = pages.find(p => p.name === WCAG_REF_PAGE);
  const root = refPage && find(refPage, n => n.name === WCAG_REF_FRAME);
  if (root) {
    const head = find(root, n => n.name === 'Header');
    const how = find(root, n => n.name === 'How it works');
    const boxes = how ? how.children : [];
    const passesBox = boxes.find(b => b.name === 'A component passes when');
    const tbl = find(root, n => n.name === 'Criteria');
    snap.reference = {
      intro: head ? texts(head)[2] : undefined,
      passes: passesBox ? texts(passesBox).slice(1) : [],
      baselines: boxes.filter(b => b.name.startsWith('Baseline · ')).map(b => ({ title: b.name, lines: texts(b).slice(1).filter(l => !l.startsWith('Everything in')) })),
      rows: tbl ? tbl.children.filter(r => r.name.startsWith('Row / ') && r.name !== 'Row / Header').map(r => { const x = texts(r); return { id: r.name.slice(6), code: x[0], name: x[1], passes: x[2], test: x[3], decidedBy: x[4] }; }) : [],
    };
  }
  return snap;
}

// ---- comparing ----
function wcagCompare(model, snap) {
  const out = [];
  const diff = (where, field, want, have) => { if ((want || '') !== (have || '')) out.push({ where, kind: have === undefined || have === null ? 'missing' : 'changed', field, want, have }); };
  for (const [name, want] of Object.entries(model.pages)) {
    const have = snap.pages[name];
    if (have && have.missingPage) { out.push({ where: name, kind: 'no-page', field: 'page', want: 'a page named ' + name }); continue; }
    if (!have) { out.push({ where: name, kind: 'missing', field: 'section', want: `${want.rows.length} criteria` }); continue; }
    diff(name, 'baseline', want.baseline, have.baseline);
    const ids = new Set([...want.rows.map(r => r.id), ...have.rows.map(r => r.id)]);
    for (const id of ids) {
      const w = want.rows.find(r => r.id === id), h = have.rows.find(r => r.id === id);
      if (!h) { out.push({ where: name, kind: 'missing', field: id, want: w.rule }); continue; }
      if (!w) { out.push({ where: name, kind: 'extra', field: id, have: h.rule }); continue; }
      for (const f of ['code', 'name', 'rule']) diff(name, `${id} ${f}`, w[f], h[f]);
    }
    const order = (a) => a.map(r => r.id).join(',');
    const wo = order(want.rows), ho = order(have.rows.filter(r => want.rows.some(w => w.id === r.id)));
    if (wo !== ho && want.rows.length === have.rows.length) out.push({ where: name, kind: 'changed', field: 'order', want: wo, have: ho });
  }
  const R = model.reference, H = snap.reference;
  if (!H) out.push({ where: WCAG_REF_PAGE, kind: 'missing', field: 'page', want: `${R.rows.length} criteria` });
  else {
    diff(WCAG_REF_PAGE, 'intro', R.intro, H.intro);
    diff(WCAG_REF_PAGE, 'passes', R.passes.join('\n'), H.passes.join('\n'));
    for (const b of R.baselines) { const h = H.baselines.find(x => x.title === b.title); diff(WCAG_REF_PAGE, b.title, b.lines.join('\n'), h ? h.lines.join('\n') : undefined); }
    const ids = new Set([...R.rows.map(r => r.id), ...H.rows.map(r => r.id)]);
    for (const id of ids) {
      const w = R.rows.find(r => r.id === id), h = H.rows.find(r => r.id === id);
      if (!h) { out.push({ where: WCAG_REF_PAGE, kind: 'missing', field: id, want: w.name }); continue; }
      if (!w) { out.push({ where: WCAG_REF_PAGE, kind: 'extra', field: id, have: h.name }); continue; }
      for (const f of ['code', 'name', 'passes', 'test', 'decidedBy']) diff(WCAG_REF_PAGE, `${id} ${f}`, w[f], h[f]);
    }
  }
  return out;
}

// ---- writing to Figma (Plugin API only) ----
async function wcagContext(figma) {
  const ts = await figma.getLocalTextStylesAsync();
  for (const s of ts) await figma.loadFontAsync(s.fontName);
  const vars = await figma.variables.getLocalVariablesAsync('COLOR');
  const style = n => { const s = ts.find(x => x.name === n); if (!s) throw new Error(`Text style "${n}" is missing.`); return s.id; };
  const paint = n => { const v = vars.find(x => x.name === n); if (!v) throw new Error(`Color variable "${n}" is missing.`); return [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', v)]; };
  async function tx(parent, s, st, color, w) {
    const t = figma.createText(); await t.setTextStyleIdAsync(style(st)); t.characters = s; t.fills = paint(color); parent.appendChild(t);
    if (w === 'fill') { t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; } else if (w) { t.textAutoResize = 'HEIGHT'; t.resize(w, t.height); }
    return t;
  }
  function fr(parent, name, dir, gap, pad, fill) {
    const f = figma.createFrame(); f.name = name; f.layoutMode = dir; f.itemSpacing = gap;
    [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = Array.isArray(pad) ? pad : [pad, pad, pad, pad];
    f.fills = fill ? paint(fill) : []; f.clipsContent = false; if (parent) parent.appendChild(f);
    f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; return f;
  }
  function topRule(f) { f.strokes = paint('color/border/subtle'); f.strokeTopWeight = 1; f.strokeBottomWeight = 0; f.strokeLeftWeight = 0; f.strokeRightWeight = 0; }
  return { tx, fr, paint, topRule };
}

async function wcagBuildSection(figma, ctx, page, want) {
  const { tx, fr, paint, topRule } = ctx;
  const old = find(page, n => n.name === WCAG_ROW || n.name === WCAG_REF_FRAME);
  let parent = null, index, pos;
  if (old) { parent = old.parent; index = parent.children.indexOf(old); pos = { x: old.x, y: old.y }; old.remove(); }
  const mat = page.children.find(n => n.type === 'FRAME' && /State matrix/.test(n.name));
  let host;
  if (mat) {
    host = fr(null, WCAG_ROW, 'VERTICAL', 12, [24, 0, 0, 0]);
    if (parent === mat && index !== undefined) mat.insertChild(index, host); else mat.appendChild(host);
    host.layoutSizingHorizontal = 'FILL'; topRule(host);
  } else {
    host = fr(null, WCAG_REF_FRAME, 'VERTICAL', 12, 48, 'color/bg/canvas'); page.appendChild(host);
    host.counterAxisSizingMode = 'FIXED'; host.resize(1280, 100); host.cornerRadius = 16;
    if (pos) { host.x = pos.x; host.y = pos.y; } else { host.x = 0; host.y = Math.max(0, ...page.children.filter(n => n !== host).map(n => n.y + n.height)) + 120; }
  }
  await tx(host, 'ACCESSIBILITY', 'Label/S', 'color/text/accent');
  await tx(host, 'Passes WCAG 2.2 AA when', 'Heading/M', 'color/text/primary');
  await tx(host, want.baseline, 'Body/S', 'color/text/secondary', 'fill');
  const list = fr(host, 'Criteria', 'VERTICAL', 0, [8, 0, 0, 0]); list.layoutSizingHorizontal = 'FILL';
  for (const r of want.rows) {
    const row = fr(list, 'Criterion / ' + r.id, 'HORIZONTAL', 24, [12, 0, 12, 0]); row.layoutSizingHorizontal = 'FILL'; topRule(row);
    await tx(row, r.code, 'Mono/S', 'color/text/accent', 120);
    await tx(row, r.name, 'Label/M', 'color/text/primary', 260);
    await tx(row, r.rule, 'Body/S', 'color/text/primary', 'fill');
  }
  return host;
}

async function wcagBuildReference(figma, ctx, R) {
  const { tx, fr, paint, topRule } = ctx;
  let page = figma.root.children.find(p => p.name === WCAG_REF_PAGE);
  if (!page) { page = figma.createPage(); page.name = WCAG_REF_PAGE; const inv = figma.root.children.findIndex(p => p.name === 'Inventory'); figma.root.insertChild(inv >= 0 ? inv + 1 : figma.root.children.length, page); }
  await page.loadAsync();
  const old = page.children.find(n => n.name === WCAG_REF_FRAME); const pos = old ? { x: old.x, y: old.y } : { x: 0, y: 0 }; if (old) old.remove();
  const root = fr(null, WCAG_REF_FRAME, 'VERTICAL', 32, 48, 'color/bg/canvas'); page.appendChild(root);
  root.counterAxisSizingMode = 'FIXED'; root.resize(1600, 100); root.cornerRadius = 16; root.x = pos.x; root.y = pos.y;
  const head = fr(root, 'Header', 'VERTICAL', 8, 0); head.layoutSizingHorizontal = 'FILL';
  await tx(head, 'ACCESSIBILITY · WCAG 2.2 AA', 'Label/S', 'color/text/accent');
  await tx(head, 'When a component passes WCAG 2.2 AA', 'Heading/L', 'color/text/primary');
  await tx(head, R.intro, 'Body/M', 'color/text/secondary', 'fill');
  const how = fr(root, 'How it works', 'HORIZONTAL', 24, 0); how.layoutSizingHorizontal = 'FILL'; how.counterAxisAlignItems = 'MIN';
  async function box(title, lines) { const b = fr(how, title, 'VERTICAL', 10, 24, 'color/bg/surface'); b.cornerRadius = 12; b.layoutSizingHorizontal = 'FILL'; await tx(b, title, 'Heading/S', 'color/text/primary'); for (const l of lines) await tx(b, l, 'Body/S', 'color/text/primary', 'fill'); return b; }
  const boxes = [await box('A component passes when', R.passes)];
  for (const b of R.baselines) boxes.push(await box(b.title, b.lines));
  boxes.forEach(b => { b.layoutSizingVertical = 'FILL'; });
  const cols = [300, 560, 330];
  const tbl = fr(root, 'Criteria', 'VERTICAL', 0, 0); tbl.layoutSizingHorizontal = 'FILL';
  const hdr = fr(tbl, 'Row / Header', 'HORIZONTAL', 24, [12, 16, 12, 16], 'color/bg/surface'); hdr.layoutSizingHorizontal = 'FILL'; hdr.cornerRadius = 8;
  for (const [i, h] of ['Criterion', 'Passes when', 'How to test', 'Decided by'].entries()) { const t = await tx(hdr, h, 'Label/S', 'color/text/secondary', i < 3 ? cols[i] : 'fill'); }
  for (const pr of PRINCIPLES) {
    const g = fr(tbl, 'Group / ' + pr, 'HORIZONTAL', 0, [32, 16, 8, 16]); g.layoutSizingHorizontal = 'FILL'; await tx(g, pr, 'Heading/M', 'color/text/primary');
    for (const r of R.rows.filter(x => x.principle === pr)) {
      const row = fr(tbl, 'Row / ' + r.id, 'HORIZONTAL', 24, 16); row.layoutSizingHorizontal = 'FILL'; topRule(row);
      const c0 = fr(row, 'Criterion', 'VERTICAL', 4, 0); c0.counterAxisSizingMode = 'FIXED'; c0.resize(cols[0], 10);
      await tx(c0, r.code, 'Mono/S', 'color/text/accent'); await tx(c0, r.name, 'Heading/S', 'color/text/primary', 'fill');
      await tx(row, r.passes, 'Body/S', 'color/text/primary', cols[1]);
      await tx(row, r.test, 'Body/S', 'color/text/secondary', cols[2]);
      await tx(row, r.decidedBy, 'Body/S', 'color/text/secondary', 'fill');
    }
  }
  return root;
}

// Rebuilds only what differs. Returns a log of what changed (or would change, with dryRun).
async function wcagApply(figma, json, { dryRun } = {}) {
  const problems = wcagValidate(json); if (problems.length) throw new Error('wcag-2.2-aa.json: ' + problems.join('; '));
  const model = wcagModel(json);
  const pages = figma.root.children;
  for (const p of pages) if (p.name === WCAG_REF_PAGE || json.components[p.name]) await p.loadAsync();
  const changes = wcagCompare(model, wcagReadTree(pages, json));
  const where = [...new Set(changes.filter(c => c.kind !== 'no-page').map(c => c.where))];
  const log = changes.filter(c => c.kind === 'no-page').map(c => `Skipped ${c.where}: no page with that name`);
  if (dryRun) return { changes, log: log.concat(where.map(w => `Would rebuild ${w === WCAG_REF_PAGE ? 'the reference page' : w + ' section'}`)) };
  const ctx = await wcagContext(figma);
  for (const w of where) {
    if (w === WCAG_REF_PAGE) { await wcagBuildReference(figma, ctx, model.reference); log.push('Rebuilt the reference page'); }
    else { await wcagBuildSection(figma, ctx, pages.find(p => p.name === w), model.pages[w]); log.push(`Rebuilt ${w}`); }
  }
  return { changes, log };
}

if (typeof module !== 'undefined') module.exports = { wcagValidate, wcagDecidedBy, wcagModel, wcagReadTree, wcagCompare, WCAG_REF_PAGE, WCAG_REF_FRAME, WCAG_ROW };
