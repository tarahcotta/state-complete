// Component State Coverage — pure logic. No Figma API here, so test-logic.mjs can run it in Node.
// code.ts reads the file into SetInfo objects; analyze() turns one into a report.

export const STATES = ['default', 'hover', 'pressed', 'focus', 'disabled', 'loading', 'empty', 'error', 'partial', 'success'] as const
export type State = typeof STATES[number]
/** A value can map to a state, or to 'other': a real variant that isn't one of the ten (Filled, Selected, Read-only). */
export type Target = State | 'other'

export const STATE_INFO: Record<State, { label: string; group: 'Interaction' | 'Data and outcome'; why: string }> = {
  default: { label: 'Default', group: 'Interaction', why: 'The resting look every other state is a change from.' },
  hover: { label: 'Hover', group: 'Interaction', why: 'Pointer only. Shows the target is live; touch never sees it, so it can’t be the only cue.' },
  pressed: { label: 'Pressed', group: 'Interaction', why: 'Confirms the hit while the pointer or key is down. Must differ from Hover.' },
  focus: { label: 'Focus', group: 'Interaction', why: 'The only way keyboard users know where they are (WCAG 2.4.7). Engineers can’t guess the ring.' },
  disabled: { label: 'Disabled', group: 'Interaction', why: 'Not available right now. Pair it with text that says why.' },
  loading: { label: 'Loading', group: 'Data and outcome', why: 'Work is in progress. Without it, people click twice or think it’s broken.' },
  empty: { label: 'Empty', group: 'Data and outcome', why: 'Nothing here yet. Teach what goes here and offer the first action.' },
  error: { label: 'Error', group: 'Data and outcome', why: 'Something failed. Say what happened and how to fix it.' },
  partial: { label: 'Partial', group: 'Data and outcome', why: 'Some but not all: mixed selection, some rows failed, truncated content.' },
  success: { label: 'Success', group: 'Data and outcome', why: 'It worked. Confirm it, so people don’t repeat the action.' },
}

// ---------- mapping ----------
export type Mapping = {
  /** Normalized value or boolean-property name → state. Team entries override the built-in synonyms. */
  values: Record<string, Target>
  /** Normalized property names that are never states (Size=Default must not count as the default state). */
  ignoreProps: string[]
}

export const DEFAULT_SYNONYMS: Record<State, string[]> = {
  default: ['default', 'rest', 'resting', 'idle', 'enabled', 'normal', 'base', 'static'],
  hover: ['hover', 'hovered', 'hovering', 'mouseover', 'mouse over'],
  pressed: ['pressed', 'active', 'down', 'clicked', 'tapped', 'pressing'],
  focus: ['focus', 'focused', 'focus visible', 'focusvisible', 'keyboard focus', 'focus ring'],
  disabled: ['disabled', 'unavailable'],
  loading: ['loading', 'busy', 'pending', 'skeleton', 'in progress', 'submitting', 'saving', 'spinner'],
  empty: ['empty', 'no data', 'no results', 'blank', 'zero', 'empty state', 'nodata'],
  error: ['error', 'invalid', 'failed', 'failure', 'error state'],
  partial: ['partial', 'indeterminate', 'mixed', 'incomplete', 'partially loaded', 'truncated'],
  success: ['success', 'succeeded', 'valid', 'complete', 'completed', 'done', 'saved', 'confirmed'],
}
/** Variants that are real but aren't one of the ten: values and modes, not states. Shown as Other, never flagged. */
export const DEFAULT_OTHER = ['checked', 'unchecked', 'selected', 'unselected', 'on', 'off', 'open', 'closed', 'expanded', 'collapsed',
  'filled', 'read only', 'readonly', 'sorted', 'current', 'visited', 'dragging', 'placeholder']
export const DEFAULT_IGNORE_PROPS = ['size', 'theme', 'mode', 'density', 'platform', 'breakpoint']

export const norm = (s: string) => s.toLowerCase().replace(/^is\s+|^has\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim()

export function emptyMapping(): Mapping { return { values: {}, ignoreProps: DEFAULT_IGNORE_PROPS.slice() } }

/** Built-in synonyms with the team's entries on top. */
export function lookup(mapping: Mapping): Map<string, Target> {
  const m = new Map<string, Target>()
  for (const s of STATES) for (const v of DEFAULT_SYNONYMS[s]) m.set(norm(v), s)
  for (const v of DEFAULT_OTHER) m.set(norm(v), 'other')
  for (const k in mapping.values) m.set(norm(k), mapping.values[k])
  return m
}

const BOOL_TRUE = ['true', 'yes', 'on']
const BOOL_FALSE = ['false', 'no', 'off']
const isBoolProp = (values: string[]) => values.length > 0 && values.every(v => BOOL_TRUE.includes(norm(v)) || BOOL_FALSE.includes(norm(v)))

// ---------- input ----------
export type VariantInfo = {
  id: string
  name: string
  props: Record<string, string>
  description: string
  /** Hash of how the variant looks (fills, strokes, effects, text, child sizes). Equal hashes look identical. */
  look: string
}
export type SetInfo = {
  id: string
  name: string
  /** Variant properties in their panel order, with their options. */
  props: { name: string; values: string[] }[]
  variants: VariantInfo[]
  remote: boolean
}
export type NARecord = { reason: string; by: string; at: string }
/** Key is a state ("hover") or a state in one combination ("hover@Type=Danger"). */
export type NAStore = Record<string, NARecord>

// ---------- output ----------
export type StateStatus = 'present' | 'partial' | 'missing' | 'na'
export type StateResult = {
  state: State
  status: StateStatus
  via: string[] // "State=Hover", or "Disabled=true"
  holes: string[] // combinations that lack it, e.g. "Type=Danger"
  holesNA: { combo: string; reason: string }[]
  na?: NARecord
}
export type SetReport = {
  id: string
  name: string
  remote: boolean
  variantCount: number
  states: StateResult[]
  /** Values on state-like properties that aren't mapped yet. Map them or mark them Other. */
  unmapped: { prop: string; value: string }[]
  /** Values mapped to Other (shown, not counted). */
  others: string[]
  noReason: { id: string; name: string; why: 'empty' | 'restates' }[]
  lookalikes: { state: State; combo: string; id: string }[]
  covered: number
  applicable: number
  open: number // missing + partial states not marked N/A, plus unmapped values
}

type Hit = { prop: string; value: string; state: Target }

/** Which state each variant is in, by property. */
function classify(set: SetInfo, mapping: Mapping) {
  const map = lookup(mapping)
  const ignore = new Set(mapping.ignoreProps.map(norm))
  const hitsByProp = new Map<string, Hit[]>() // prop → value hits
  const stateProps = new Set<string>()
  for (const p of set.props) {
    if (ignore.has(norm(p.name))) continue
    if (isBoolProp(p.values)) {
      const t = map.get(norm(p.name))
      if (t) { stateProps.add(p.name); hitsByProp.set(p.name, p.values.filter(v => BOOL_TRUE.includes(norm(v))).map(v => ({ prop: p.name, value: v, state: t }))) }
      continue
    }
    const hits = p.values.flatMap(v => { const t = map.get(norm(v)); return t ? [{ prop: p.name, value: v, state: t }] : [] })
    // A property is state-like if its name says so, or if any of its values is a known state (other than default alone).
    const nameSaysState = /\b(state|status|interaction)\b/.test(norm(p.name))
    if (nameSaysState || hits.some(h => h.state !== 'default')) { stateProps.add(p.name); hitsByProp.set(p.name, hits) }
  }
  return { hitsByProp, stateProps }
}

const comboOf = (v: VariantInfo, except: string, props: { name: string }[]) =>
  props.filter(p => p.name !== except).map(p => `${p.name}=${v.props[p.name]}`).join(', ')

/** Words a description must have beyond the set name and its own property values to count as a reason. */
export function hasReason(description: string, setName: string, values: string[]): 'ok' | 'empty' | 'restates' {
  const d = norm(description)
  if (!d) return 'empty'
  const strip = new Set([...norm(setName).split(' '), ...values.flatMap(v => norm(v).split(' ')), 'state', 'variant', 'component', 'the', 'a', 'an'])
  const rest = d.split(' ').filter(w => w && !strip.has(w))
  return rest.length >= 3 ? 'ok' : 'restates'
}

export function analyze(set: SetInfo, mapping: Mapping, na: NAStore): SetReport {
  const { hitsByProp, stateProps } = classify(set, mapping)
  const valueState = (prop: string, value: string): Target | undefined => {
    const h = (hitsByProp.get(prop) || []).find(x => x.value === value)
    return h && h.state
  }
  // Each variant's non-default states.
  const statesOf = (v: VariantInfo): { state: Target; prop: string }[] =>
    [...stateProps].flatMap(p => { const s = valueState(p, v.props[p]); return s ? [{ state: s, prop: p }] : [] })

  const states: StateResult[] = STATES.map(state => {
    const via = new Set<string>()
    const holes = new Set<string>()
    if (state === 'default') {
      // Default = a variant in no other state. Unmapped values don't count as resting: we don't know what they are yet.
      const resting = set.variants.filter(v => [...stateProps].every(p => {
        const prop = set.props.find(x => x.name === p)
        const t = valueState(p, v.props[p])
        if (prop && isBoolProp(prop.values)) return !t // false = resting
        return t === 'default' || t === 'other'
      }) || !stateProps.size)
      for (const v of resting) for (const x of statesOf(v)) if (x.state === 'default') via.add(`${x.prop}=${v.props[x.prop]}`)
      if (resting.length && !via.size) via.add(stateProps.size ? 'variants with no state value' : 'every variant (no state property found)')
    } else {
      // Holes: combinations of the other properties that exist somewhere but never with this value.
      // If several values reach the state (State=Disabled and Disabled=true), keep the route with the fewest holes.
      let best: Set<string> | null = null
      for (const p of stateProps) {
        for (const h of (hitsByProp.get(p) || []).filter(x => x.state === state)) {
          via.add(`${p}=${h.value}`)
          const all = new Set(set.variants.map(v => comboOf(v, p, set.props)))
          const withIt = new Set(set.variants.filter(v => v.props[p] === h.value).map(v => comboOf(v, p, set.props)))
          const missing = new Set([...all].filter(c => c && !withIt.has(c)))
          if (!best || missing.size < best.size) best = missing
        }
      }
      if (best) best.forEach(c => holes.add(c))
    }
    const naRec = na[state]
    const holesNA = [...holes].filter(c => na[`${state}@${c}`]).map(c => ({ combo: c, reason: na[`${state}@${c}`].reason }))
    const openHoles = [...holes].filter(c => !na[`${state}@${c}`])
    let status: StateStatus
    if (via.size) status = openHoles.length ? 'partial' : 'present'
    else status = naRec ? 'na' : 'missing'
    return { state, status, via: [...via].slice(0, 6), holes: openHoles, holesNA, na: status === 'na' ? naRec : undefined }
  })

  const unmapped: { prop: string; value: string }[] = []
  const others: string[] = []
  for (const p of stateProps) {
    const prop = set.props.find(x => x.name === p)
    if (!prop || isBoolProp(prop.values)) continue
    for (const v of prop.values) {
      const t = valueState(p, v)
      if (!t) unmapped.push({ prop: p, value: v })
      else if (t === 'other') others.push(`${p}=${v}`)
    }
  }

  const allValues = set.props.flatMap(p => p.values)
  const noReason = set.variants.flatMap(v => {
    const r = hasReason(v.description, set.name, allValues)
    return r === 'ok' ? [] : [{ id: v.id, name: v.name, why: r }]
  })

  // Lookalikes: an interaction state that renders identically to the resting variant in the same combination.
  const lookalikes: SetReport['lookalikes'] = []
  for (const p of stateProps) {
    const restValue = (hitsByProp.get(p) || []).find(h => h.state === 'default')
    for (const v of set.variants) {
      const s = valueState(p, v.props[p])
      if (!s || s === 'default' || s === 'other' || !['hover', 'pressed', 'focus', 'disabled'].includes(s)) continue
      const rest = set.variants.find(r => r !== v && comboOf(r, p, set.props) === comboOf(v, p, set.props) &&
        (restValue ? r.props[p] === restValue.value : !valueState(p, r.props[p])))
      if (rest && rest.look && rest.look === v.look) lookalikes.push({ state: s, combo: comboOf(v, p, set.props) || set.name, id: v.id })
    }
  }

  const applicable = states.filter(s => s.status !== 'na').length
  const covered = states.filter(s => s.status === 'present').length
  const open = states.filter(s => s.status === 'missing' || s.status === 'partial').length + unmapped.length
  return { id: set.id, name: set.name, remote: set.remote, variantCount: set.variants.length, states, unmapped, others, noReason, lookalikes, covered, applicable, open }
}

// ---------- export ----------
const MARK: Record<StateStatus, string> = { present: '✓ Present', partial: '◐ Gaps', missing: '✕ Missing', na: '– Not applicable' }

export function markdown(reports: SetReport[], fileName: string, date: string): string {
  const lines = [`# State coverage: ${fileName}`, '', `Checked ${date}. ${reports.length} component set${reports.length === 1 ? '' : 's'}.`, '']
  lines.push('| Component | Covered | Open | No reason |', '|---|---|---|---|')
  for (const r of reports) lines.push(`| ${r.name} | ${r.covered} of ${r.applicable} | ${r.open} | ${r.noReason.length} of ${r.variantCount} |`)
  for (const r of reports) {
    lines.push('', `## ${r.name}`, '')
    for (const s of r.states) {
      let line = `- ${MARK[s.status]}: **${STATE_INFO[s.state].label}**`
      if (s.status === 'present' || s.status === 'partial') line += ` (${s.via.join(', ')})`
      if (s.status === 'partial') line += `. Missing for ${s.holes.join('; ')}`
      if (s.status === 'na' && s.na) line += `. ${s.na.reason}`
      lines.push(line)
      for (const h of s.holesNA) lines.push(`  - Not applicable for ${h.combo}: ${h.reason}`)
    }
    if (r.unmapped.length) lines.push(`- Not mapped yet: ${r.unmapped.map(u => `${u.prop}=${u.value}`).join(', ')}`)
    if (r.others.length) lines.push(`- Other variants (not one of the ten): ${r.others.join(', ')}`)
    if (r.lookalikes.length) lines.push(`- Looks identical to its resting variant: ${r.lookalikes.map(l => `${STATE_INFO[l.state].label} (${l.combo})`).join(', ')}`)
    if (r.noReason.length) lines.push(`- No reason written: ${r.noReason.length} of ${r.variantCount} variants`)
  }
  return lines.join('\n')
}

/** Mapping file a team can share between files. */
export function mappingToJSON(m: Mapping): string {
  return JSON.stringify({ format: 'state-coverage-mapping', version: 1, values: m.values, ignoreProps: m.ignoreProps }, null, 2)
}
export function mappingFromJSON(text: string): Mapping {
  const j = JSON.parse(text)
  if (!j || j.format !== 'state-coverage-mapping') throw new Error('This isn’t a State Coverage mapping file.')
  const values: Record<string, Target> = {}
  for (const k in j.values || {}) {
    const t = j.values[k]
    if ((STATES as readonly string[]).includes(t) || t === 'other') values[norm(k)] = t
  }
  const ignoreProps = Array.isArray(j.ignoreProps) ? j.ignoreProps.filter((x: unknown) => typeof x === 'string').map(norm) : DEFAULT_IGNORE_PROPS.slice()
  return { values, ignoreProps }
}
