// Token Sync core — shared by the plugin (code.js) and the repo's tests.
// Maps Figma variables + text styles  <->  tokens/tokens.json (the repo's source of truth).
//
// Figma conventions (State-Complete kit):
//   Color collection "Color", modes = themes (Light, Dark), names "color/<group>/<name>" → token "<group>-<name>"
//   Collections "Spacing" and "Radius", FLOAT, names "spacing/md" → "spacing-md", "radius/lg" → "radius-lg"
//   Text styles "Heading/M" → "heading-m", "Display" → "display"
// Anything else (usage notes, fonts, shadows, meta) lives only in tokens.json and is preserved.

const COLLECTIONS = { color: 'Color', spacing: 'Spacing', radius: 'Radius', primitives: 'Primitives', size: 'Size' };
const WEIGHTS = { Thin: 100, ExtraLight: 200, 'Extra Light': 200, Light: 300, Regular: 400, Medium: 500, SemiBold: 600, 'Semi Bold': 600, Bold: 700, ExtraBold: 800, 'Extra Bold': 800, Black: 900 };

function figmaNameToToken(name) { return name.replace(/^color\//, '').split('/').join('-').replace(/\s+/g, '-').toLowerCase(); }
function tokenToFigmaColorName(token) { const i = token.indexOf('-'); return i < 0 ? 'color/' + token : `color/${token.slice(0, i)}/${token.slice(i + 1)}`; }
function styleNameToToken(name) { return name.split('/').map(s => s.trim()).join('-').replace(/\s+/g, '-').toLowerCase(); }
function tokenToStyleName(token) { return token.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('/'); }

function toHex(c) {
  const h = x => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0');
  const a = c.a === undefined ? 1 : c.a;
  return '#' + h(c.r) + h(c.g) + h(c.b) + (a < 0.999 ? h(a) : '');
}
function fromHex(hex) {
  const m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(hex.trim()); if (!m) return null;
  const n = parseInt(m[1], 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: m[2] ? parseInt(m[2], 16) / 255 : 1 };
}
const px = v => (typeof v === 'number' ? v : parseFloat(String(v)));
const fmtPx = n => `${Math.round(n * 100) / 100}px`;

// ---------- read Figma into a plain snapshot ----------
async function readFigma(figma) {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  const vars = await figma.variables.getLocalVariablesAsync();
  const byId = Object.fromEntries(vars.map(v => [v.id, v]));
  const colById = Object.fromEntries(cols.map(c => [c.id, c]));
  const find = name => cols.find(c => c.name === name);

  function resolve(v, modeName) {
    let cur = v, guard = 0;
    while (cur && guard++ < 12) {
      const col = colById[cur.variableCollectionId];
      const mode = col.modes.find(m => m.name === modeName) || col.modes.find(m => m.modeId === col.defaultModeId) || col.modes[0];
      const val = cur.valuesByMode[mode.modeId];
      if (val && val.type === 'VARIABLE_ALIAS') { cur = byId[val.id]; continue; }
      return val;
    }
    return null;
  }

  const snap = { themes: [], colors: {}, spacing: {}, radius: {}, styles: {} };
  const color = find(COLLECTIONS.color);
  if (color) {
    snap.themes = color.modes.map(m => ({ id: m.name.toLowerCase(), name: m.name }));
    for (const v of vars.filter(x => x.variableCollectionId === color.id && x.resolvedType === 'COLOR')) {
      const value = {};
      for (const m of color.modes) { const c = resolve(v, m.name); if (c) value[m.name.toLowerCase()] = toHex(c); }
      snap.colors[figmaNameToToken(v.name)] = { value, figmaName: v.name, id: v.id };
    }
  }
  for (const fam of ['spacing', 'radius']) {
    const col = find(COLLECTIONS[fam]); if (!col) continue;
    for (const v of vars.filter(x => x.variableCollectionId === col.id && x.resolvedType === 'FLOAT')) {
      const n = resolve(v, col.modes[0].name);
      snap[fam][figmaNameToToken(v.name)] = { value: fmtPx(n), figmaName: v.name, id: v.id };
    }
  }
  // Size: one variable per token, one mode per size (md, sm, lg, touch)
  snap.sizeModes = []; snap.sizes = {};
  const size = find(COLLECTIONS.size);
  if (size) {
    snap.sizeModes = size.modes.map(m => m.name);
    for (const v of vars.filter(x => x.variableCollectionId === size.id && x.resolvedType === 'FLOAT')) {
      const value = {}; for (const m of size.modes) { const n = resolve(v, m.name); if (typeof n === 'number') value[m.name] = fmtPx(n); }
      snap.sizes[figmaNameToToken(v.name)] = { value, figmaName: v.name, id: v.id };
    }
  }
  for (const s of await figma.getLocalTextStylesAsync()) {
    const lh = s.lineHeight.unit === 'PIXELS' ? fmtPx(s.lineHeight.value) : s.lineHeight.unit === 'PERCENT' ? `${s.lineHeight.value / 100}` : 'normal';
    const ls = s.letterSpacing.unit === 'PIXELS' ? s.letterSpacing.value : (s.letterSpacing.value / 100) * s.fontSize;
    snap.styles[styleNameToToken(s.name)] = {
      figmaName: s.name, id: s.id, family: s.fontName.family,
      fontSize: fmtPx(s.fontSize), lineHeight: lh, fontWeight: WEIGHTS[s.fontName.style.replace(/ Italic$/, '')] || 400,
      letterSpacing: Math.abs(ls) < 0.005 ? undefined : fmtPx(ls)
    };
  }
  return snap;
}

// ---------- compare a Figma snapshot with tokens.json ----------
function compare(snap, tokens) {
  const changes = []; // { kind, family, name, detail, figma, code }
  const codeColors = Object.fromEntries((tokens.color?.tokens || []).map(t => [t.name, t]));
  const themeIds = snap.themes.map(t => t.id);
  const valueIn = (t, theme) => (typeof t.value === 'string' ? (theme === themeIds[0] ? t.value : undefined) : t.value[theme] ?? (theme === themeIds[0] ? undefined : t.value[themeIds[0]]));
  for (const [name, f] of Object.entries(snap.colors)) {
    const c = codeColors[name];
    if (!c) { changes.push({ kind: 'figma-only', family: 'color', name, figma: f.value }); continue; }
    for (const th of themeIds) {
      const a = (f.value[th] || '').toLowerCase(), b = (valueIn(c, th) || '').toLowerCase();
      if (a !== b) changes.push({ kind: 'changed', family: 'color', name, detail: th, figma: a, code: b });
    }
  }
  for (const name of Object.keys(codeColors)) if (!snap.colors[name]) changes.push({ kind: 'code-only', family: 'color', name, code: codeColors[name].value });
  for (const fam of ['spacing', 'radius']) {
    const code = Object.fromEntries((tokens[fam]?.tokens || []).map(t => [t.name, t]));
    for (const [name, f] of Object.entries(snap[fam])) {
      if (!code[name]) changes.push({ kind: 'figma-only', family: fam, name, figma: f.value });
      else if (px(code[name].value) !== px(f.value)) changes.push({ kind: 'changed', family: fam, name, figma: f.value, code: code[name].value });
    }
    for (const name of Object.keys(code)) if (!snap[fam][name]) changes.push({ kind: 'code-only', family: fam, name, code: code[name].value });
  }
  if (snap.sizes) {
    const code = Object.fromEntries((tokens.size?.tokens || []).map(t => [t.name, t]));
    const modes = [...new Set([...(snap.sizeModes || []), ...(tokens.size?.modes || []).map(m => m.id)])];
    for (const [name, f] of Object.entries(snap.sizes)) {
      const c = code[name];
      if (!c) { changes.push({ kind: 'figma-only', family: 'size', name, figma: f.value }); continue; }
      for (const m of modes) if (px(f.value[m] ?? 'NaN') !== px(c.value[m] ?? 'NaN') && !(f.value[m] === undefined && c.value[m] === undefined)) changes.push({ kind: 'changed', family: 'size', name, detail: m, figma: f.value[m], code: c.value[m] });
    }
    for (const name of Object.keys(code)) if (!snap.sizes[name]) changes.push({ kind: 'code-only', family: 'size', name, code: code[name].value });
  }
  const codeStyles = {};
  for (const g of tokens.type?.groups || []) for (const s of g.styles) codeStyles[s.name] = Object.assign({ group: g.name, familyKey: s.family || g.family }, s);
  for (const [name, f] of Object.entries(snap.styles)) {
    const c = codeStyles[name];
    if (!c) { changes.push({ kind: 'figma-only', family: 'type', name, figma: `${f.fontSize}/${f.lineHeight} ${f.fontWeight}` }); continue; }
    for (const k of ['fontSize', 'lineHeight', 'fontWeight', 'letterSpacing']) {
      const a = f[k] === undefined ? 0 : (k === 'fontWeight' ? Number(f[k]) : px(f[k]));
      const b = c[k] === undefined ? 0 : (k === 'fontWeight' ? Number(c[k]) : px(c[k]));
      if (Math.abs(a - b) > 0.01) changes.push({ kind: 'changed', family: 'type', name, detail: k, figma: f[k] ?? '0', code: c[k] ?? '0' });
    }
  }
  for (const name of Object.keys(codeStyles)) if (!snap.styles[name]) changes.push({ kind: 'code-only', family: 'type', name, code: `${codeStyles[name].fontSize}/${codeStyles[name].lineHeight}` });
  return changes;
}

// ---------- Figma → tokens.json (merge: keeps usage notes, fonts, shadows, meta) ----------
function mergeIntoTokens(snap, tokens) {
  const out = JSON.parse(JSON.stringify(tokens || { name: 'Tokens', version: 1 }));
  out.color = out.color || { themes: [], tokens: [] };
  if (snap.themes.length) out.color.themes = snap.themes;
  const byName = Object.fromEntries(out.color.tokens.map(t => [t.name, t]));
  for (const [name, f] of Object.entries(snap.colors)) {
    if (byName[name]) byName[name].value = f.value;
    else out.color.tokens.push({ name, value: f.value, usage: 'TODO: describe when to use this token.' });
  }
  for (const fam of ['spacing', 'radius']) {
    out[fam] = out[fam] || { tokens: [] };
    const m = Object.fromEntries(out[fam].tokens.map(t => [t.name, t]));
    for (const [name, f] of Object.entries(snap[fam])) { if (m[name]) m[name].value = f.value; else out[fam].tokens.push({ name, value: f.value, usage: 'TODO: describe when to use this token.' }); }
  }
  if (snap.sizes && Object.keys(snap.sizes).length) {
    out.size = out.size || { modes: [], tokens: [] };
    for (const m of snap.sizeModes || []) if (!out.size.modes.find(x => x.id === m)) out.size.modes.push({ id: m, name: m, usage: 'TODO: describe when to use this size.' });
    const m = Object.fromEntries(out.size.tokens.map(t => [t.name, t]));
    for (const [name, f] of Object.entries(snap.sizes)) { if (m[name]) m[name].value = f.value; else out.size.tokens.push({ name, value: f.value, usage: 'TODO: describe when to use this token.' }); }
  }
  out.type = out.type || { fonts: [], families: {}, groups: [] };
  const all = {}; for (const g of out.type.groups) for (const s of g.styles) all[s.name] = s;
  for (const [name, f] of Object.entries(snap.styles)) {
    const target = all[name];
    const vals = { fontSize: f.fontSize, lineHeight: f.lineHeight, fontWeight: f.fontWeight };
    if (f.letterSpacing) vals.letterSpacing = f.letterSpacing;
    if (target) { Object.assign(target, vals); if (!f.letterSpacing) delete target.letterSpacing; }
    else {
      let g = out.type.groups.find(x => x.name === 'Unsorted');
      if (!g) { g = { name: 'Unsorted', family: Object.keys(out.type.families || {})[0] || 'sans', styles: [] }; out.type.groups.push(g); }
      g.styles.push(Object.assign({ name }, vals, { usage: 'TODO: describe when to use this style.' }));
    }
  }
  if (out.meta) out.meta.synced = new Date().toISOString().slice(0, 10);
  return out;
}

// ---------- tokens.json → Figma ----------
async function applyToFigma(figma, tokens, snap, opts) {
  const dry = !!(opts && opts.dryRun); const log = [];
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  const vars = await figma.variables.getLocalVariablesAsync();
  const find = n => cols.find(c => c.name === n);
  // primitives index: hex → variable (first mode), so semantic colors stay aliased
  const prim = find(COLLECTIONS.primitives); const primByHex = {};
  if (prim) for (const v of vars.filter(x => x.variableCollectionId === prim.id && x.resolvedType === 'COLOR')) { const val = v.valuesByMode[prim.modes[0].modeId]; if (val && val.r !== undefined && !primByHex[toHex(val)]) primByHex[toHex(val)] = v; }
  const color = find(COLLECTIONS.color);
  if (color) {
    const existing = Object.fromEntries(vars.filter(x => x.variableCollectionId === color.id).map(v => [figmaNameToToken(v.name), v]));
    for (const t of tokens.color?.tokens || []) {
      let v = existing[t.name];
      for (const m of color.modes) {
        const th = m.name.toLowerCase();
        const hex = typeof t.value === 'string' ? t.value : (t.value[th] ?? t.value[(tokens.color.themes[0] || {}).id]);
        if (!hex || !/^#/.test(hex)) continue;
        const cur = snap.colors[t.name] && snap.colors[t.name].value[th];
        if (cur && cur.toLowerCase() === hex.toLowerCase()) continue;
        log.push(`${v ? 'update' : 'create'} ${t.name} (${m.name}) → ${hex}${primByHex[hex.toLowerCase()] ? ' (alias ' + primByHex[hex.toLowerCase()].name + ')' : ''}`);
        if (dry) continue;
        if (!v) { v = figma.variables.createVariable(tokenToFigmaColorName(t.name), color, 'COLOR'); v.scopes = [t.name.startsWith('text') ? 'TEXT_FILL' : t.name.startsWith('border') ? 'STROKE_COLOR' : 'ALL_FILLS']; existing[t.name] = v; }
        const p = primByHex[hex.toLowerCase()];
        v.setValueForMode(m.modeId, p ? figma.variables.createVariableAlias(p) : fromHex(hex));
      }
      if (v && t.usage && !dry && v.description !== t.usage) v.description = t.usage;
    }
  }
  for (const fam of ['spacing', 'radius']) {
    const col = find(COLLECTIONS[fam]); if (!col) continue;
    const existing = Object.fromEntries(vars.filter(x => x.variableCollectionId === col.id).map(v => [figmaNameToToken(v.name), v]));
    for (const t of tokens[fam]?.tokens || []) {
      const n = px(t.value); const cur = snap[fam][t.name];
      if (cur && px(cur.value) === n) continue;
      log.push(`${cur ? 'update' : 'create'} ${t.name} → ${n}`);
      if (dry) continue;
      let v = existing[t.name];
      if (!v) { v = figma.variables.createVariable(t.name.replace('-', '/'), col, 'FLOAT'); v.scopes = fam === 'spacing' ? ['GAP', 'WIDTH_HEIGHT'] : ['CORNER_RADIUS']; }
      v.setValueForMode(col.modes[0].modeId, n);
    }
  }
  let sizeCol = find(COLLECTIONS.size); const sizeVars = {};
  if (tokens.size?.tokens?.length) {
    if (!sizeCol) { log.push('create collection Size with modes ' + tokens.size.modes.map(m => m.id).join(', ')); if (!dry) { sizeCol = figma.variables.createVariableCollection(COLLECTIONS.size); sizeCol.renameMode(sizeCol.modes[0].modeId, tokens.size.modes[0].id); } }
    if (sizeCol) for (const m of tokens.size.modes.slice(1)) if (!sizeCol.modes.find(x => x.name === m.id)) { log.push('add size mode ' + m.id); if (!dry) sizeCol.addMode(m.id); }
    const existing = sizeCol ? Object.fromEntries(vars.filter(x => x.variableCollectionId === sizeCol.id).map(v => [figmaNameToToken(v.name), v])) : {};
    for (const t of tokens.size.tokens) {
      let v = existing[t.name]; const cur = snap.sizes && snap.sizes[t.name];
      for (const m of tokens.size.modes) {
        const want = t.value[m.id]; if (want === undefined) continue;
        if (cur && px(cur.value[m.id] ?? 'NaN') === px(want)) continue;
        log.push(`${v || cur ? 'update' : 'create'} ${t.name} (${m.id}) → ${px(want)}`);
        if (dry) continue;
        if (!v) { v = figma.variables.createVariable(t.name.replace('-', '/'), sizeCol, 'FLOAT'); v.scopes = /text$/.test(t.name) ? ['FONT_SIZE'] : /line$/.test(t.name) ? ['LINE_HEIGHT'] : /padding|gap/.test(t.name) ? ['GAP'] : ['WIDTH_HEIGHT']; existing[t.name] = v; }
        const mode = sizeCol.modes.find(x => x.name === m.id); if (mode) v.setValueForMode(mode.modeId, px(want));
      }
      if (v && t.usage && !dry && v.description !== t.usage) v.description = t.usage;
      if (v) sizeVars[t.name] = v;
    }
  }
  const styles = await figma.getLocalTextStylesAsync();
  const byTok = Object.fromEntries(styles.map(s => [styleNameToToken(s.name), s]));
  const famName = key => ((tokens.type.families || {})[key] || 'Inter').split(',')[0].replace(/["']/g, '').trim();
  const styleFor = w => (Object.entries(WEIGHTS).find(([k, v]) => v === Number(w) && !k.includes('Extra') && k !== 'SemiBold') || ['Regular'])[0];
  for (const g of tokens.type?.groups || []) for (const s of g.styles) {
    const cur = snap.styles[s.name];
    const same = cur && px(cur.fontSize) === px(s.fontSize) && px(cur.lineHeight) === px(s.lineHeight) && Number(cur.fontWeight) === Number(s.fontWeight) && Math.abs((cur.letterSpacing ? px(cur.letterSpacing) : 0) - (s.letterSpacing ? px(s.letterSpacing) : 0)) < 0.01;
    if (same) continue;
    log.push(`${cur ? 'update' : 'create'} text style ${s.name} → ${s.fontSize}/${s.lineHeight} ${s.fontWeight}`);
    if (dry) continue;
    const family = famName(s.family || g.family);
    let fontName = { family, style: styleFor(s.fontWeight) };
    try { await figma.loadFontAsync(fontName); } catch (e) { fontName = { family, style: 'Regular' }; await figma.loadFontAsync(fontName); }
    let st = byTok[s.name];
    if (!st) { st = figma.createTextStyle(); st.name = tokenToStyleName(s.name); }
    st.fontName = fontName; st.fontSize = px(s.fontSize);
    st.lineHeight = /px$/.test(String(s.lineHeight)) ? { unit: 'PIXELS', value: px(s.lineHeight) } : { unit: 'PERCENT', value: Number(s.lineHeight) * 100 };
    st.letterSpacing = { unit: 'PIXELS', value: s.letterSpacing ? px(s.letterSpacing) : 0 };
    if (s.usage && st.description !== s.usage) st.description = s.usage;
  }
  // Styles that follow the size mode stay bound to their size variables
  for (const g of tokens.type?.groups || []) for (const s of g.styles) {
    if (!s.size || dry) continue;
    const st = (await figma.getLocalTextStylesAsync()).find(x => styleNameToToken(x.name) === s.name); if (!st) continue;
    for (const [field, tok] of Object.entries(s.size)) { const v = sizeVars[tok]; if (v && !(st.boundVariables && st.boundVariables[field] && st.boundVariables[field].id === v.id)) { st.setBoundVariable(field, v); log.push(`bind ${s.name} ${field} → ${tok}`); } }
  }
  return log;
}

if (typeof module !== 'undefined') module.exports = { readFigma, compare, mergeIntoTokens, applyToFigma, figmaNameToToken, tokenToFigmaColorName, styleNameToToken, tokenToStyleName, toHex, fromHex };
