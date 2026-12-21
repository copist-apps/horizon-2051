#!/usr/bin/env node
/* Lays out the constellations and writes sky.js (star positions for three screen shapes).

   Usage: node build_sky.js        run it after adding, removing or re-linking activities in data.js / core.js
   The result is the same on every run. The page only reads the ready positions, so opening the view costs nothing. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const page = { location: { search: "", href: "http://localhost/" }, navigator: { language: "en" }, URLSearchParams, URL, document: {} };
page.window = page;
vm.createContext(page);
for (const f of ["data.js", "core.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, f), "utf8"), page);
const H = page.H;

const SHAPES = { wide: [1180, 700], mid: [800, 960], tall: [360, 1380] };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function skyLayout(W, Ht) {
  let s = 11;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const gs = H.CASES.map(c => ({ id: c.id, c, ids: H.ACTS.filter(a => a.case === c.id).map(a => a.id) }));
  const GAP = W < 500 ? 24 : 34;
  const K = Math.sqrt(((W < 500 ? 0.44 : 0.5) * W * Ht) / (Math.PI * H.ACTS.length)), gi = {};
  gs.forEach((g, i) => { g.r = K * Math.sqrt(g.ids.length); g.ids.forEach(id => (gi[id] = i)); });
  const edges = H.edges(H.ACTS), bridges = edges.filter(e => gi[e[0]] !== gi[e[1]]);
  // 1. where each constellation goes: discs that must not overlap, joined ones close together
  let best = null;
  for (let tr = 0; tr < 500; tr++) {
    const c = gs.map(g => [g.r + rnd() * (W - 2 * g.r), g.r + rnd() * (Ht - 2 * g.r)]);
    const each = f => { for (let i = 0; i < gs.length; i++) for (let j = i + 1; j < gs.length; j++) { const dx = c[j][0] - c[i][0], dy = c[j][1] - c[i][1], d = Math.hypot(dx, dy) || 1; f(i, j, dx / d, dy / d, d, gs[i].r + gs[j].r + GAP); } };
    for (let it = 0; it < 240; it++) {
      bridges.forEach(e => { const i = gi[e[0]], j = gi[e[1]], k = 0.012 * (1 - it / 240); const dx = c[j][0] - c[i][0], dy = c[j][1] - c[i][1]; c[i][0] += dx * k; c[i][1] += dy * k; c[j][0] -= dx * k; c[j][1] -= dy * k; });
      each((i, j, ux, uy, d, need) => { if (d < need) { const p = (need - d) * 0.4; c[i][0] -= ux * p; c[i][1] -= uy * p; c[j][0] += ux * p; c[j][1] += uy * p; } });
      gs.forEach((g, i) => { c[i][0] = clamp(c[i][0], g.r + 6, W - g.r - 6); c[i][1] = clamp(c[i][1], g.r + 26, Ht - g.r - 6); });
    }
    let cost = 0;
    each((i, j, ux, uy, d, need) => { if (d < need) cost += (need - d) * 12; });
    bridges.forEach(e => { const i = gi[e[0]], j = gi[e[1]]; cost += Math.max(0, Math.hypot(c[j][0] - c[i][0], c[j][1] - c[i][1]) - gs[i].r - gs[j].r); });
    if (!best || cost < best.cost) best = { cost, c };
  }
  gs.forEach((g, i) => { g.x = best.c[i][0]; g.y = best.c[i][1]; });
  // 2. the figure inside each disc: the try with the fewest crossed lines wins
  const side = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const near = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
  gs.forEach(g => {
    const n = g.ids.length, ix = {}, R = g.r, k = 0.95 * R * Math.sqrt(Math.PI / n);
    g.ids.forEach((id, i) => (ix[id] = i));
    const es = edges.filter(e => gi[e[0]] === gi[e[1]] && e[0] in ix).map(e => [ix[e[0]], ix[e[1]]]);
    let top = null;
    for (let tr = 0; tr < 160; tr++) {
      const p = g.ids.map(() => { const an = rnd() * 6.283, q = R * Math.sqrt(rnd()); return [Math.cos(an) * q, Math.sin(an) * q]; });
      for (let it = 0; it < 220; it++) {
        const f = p.map(() => [0, 0]), T = R * 0.16 * (1 - it / 220) + 0.4;
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], d2 = Math.max(dx * dx + dy * dy, 1), q = (k * k) / d2; f[i][0] += dx * q; f[i][1] += dy * q; f[j][0] -= dx * q; f[j][1] -= dy * q; }
        es.forEach(([a, b]) => { const dx = p[b][0] - p[a][0], dy = p[b][1] - p[a][1], q = Math.hypot(dx, dy) / k; f[a][0] += dx * q; f[a][1] += dy * q; f[b][0] -= dx * q; f[b][1] -= dy * q; });
        p.forEach((v, i) => { const m = Math.hypot(f[i][0], f[i][1]) || 1, st = Math.min(m, T); v[0] += (f[i][0] / m) * st; v[1] += (f[i][1] / m) * st; const r = Math.hypot(v[0], v[1]); if (r > R) { v[0] *= R / r; v[1] *= R / r; } });
      }
      let cost = 0;
      for (let i = 0; i < es.length; i++) {
        const [a, b] = es[i];
        for (let j = i + 1; j < es.length; j++) { const [c, d] = es[j]; if (a !== c && a !== d && b !== c && b !== d && side(p[a], p[b], p[c]) * side(p[a], p[b], p[d]) < 0 && side(p[c], p[d], p[a]) * side(p[c], p[d], p[b]) < 0) cost += 3; }
        for (let q = 0; q < n; q++) if (q !== a && q !== b && near(p[q], p[a], p[b]) < 13) cost += 2;
      }
      if (!top || cost < top.cost) top = { cost, p };
    }
    g.p = top.p;
  });
  // 3. turn each figure so that the bridges between constellations are short
  const P = {}, put = (g, an, fl) => g.ids.forEach((id, i) => { const x = g.p[i][0] * fl, y = g.p[i][1]; P[id] = [g.x + x * Math.cos(an) - y * Math.sin(an), g.y + x * Math.sin(an) + y * Math.cos(an)]; });
  const cross = (P, [a, b], [c, d]) => a !== c && a !== d && b !== c && b !== d && side(P[a], P[b], P[c]) * side(P[a], P[b], P[d]) < 0 && side(P[c], P[d], P[a]) * side(P[c], P[d], P[b]) < 0;
  gs.forEach(g => put(g, 0, 1));
  for (let pass = 0; pass < 5; pass++) gs.forEach((g, i) => {
    const mine = bridges.filter(e => gi[e[0]] === i || gi[e[1]] === i);
    let top = null;
    for (let q = 0; q < 32; q++) { const an = ((q >> 1) / 16) * 6.283, fl = q & 1 ? 1 : -1; put(g, an, fl); const c = mine.reduce((m, e) => m + Math.hypot(P[e[0]][0] - P[e[1]][0], P[e[0]][1] - P[e[1]][1]) + 14 * edges.filter(f => cross(P, e, f)).length, 0); if (!top || c < top.c - 0.01) top = { c, an, fl }; }
    put(g, top.an, top.fl);
  });
  // 4. no two stars closer than their own size
  const ids = H.ACTS.map(a => a.id), min = W < 500 ? 27 : 36;
  for (let it = 0; it < 80; it++) {
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const a = P[ids[i]], b = P[ids[j]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; if (d < min) { const q = ((min - d) / d) * 0.3; a[0] -= dx * q; a[1] -= dy * q; b[0] += dx * q; b[1] += dy * q; } }
    ids.forEach(id => { P[id][0] = clamp(P[id][0], 16, W - 16); P[id][1] = clamp(P[id][1], 34, Ht - 18); });
  }
  // 5. a free place for the name of each constellation
  const names = {}, taken = [];
  gs.forEach(g => {
    const w = Math.max(g.c.sh[0].length, g.c.sh[1].length) * 7.6 + 8, xs = g.ids.map(id => P[id][0]), ys = g.ids.map(id => P[id][1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    let top = null;
    for (let u = 0; u <= 6; u++) for (let v = 0; v <= 10; v++) {
      const x = clamp(x0 + ((x1 - x0) * u) / 6, w / 2 + 4, W - w / 2 - 4), y = clamp(y0 - 28 + ((y1 - y0 + 56) * v) / 10, 14, Ht - 14);
      let c = Math.abs(u - 3) * 0.6 + (v === 0 ? 0 : v === 10 ? 1.5 : 3);
      let own = 1e9, other = 1e9;
      ids.forEach(id => { const dx = Math.max(0, Math.abs(P[id][0] - x) - w / 2), dy = Math.max(0, Math.abs(P[id][1] - y) - 7), d = Math.hypot(dx, dy); if (d < 24) c += (24 - d) * 0.9 + (d < 14 ? 25 : 0); if (H.byId[id].case === g.id) own = Math.min(own, d); else other = Math.min(other, d); });
      c += Math.max(0, own - 26) * 0.4 + Math.max(0, own - other + 16) * 0.9; /* next to its own stars, not to a neighbour's */
      edges.forEach(e => { if (near([x, y], P[e[0]], P[e[1]]) < 9) c += 2; });
      taken.forEach(t => { if (Math.abs(t.x - x) < (t.w + w) / 2 + 10 && Math.abs(t.y - y) < 22) c += 30; });
      if (!top || c < top.c) top = { c, x, y, w };
    }
    names[g.id] = top; taken.push(top);
  });
  const int = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.map(Math.round)]));
  return { w: W, h: Ht, stars: int(P), names: int(Object.fromEntries(Object.entries(names).map(([k, v]) => [k, [v.x, v.y]]))) };
}

const sky = Object.fromEntries(Object.entries(SHAPES).map(([k, [w, h]]) => [k, skyLayout(w, h)]));
fs.writeFileSync(path.join(__dirname, "sky.js"),
  "/* Made by build_sky.js, do not edit: where each star and each constellation name sits. */\nH.SKY = {\n" +
  Object.entries(sky).map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`).join(",\n") + "\n};\n");
console.log("sky.js ready:", H.ACTS.length, "stars,", Object.keys(SHAPES).join(", "));
