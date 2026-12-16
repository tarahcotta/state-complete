// Component State Coverage — main thread. Reads the selected component sets, runs logic.ts on them and sends
// the panel (ui.html) a report. Writes only two things to the file, both as shared plugin data:
//   - the team's mapping, on the document (so everyone working in the file uses the same one)
//   - "not applicable" decisions with their reasons, on each component set (so they travel with it)
import {
  Mapping, NAStore, SetInfo, SetReport, Target, VariantInfo, analyze, emptyMapping, markdown, mappingFromJSON,
  mappingToJSON, norm, DEFAULT_IGNORE_PROPS, DEFAULT_OTHER, DEFAULT_SYNONYMS, STATES, STATE_INFO,
} from './logic'

const NS = 'state_coverage'
const MAPPING_KEY = 'mapping'
const NA_KEY = 'na'
const MAX_SETS = 150

figma.showUI(__html__, { width: 400, height: 660, themeColors: true, title: 'Component State Coverage' })

function report(where: string, e: unknown) {
  const msg = e instanceof Error ? `${e.name}: ${e.message}` : String(e)
  console.error('[Component State Coverage] ' + where, e)
  figma.ui.postMessage({ type: 'error', where, msg })
}

function whoAmI(): string {
  try { return (figma.currentUser && figma.currentUser.name) || 'Someone' } catch { return 'Someone' }
}

// ---------- storage ----------
function readMapping(): Mapping {
  const raw = figma.root.getSharedPluginData(NS, MAPPING_KEY)
  if (!raw) return emptyMapping()
  try { return mappingFromJSON(raw) } catch { return emptyMapping() }
}
const writeMapping = (m: Mapping) => figma.root.setSharedPluginData(NS, MAPPING_KEY, mappingToJSON(m))

function readNA(node: BaseNode): NAStore {
  const raw = node.getSharedPluginData(NS, NA_KEY)
  if (!raw) return {}
  try { return JSON.parse(raw) as NAStore } catch { return {} }
}
const writeNA = (node: BaseNode, s: NAStore) => node.setSharedPluginData(NS, NA_KEY, Object.keys(s).length ? JSON.stringify(s) : '')

// ---------- reading component sets ----------
type Target3 = ComponentSetNode | ComponentNode

/** Everything in the selection that we can check: sets, lone components, and the sets behind instances. */
async function targetsFrom(nodes: readonly SceneNode[]): Promise<Target3[]> {
  const out = new Map<string, Target3>()
  const add = (n: Target3) => { if (out.size < MAX_SETS) out.set(n.id, n) }
  const fromComponent = (c: ComponentNode) => add(c.parent && c.parent.type === 'COMPONENT_SET' ? c.parent : c)
  for (const n of nodes) {
    if (n.type === 'COMPONENT_SET') add(n)
    else if (n.type === 'COMPONENT') fromComponent(n)
    else if (n.type === 'INSTANCE') { const main = await n.getMainComponentAsync(); if (main) fromComponent(main) }
    else if ('findAllWithCriteria' in n) {
      const inside = n.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
      for (const c of inside) c.type === 'COMPONENT_SET' ? add(c) : (!c.parent || c.parent.type !== 'COMPONENT_SET') && add(c)
    }
  }
  return [...out.values()]
}

// A cheap fingerprint of how a variant looks. Names and the variant's own position are left out.
function look(node: SceneNode): string {
  const parts: string[] = []
  const walk = (n: SceneNode, depth: number) => {
    if (!n.visible) { parts.push('h'); return }
    const p: unknown[] = [n.type, depth ? [Math.round(n.x), Math.round(n.y)] : 0, Math.round(n.width), Math.round(n.height)]
    if ('opacity' in n) p.push(n.opacity)
    if ('fills' in n) p.push(n.fills === figma.mixed ? 'mixed' : n.fills)
    if ('strokes' in n) p.push(n.strokes, 'strokeWeight' in n && n.strokeWeight !== figma.mixed ? n.strokeWeight : 'm')
    if ('effects' in n) p.push(n.effects)
    if (n.type === 'TEXT') p.push(n.characters)
    parts.push(JSON.stringify(p))
    if ('children' in n) for (const c of n.children) walk(c, depth + 1)
  }
  walk(node, 0)
  let h = 5381
  const s = parts.join('|')
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36) + ':' + s.length
}

function readSet(t: Target3): SetInfo {
  const remote = t.remote
  if (t.type === 'COMPONENT') {
    return { id: t.id, name: t.name, props: [], remote, variants: [{ id: t.id, name: t.name, props: {}, description: t.description, look: look(t) }] }
  }
  const defs = t.componentPropertyDefinitions
  const props = Object.keys(defs).filter(k => defs[k].type === 'VARIANT').map(k => ({ name: k, values: defs[k].variantOptions || [] }))
  const variants: VariantInfo[] = t.children.filter((c): c is ComponentNode => c.type === 'COMPONENT').map(c => ({
    id: c.id, name: c.name, props: { ...(c.variantProperties || {}) }, description: c.description, look: look(c),
  }))
  return { id: t.id, name: t.name, props, variants, remote }
}

// ---------- view ----------
type Scope = 'selection' | 'page'
let scope: Scope = 'selection'
let lastReports: SetReport[] = []

async function build() {
  const nodes = scope === 'page' ? figma.currentPage.children : figma.currentPage.selection
  const targets = await targetsFrom(nodes)
  const mapping = readMapping()
  const reports = targets.map(t => analyze(readSet(t), mapping, readNA(t)))
    .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name))
  lastReports = reports
  return {
    scope,
    selectionCount: figma.currentPage.selection.length,
    pageName: figma.currentPage.name,
    capped: targets.length >= MAX_SETS,
    reports,
    stateInfo: STATE_INFO,
    states: STATES,
    mapping: { values: mapping.values, ignoreProps: mapping.ignoreProps },
    defaults: { synonyms: DEFAULT_SYNONYMS, other: DEFAULT_OTHER, ignoreProps: DEFAULT_IGNORE_PROPS },
    markdown: markdown(reports, figma.root.name, new Date().toISOString().slice(0, 10)),
    mappingJSON: mappingToJSON(mapping),
  }
}

let pending: ReturnType<typeof setTimeout> | null = null
function refresh(delay = 0) {
  if (pending) clearTimeout(pending)
  pending = setTimeout(async () => {
    pending = null
    try { figma.ui.postMessage({ type: 'view', view: await build() }) } catch (e) { report('Checking', e) }
  }, delay)
}

// ---------- actions ----------
type Msg =
  | { type: 'refresh' }
  | { type: 'scope'; scope: Scope }
  | { type: 'na'; setId: string; key: string; reason: string }
  | { type: 'naAll'; setId: string; keys: string[]; reason: string }
  | { type: 'naClear'; setId: string; key: string }
  | { type: 'mapValue'; value: string; target: Target | '' }
  | { type: 'mapping'; values: Record<string, Target>; ignoreProps: string[] }
  | { type: 'importMapping'; text: string }
  | { type: 'resetMapping' }
  | { type: 'goto'; id: string }
  | { type: 'notify'; text: string }

async function editableSet(id: string): Promise<BaseNode | null> {
  const node = await figma.getNodeByIdAsync(id)
  if (!node || (node.type !== 'COMPONENT_SET' && node.type !== 'COMPONENT')) { figma.notify('That component no longer exists.'); return null }
  if (node.remote) { figma.notify('This component comes from a library. Open the library file to mark states there.'); return null }
  return node
}

async function handle(m: Msg) {
  switch (m.type) {
    case 'refresh': break
    case 'scope': scope = m.scope; break
    case 'na': case 'naAll': {
      const node = await editableSet(m.setId)
      if (!node) break
      const reason = m.reason.trim()
      if (!reason) { figma.notify('Write the reason first. It’s what tells the next person this gap is on purpose.'); break }
      const store = readNA(node)
      const rec = { reason, by: whoAmI(), at: new Date().toISOString() }
      for (const k of m.type === 'na' ? [m.key] : m.keys) store[k] = rec
      writeNA(node, store)
      break
    }
    case 'naClear': {
      const node = await editableSet(m.setId)
      if (!node) break
      const store = readNA(node)
      delete store[m.key]
      writeNA(node, store)
      break
    }
    case 'mapValue': {
      const mapping = readMapping()
      const k = norm(m.value)
      if (m.target) mapping.values[k] = m.target
      else delete mapping.values[k]
      writeMapping(mapping)
      break
    }
    case 'mapping': writeMapping({ values: m.values, ignoreProps: m.ignoreProps.map(norm).filter(Boolean) }); figma.notify('Mapping saved to this file'); break
    case 'importMapping': {
      try { writeMapping(mappingFromJSON(m.text)); figma.notify('Mapping imported') }
      catch (e) { figma.notify(e instanceof Error ? e.message : 'That mapping couldn’t be read.', { error: true }) }
      break
    }
    case 'resetMapping': writeMapping(emptyMapping()); figma.notify('Mapping reset to the built-in names'); break
    case 'goto': {
      const node = await figma.getNodeByIdAsync(m.id)
      if (!node || !('visible' in node)) { figma.notify('That layer no longer exists.'); break }
      let page: BaseNode | null = node
      while (page && page.type !== 'PAGE') page = page.parent
      if (page && page.type === 'PAGE' && page.id !== figma.currentPage.id) await figma.setCurrentPageAsync(page)
      // Selecting would re-scope the check to one variant, so in selection mode we only zoom.
      if (scope === 'page') figma.currentPage.selection = [node as SceneNode]
      figma.viewport.scrollAndZoomIntoView([node as SceneNode])
      return
    }
    case 'notify': figma.notify(m.text); return
  }
  refresh()
}

figma.ui.onmessage = async (m: Msg) => {
  try { await handle(m) } catch (e) { report('Handling ' + m.type, e) }
}
figma.on('selectionchange', () => { if (scope === 'selection') refresh(150) })
figma.on('currentpagechange', () => refresh())
refresh()
