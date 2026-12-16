// Generated from src by build.mjs. Edit src, not this file.
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };

  // src/logic.ts
  var STATES = ["default", "hover", "pressed", "focus", "disabled", "loading", "empty", "error", "partial", "success"];
  var STATE_INFO = {
    default: { label: "Default", group: "Interaction", why: "The resting look every other state is a change from." },
    hover: { label: "Hover", group: "Interaction", why: "Pointer only. Shows the target is live; touch never sees it, so it can\u2019t be the only cue." },
    pressed: { label: "Pressed", group: "Interaction", why: "Confirms the hit while the pointer or key is down. Must differ from Hover." },
    focus: { label: "Focus", group: "Interaction", why: "The only way keyboard users know where they are (WCAG 2.4.7). Engineers can\u2019t guess the ring." },
    disabled: { label: "Disabled", group: "Interaction", why: "Not available right now. Pair it with text that says why." },
    loading: { label: "Loading", group: "Data and outcome", why: "Work is in progress. Without it, people click twice or think it\u2019s broken." },
    empty: { label: "Empty", group: "Data and outcome", why: "Nothing here yet. Teach what goes here and offer the first action." },
    error: { label: "Error", group: "Data and outcome", why: "Something failed. Say what happened and how to fix it." },
    partial: { label: "Partial", group: "Data and outcome", why: "Some but not all: mixed selection, some rows failed, truncated content." },
    success: { label: "Success", group: "Data and outcome", why: "It worked. Confirm it, so people don\u2019t repeat the action." }
  };
  var DEFAULT_SYNONYMS = {
    default: ["default", "rest", "resting", "idle", "enabled", "normal", "base", "static"],
    hover: ["hover", "hovered", "hovering", "mouseover", "mouse over"],
    pressed: ["pressed", "active", "down", "clicked", "tapped", "pressing"],
    focus: ["focus", "focused", "focus visible", "focusvisible", "keyboard focus", "focus ring"],
    disabled: ["disabled", "unavailable"],
    loading: ["loading", "busy", "pending", "skeleton", "in progress", "submitting", "saving", "spinner"],
    empty: ["empty", "no data", "no results", "blank", "zero", "empty state", "nodata"],
    error: ["error", "invalid", "failed", "failure", "error state"],
    partial: ["partial", "indeterminate", "mixed", "incomplete", "partially loaded", "truncated"],
    success: ["success", "succeeded", "valid", "complete", "completed", "done", "saved", "confirmed"]
  };
  var DEFAULT_OTHER = [
    "checked",
    "unchecked",
    "selected",
    "unselected",
    "on",
    "off",
    "open",
    "closed",
    "expanded",
    "collapsed",
    "filled",
    "read only",
    "readonly",
    "sorted",
    "current",
    "visited",
    "dragging",
    "placeholder"
  ];
  var DEFAULT_IGNORE_PROPS = ["size", "theme", "mode", "density", "platform", "breakpoint"];
  var norm = (s) => s.toLowerCase().replace(/^is\s+|^has\s+/, "").replace(/[^a-z0-9]+/g, " ").trim();
  function emptyMapping() {
    return { values: {}, ignoreProps: DEFAULT_IGNORE_PROPS.slice() };
  }
  function lookup(mapping) {
    const m = /* @__PURE__ */ new Map();
    for (const s of STATES) for (const v of DEFAULT_SYNONYMS[s]) m.set(norm(v), s);
    for (const v of DEFAULT_OTHER) m.set(norm(v), "other");
    for (const k in mapping.values) m.set(norm(k), mapping.values[k]);
    return m;
  }
  var BOOL_TRUE = ["true", "yes", "on"];
  var BOOL_FALSE = ["false", "no", "off"];
  var isBoolProp = (values) => values.length > 0 && values.every((v) => BOOL_TRUE.includes(norm(v)) || BOOL_FALSE.includes(norm(v)));
  function classify(set, mapping) {
    const map = lookup(mapping);
    const ignore = new Set(mapping.ignoreProps.map(norm));
    const hitsByProp = /* @__PURE__ */ new Map();
    const stateProps = /* @__PURE__ */ new Set();
    for (const p of set.props) {
      if (ignore.has(norm(p.name))) continue;
      if (isBoolProp(p.values)) {
        const t = map.get(norm(p.name));
        if (t) {
          stateProps.add(p.name);
          hitsByProp.set(p.name, p.values.filter((v) => BOOL_TRUE.includes(norm(v))).map((v) => ({ prop: p.name, value: v, state: t })));
        }
        continue;
      }
      const hits = p.values.flatMap((v) => {
        const t = map.get(norm(v));
        return t ? [{ prop: p.name, value: v, state: t }] : [];
      });
      const nameSaysState = /\b(state|status|interaction)\b/.test(norm(p.name));
      if (nameSaysState || hits.some((h) => h.state !== "default")) {
        stateProps.add(p.name);
        hitsByProp.set(p.name, hits);
      }
    }
    return { hitsByProp, stateProps };
  }
  var comboOf = (v, except, props) => props.filter((p) => p.name !== except).map((p) => `${p.name}=${v.props[p.name]}`).join(", ");
  function hasReason(description, setName, values) {
    const d = norm(description);
    if (!d) return "empty";
    const strip = /* @__PURE__ */ new Set([...norm(setName).split(" "), ...values.flatMap((v) => norm(v).split(" ")), "state", "variant", "component", "the", "a", "an"]);
    const rest = d.split(" ").filter((w) => w && !strip.has(w));
    return rest.length >= 3 ? "ok" : "restates";
  }
  function analyze(set, mapping, na) {
    const { hitsByProp, stateProps } = classify(set, mapping);
    const valueState = (prop, value) => {
      const h = (hitsByProp.get(prop) || []).find((x) => x.value === value);
      return h && h.state;
    };
    const statesOf = (v) => [...stateProps].flatMap((p) => {
      const s = valueState(p, v.props[p]);
      return s ? [{ state: s, prop: p }] : [];
    });
    const states = STATES.map((state) => {
      const via = /* @__PURE__ */ new Set();
      const holes = /* @__PURE__ */ new Set();
      if (state === "default") {
        const resting = set.variants.filter((v) => [...stateProps].every((p) => {
          const prop = set.props.find((x) => x.name === p);
          const t = valueState(p, v.props[p]);
          if (prop && isBoolProp(prop.values)) return !t;
          return t === "default" || t === "other";
        }) || !stateProps.size);
        for (const v of resting) for (const x of statesOf(v)) if (x.state === "default") via.add(`${x.prop}=${v.props[x.prop]}`);
        if (resting.length && !via.size) via.add(stateProps.size ? "variants with no state value" : "every variant (no state property found)");
      } else {
        let best = null;
        for (const p of stateProps) {
          for (const h of (hitsByProp.get(p) || []).filter((x) => x.state === state)) {
            via.add(`${p}=${h.value}`);
            const all = new Set(set.variants.map((v) => comboOf(v, p, set.props)));
            const withIt = new Set(set.variants.filter((v) => v.props[p] === h.value).map((v) => comboOf(v, p, set.props)));
            const missing = new Set([...all].filter((c) => c && !withIt.has(c)));
            if (!best || missing.size < best.size) best = missing;
          }
        }
        if (best) best.forEach((c) => holes.add(c));
      }
      const naRec = na[state];
      const holesNA = [...holes].filter((c) => na[`${state}@${c}`]).map((c) => ({ combo: c, reason: na[`${state}@${c}`].reason }));
      const openHoles = [...holes].filter((c) => !na[`${state}@${c}`]);
      let status;
      if (via.size) status = openHoles.length ? "partial" : "present";
      else status = naRec ? "na" : "missing";
      return { state, status, via: [...via].slice(0, 6), holes: openHoles, holesNA, na: status === "na" ? naRec : void 0 };
    });
    const unmapped = [];
    const others = [];
    for (const p of stateProps) {
      const prop = set.props.find((x) => x.name === p);
      if (!prop || isBoolProp(prop.values)) continue;
      for (const v of prop.values) {
        const t = valueState(p, v);
        if (!t) unmapped.push({ prop: p, value: v });
        else if (t === "other") others.push(`${p}=${v}`);
      }
    }
    const allValues = set.props.flatMap((p) => p.values);
    const noReason = set.variants.flatMap((v) => {
      const r = hasReason(v.description, set.name, allValues);
      return r === "ok" ? [] : [{ id: v.id, name: v.name, why: r }];
    });
    const lookalikes = [];
    for (const p of stateProps) {
      const restValue = (hitsByProp.get(p) || []).find((h) => h.state === "default");
      for (const v of set.variants) {
        const s = valueState(p, v.props[p]);
        if (!s || s === "default" || s === "other" || !["hover", "pressed", "focus", "disabled"].includes(s)) continue;
        const rest = set.variants.find((r) => r !== v && comboOf(r, p, set.props) === comboOf(v, p, set.props) && (restValue ? r.props[p] === restValue.value : !valueState(p, r.props[p])));
        if (rest && rest.look && rest.look === v.look) lookalikes.push({ state: s, combo: comboOf(v, p, set.props) || set.name, id: v.id });
      }
    }
    const applicable = states.filter((s) => s.status !== "na").length;
    const covered = states.filter((s) => s.status === "present").length;
    const open = states.filter((s) => s.status === "missing" || s.status === "partial").length + unmapped.length;
    return { id: set.id, name: set.name, remote: set.remote, variantCount: set.variants.length, states, unmapped, others, noReason, lookalikes, covered, applicable, open };
  }
  var MARK = { present: "\u2713 Present", partial: "\u25D0 Gaps", missing: "\u2715 Missing", na: "\u2013 Not applicable" };
  function markdown(reports, fileName, date) {
    const lines = [`# State coverage: ${fileName}`, "", `Checked ${date}. ${reports.length} component set${reports.length === 1 ? "" : "s"}.`, ""];
    lines.push("| Component | Covered | Open | No reason |", "|---|---|---|---|");
    for (const r of reports) lines.push(`| ${r.name} | ${r.covered} of ${r.applicable} | ${r.open} | ${r.noReason.length} of ${r.variantCount} |`);
    for (const r of reports) {
      lines.push("", `## ${r.name}`, "");
      for (const s of r.states) {
        let line = `- ${MARK[s.status]}: **${STATE_INFO[s.state].label}**`;
        if (s.status === "present" || s.status === "partial") line += ` (${s.via.join(", ")})`;
        if (s.status === "partial") line += `. Missing for ${s.holes.join("; ")}`;
        if (s.status === "na" && s.na) line += `. ${s.na.reason}`;
        lines.push(line);
        for (const h of s.holesNA) lines.push(`  - Not applicable for ${h.combo}: ${h.reason}`);
      }
      if (r.unmapped.length) lines.push(`- Not mapped yet: ${r.unmapped.map((u) => `${u.prop}=${u.value}`).join(", ")}`);
      if (r.others.length) lines.push(`- Other variants (not one of the ten): ${r.others.join(", ")}`);
      if (r.lookalikes.length) lines.push(`- Looks identical to its resting variant: ${r.lookalikes.map((l) => `${STATE_INFO[l.state].label} (${l.combo})`).join(", ")}`);
      if (r.noReason.length) lines.push(`- No reason written: ${r.noReason.length} of ${r.variantCount} variants`);
    }
    return lines.join("\n");
  }
  function mappingToJSON(m) {
    return JSON.stringify({ format: "state-coverage-mapping", version: 1, values: m.values, ignoreProps: m.ignoreProps }, null, 2);
  }
  function mappingFromJSON(text) {
    const j = JSON.parse(text);
    if (!j || j.format !== "state-coverage-mapping") throw new Error("This isn\u2019t a State Coverage mapping file.");
    const values = {};
    for (const k in j.values || {}) {
      const t = j.values[k];
      if (STATES.includes(t) || t === "other") values[norm(k)] = t;
    }
    const ignoreProps = Array.isArray(j.ignoreProps) ? j.ignoreProps.filter((x) => typeof x === "string").map(norm) : DEFAULT_IGNORE_PROPS.slice();
    return { values, ignoreProps };
  }

  // src/code.ts
  var NS = "state_coverage";
  var MAPPING_KEY = "mapping";
  var NA_KEY = "na";
  var MAX_SETS = 150;
  figma.showUI(__html__, { width: 400, height: 660, themeColors: true, title: "Component State Coverage" });
  function report(where, e) {
    const msg = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
    console.error("[Component State Coverage] " + where, e);
    figma.ui.postMessage({ type: "error", where, msg });
  }
  function whoAmI() {
    try {
      return figma.currentUser && figma.currentUser.name || "Someone";
    } catch (e) {
      return "Someone";
    }
  }
  function readMapping() {
    const raw = figma.root.getSharedPluginData(NS, MAPPING_KEY);
    if (!raw) return emptyMapping();
    try {
      return mappingFromJSON(raw);
    } catch (e) {
      return emptyMapping();
    }
  }
  var writeMapping = (m) => figma.root.setSharedPluginData(NS, MAPPING_KEY, mappingToJSON(m));
  function readNA(node) {
    const raw = node.getSharedPluginData(NS, NA_KEY);
    if (!raw) return {};
    try {
      return JSON.parse(raw);
    } catch (e) {
      return {};
    }
  }
  var writeNA = (node, s) => node.setSharedPluginData(NS, NA_KEY, Object.keys(s).length ? JSON.stringify(s) : "");
  async function targetsFrom(nodes) {
    const out = /* @__PURE__ */ new Map();
    const add = (n) => {
      if (out.size < MAX_SETS) out.set(n.id, n);
    };
    const fromComponent = (c) => add(c.parent && c.parent.type === "COMPONENT_SET" ? c.parent : c);
    for (const n of nodes) {
      if (n.type === "COMPONENT_SET") add(n);
      else if (n.type === "COMPONENT") fromComponent(n);
      else if (n.type === "INSTANCE") {
        const main = await n.getMainComponentAsync();
        if (main) fromComponent(main);
      } else if ("findAllWithCriteria" in n) {
        const inside = n.findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] });
        for (const c of inside) c.type === "COMPONENT_SET" ? add(c) : (!c.parent || c.parent.type !== "COMPONENT_SET") && add(c);
      }
    }
    return [...out.values()];
  }
  function look(node) {
    const parts = [];
    const walk = (n, depth) => {
      if (!n.visible) {
        parts.push("h");
        return;
      }
      const p = [n.type, depth ? [Math.round(n.x), Math.round(n.y)] : 0, Math.round(n.width), Math.round(n.height)];
      if ("opacity" in n) p.push(n.opacity);
      if ("fills" in n) p.push(n.fills === figma.mixed ? "mixed" : n.fills);
      if ("strokes" in n) p.push(n.strokes, "strokeWeight" in n && n.strokeWeight !== figma.mixed ? n.strokeWeight : "m");
      if ("effects" in n) p.push(n.effects);
      if (n.type === "TEXT") p.push(n.characters);
      parts.push(JSON.stringify(p));
      if ("children" in n) for (const c of n.children) walk(c, depth + 1);
    };
    walk(node, 0);
    let h = 5381;
    const s = parts.join("|");
    for (let i = 0; i < s.length; i++) h = (h << 5) + h + s.charCodeAt(i) | 0;
    return (h >>> 0).toString(36) + ":" + s.length;
  }
  function readSet(t) {
    const remote = t.remote;
    if (t.type === "COMPONENT") {
      return { id: t.id, name: t.name, props: [], remote, variants: [{ id: t.id, name: t.name, props: {}, description: t.description, look: look(t) }] };
    }
    const defs = t.componentPropertyDefinitions;
    const props = Object.keys(defs).filter((k) => defs[k].type === "VARIANT").map((k) => ({ name: k, values: defs[k].variantOptions || [] }));
    const variants = t.children.filter((c) => c.type === "COMPONENT").map((c) => ({
      id: c.id,
      name: c.name,
      props: __spreadValues({}, c.variantProperties || {}),
      description: c.description,
      look: look(c)
    }));
    return { id: t.id, name: t.name, props, variants, remote };
  }
  var scope = "selection";
  var lastReports = [];
  async function build() {
    const nodes = scope === "page" ? figma.currentPage.children : figma.currentPage.selection;
    const targets = await targetsFrom(nodes);
    const mapping = readMapping();
    const reports = targets.map((t) => analyze(readSet(t), mapping, readNA(t))).sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));
    lastReports = reports;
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
      markdown: markdown(reports, figma.root.name, (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)),
      mappingJSON: mappingToJSON(mapping)
    };
  }
  var pending = null;
  function refresh(delay = 0) {
    if (pending) clearTimeout(pending);
    pending = setTimeout(async () => {
      pending = null;
      try {
        figma.ui.postMessage({ type: "view", view: await build() });
      } catch (e) {
        report("Checking", e);
      }
    }, delay);
  }
  async function editableSet(id) {
    const node = await figma.getNodeByIdAsync(id);
    if (!node || node.type !== "COMPONENT_SET" && node.type !== "COMPONENT") {
      figma.notify("That component no longer exists.");
      return null;
    }
    if (node.remote) {
      figma.notify("This component comes from a library. Open the library file to mark states there.");
      return null;
    }
    return node;
  }
  async function handle(m) {
    switch (m.type) {
      case "refresh":
        break;
      case "scope":
        scope = m.scope;
        break;
      case "na":
      case "naAll": {
        const node = await editableSet(m.setId);
        if (!node) break;
        const reason = m.reason.trim();
        if (!reason) {
          figma.notify("Write the reason first. It\u2019s what tells the next person this gap is on purpose.");
          break;
        }
        const store = readNA(node);
        const rec = { reason, by: whoAmI(), at: (/* @__PURE__ */ new Date()).toISOString() };
        for (const k of m.type === "na" ? [m.key] : m.keys) store[k] = rec;
        writeNA(node, store);
        break;
      }
      case "naClear": {
        const node = await editableSet(m.setId);
        if (!node) break;
        const store = readNA(node);
        delete store[m.key];
        writeNA(node, store);
        break;
      }
      case "mapValue": {
        const mapping = readMapping();
        const k = norm(m.value);
        if (m.target) mapping.values[k] = m.target;
        else delete mapping.values[k];
        writeMapping(mapping);
        break;
      }
      case "mapping":
        writeMapping({ values: m.values, ignoreProps: m.ignoreProps.map(norm).filter(Boolean) });
        figma.notify("Mapping saved to this file");
        break;
      case "importMapping": {
        try {
          writeMapping(mappingFromJSON(m.text));
          figma.notify("Mapping imported");
        } catch (e) {
          figma.notify(e instanceof Error ? e.message : "That mapping couldn\u2019t be read.", { error: true });
        }
        break;
      }
      case "resetMapping":
        writeMapping(emptyMapping());
        figma.notify("Mapping reset to the built-in names");
        break;
      case "goto": {
        const node = await figma.getNodeByIdAsync(m.id);
        if (!node || !("visible" in node)) {
          figma.notify("That layer no longer exists.");
          break;
        }
        let page = node;
        while (page && page.type !== "PAGE") page = page.parent;
        if (page && page.type === "PAGE" && page.id !== figma.currentPage.id) await figma.setCurrentPageAsync(page);
        if (scope === "page") figma.currentPage.selection = [node];
        figma.viewport.scrollAndZoomIntoView([node]);
        return;
      }
      case "notify":
        figma.notify(m.text);
        return;
    }
    refresh();
  }
  figma.ui.onmessage = async (m) => {
    try {
      await handle(m);
    } catch (e) {
      report("Handling " + m.type, e);
    }
  };
  figma.on("selectionchange", () => {
    if (scope === "selection") refresh(150);
  });
  figma.on("currentpagechange", () => refresh());
  refresh();
})();
