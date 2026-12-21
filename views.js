/* Horizon 2051: the six views. Each view fills a container element. */
(function () {
  const S = H.S, esc = H.esc;
  H.views = {};
  H.tipMap = {};
  let tk = 0;
  const tip = html => { tk++; H.tipMap[tk] = html; return tk; };
  H.resetTips = () => { H.tipMap = {}; tk = 0; };

  const actTip = a => {
    const s = H.shares(a, S.year), l = H.headline(s), L = H.li();
    return `<b>${esc(a.name[L])}</b><br>${H.badge(l, "sm")} ${H.lname(l)} · ${H.t("aiTakes")} ${Math.round(H.aiShare(s))}%` +
      `<br><span class="mono">NAICS ${esc(a.naics)} · SOC ${esc(a.soc)}</span>`;
  };
  const taskTip = (a, t) => {
    const l = H.levelAt(t, S.year), L = H.li();
    return `<b>${esc(t.name[L])}</b><br>${esc(a.name[L])}<br>${H.badge(l, "sm")} ${H.lname(l)} · ${t.w}% ${H.t("time")}<br>${H.TYPES[t.type][L]}<br><span class="mono">${t.tech.join(" · ")}</span>`;
  };
  const indShares = list => {
    const tot = [0, 0, 0, 0];
    list.forEach(a => H.shares(a, S.year).forEach((v, i) => (tot[i] += v)));
    return tot.map(v => v / list.length);
  };
  const none = root => (root.innerHTML = `<p class="empty">${H.t("none")}</p>`);

  /* ---------- 1. cards ---------- */
  H.views.cards = function (root) {
    const acts = H.visible(true);
    if (!acts.length) return none(root);
    const L = H.li();
    let h = "", lastCase = null;
    H.INDUSTRIES.forEach(ind => {
      const list = acts.filter(a => a.ind === ind.id);
      if (!list.length) return;
      if (S.cases.size > 1 && ind.case !== lastCase) { lastCase = ind.case; h += `<h2 class="case-h">${esc(H.x(H.CASES.find(c => c.id === ind.case).name))}</h2>`; }
      h += `<section class="ind"><header class="ind-h"><h3>${esc(ind.name[L])}</h3><span class="mono">NAICS ${ind.naics}</span>` +
        `<span class="ind-n">${H.nActs(list.length)}</span>${H.bar(indShares(list))}</header><div class="grid">`;
      list.forEach(a => {
        const s = H.shares(a, S.year), l = H.headline(s);
        h += `<button class="card top${l}${a.id === S.sel ? " sel" : ""}" data-act="${a.id}" data-tip="${tip(actTip(a))}">` +
          `<span class="card-top">${H.badge(l)}<span class="c-name">${esc(a.name[L])}${a.extra ? `<em class="tag">${H.t("extraTag")}</em>` : ""}</span></span>` +
          `<span class="c-codes mono">NAICS ${esc(a.naics)} · SOC ${esc(a.soc)}</span>` +
          H.strip(y => H.hl(a, y), S.year) + `<span class="strip-cap"><span>2026</span><span>2051</span></span>` +
          `<span class="c-foot">${H.bar(s)}<b>${Math.round(H.aiShare(s))}%</b></span></button>`;
      });
      h += "</div></section>";
    });
    root.innerHTML = h;
  };

  /* ---------- 2. chain ---------- */
  H.views.chain = function (root) {
    const vis = new Set(H.visible(false).map(a => a.id)), ok = new Set(H.visible(true).map(a => a.id));
    if (!vis.size) return none(root);
    const L = H.li();
    let h = "", lastCase = null;
    H.STAGES.forEach(st => {
      const list = H.ACTS.filter(a => a.stage === st.id && vis.has(a.id));
      if (!list.length) return;
      const cs = H.CASES.find(c => c.id === st.case);
      if (S.cases.size > 1 && st.case !== lastCase) { lastCase = st.case; h += `<h2 class="case-h">${esc(H.x(cs.name))}</h2>`; }
      h += `<section class="stage"><h3>${esc(st.name[L])}</h3><ol class="flow${cs.linear ? "" : " par"}">`;
      list.forEach(a => {
        const s = H.shares(a, S.year), l = H.headline(s);
        h += `<li class="${ok.has(a.id) ? "" : "dim"}"><button class="node top${l}${a.id === S.sel ? " sel" : ""}" data-act="${a.id}" data-tip="${tip(actTip(a))}">` +
          `<span class="node-top">${H.badge(l)}<span class="n-step mono">${a.step}</span></span>` +
          `<span class="n-name">${esc(a.sh[L])}</span><span class="n-ind">${esc(H.indById[a.ind].sh[L])}${a.extra ? " · " + H.t("extraTag") : ""}</span>${H.bar(s)}</button></li>`;
      });
      h += "</ol></section>";
    });
    root.innerHTML = h;
  };

  /* ---------- 3. matrix ---------- */
  H.views.matrix = function (root) {
    const L = H.li(), ms = H.MILESTONES;
    let acts = S.expand
      ? H.visible(false).filter(a => a.tasks.some(t => S.levels.has(H.levelAt(t, S.year))))
      : H.visible(true);
    const ordInd = id => H.INDUSTRIES.findIndex(i => i.id === id);
    if (S.sort === "chain") acts.sort((a, b) => ordInd(a.ind) - ordInd(b.ind) || a.step - b.step);
    else if (S.sort === "idx") acts.sort((a, b) => H.aiShare(H.shares(b, S.year)) - H.aiShare(H.shares(a, S.year)));
    else acts.sort((a, b) => a.name[L].localeCompare(b.name[L], S.lang));
    let h = `<div class="mx-tools"><label class="sel-lbl">${H.t("sort")} <select data-ctl="sort">` +
      [["chain", "sChain"], ["idx", "sIdx"], ["name", "sName"]].map(([v, k]) => `<option value="${v}"${S.sort === v ? " selected" : ""}>${H.t(k)}</option>`).join("") +
      `</select></label><label class="chk"><input type="checkbox" data-ctl="expand" id="mx-expand"${S.expand ? " checked" : ""}> ${H.t("tasksToggle")}</label></div>`;
    if (!acts.length) { root.innerHTML = h + `<p class="empty">${H.t("none")}</p>`; return; }
    h += `<div class="mx-wrap"><table class="mx"><thead><tr><th scope="col">${H.t("colAct")}</th><th scope="col" class="now">${H.t("colNow")}<br><b>${S.year}</b></th>` +
      ms.map(y => `<th scope="col" class="yr${y === S.year ? " cy" : ""}">${y}</th>`).join("") + `</tr></thead><tbody>`;
    let lastInd = null;
    acts.forEach(a => {
      if (S.sort === "chain" && a.ind !== lastInd) {
        lastInd = a.ind;
        h += `<tr class="grp"><th colspan="${ms.length + 2}" scope="colgroup">${esc(H.indById[a.ind].name[L])} <span class="mono">NAICS ${H.indById[a.ind].naics}</span></th></tr>`;
      }
      const s = H.shares(a, S.year), l = H.headline(s);
      h += `<tr class="row${a.id === S.sel ? " sel" : ""}" data-act="${a.id}" tabindex="0"><th scope="row"><span class="mx-name">${esc(a.name[L])}</span>` +
        `<span class="mono mx-codes">${esc(a.naics)} · ${esc(a.soc)}${S.sort !== "chain" ? " · " + esc(H.indById[a.ind].sh[L]) : ""}</span></th>` +
        `<td class="now">${H.badge(l)}${H.bar(s)}<b>${Math.round(H.aiShare(s))}%</b></td>` +
        ms.map(y => `<td class="mc lv${H.hl(a, y)}${y === S.year ? " cy" : ""}">${H.hl(a, y)}</td>`).join("") + "</tr>";
      if (S.expand) a.tasks.forEach(t => {
        const tl = H.levelAt(t, S.year);
        if (!S.levels.has(tl)) return;
        h += `<tr class="trow" data-act="${a.id}"><th scope="row"><span class="mx-task">${esc(t.name[L])}</span><span class="mx-codes">${H.TYPES[t.type][L]} · ${t.w}% ${H.t("time")}</span></th>` +
          `<td class="now">${H.badge(tl, "sm")}<span class="mx-codes">${t.tech.join(" ")}</span></td>` +
          ms.map(y => `<td class="mc lv${H.levelAt(t, y)}${y === S.year ? " cy" : ""}">${H.levelAt(t, y)}</td>`).join("") + "</tr>";
      });
    });
    root.innerHTML = h + "</tbody></table></div>";
  };

  /* ---------- 4. sunburst ---------- */
  const arcPath = (cx, cy, r0, r1, a0, a1) => {
    if (a1 - a0 > Math.PI * 2 - 0.0005) a1 = a0 + Math.PI * 2 - 0.0005;
    const lg = a1 - a0 > Math.PI ? 1 : 0, p = (r, a) => [(cx + r * Math.sin(a)).toFixed(1), (cy - r * Math.cos(a)).toFixed(1)];
    const [x0, y0] = p(r1, a0), [x1, y1] = p(r1, a1), [x2, y2] = p(r0, a1), [x3, y3] = p(r0, a0);
    return `M${x0},${y0}A${r1},${r1} 0 ${lg} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${lg} 0 ${x3},${y3}Z`;
  };
  const radLabel = (cx, cy, rm, am, text, cls, size) => {
    let rot = (am * 180) / Math.PI - 90;
    if (am > Math.PI) rot += 180;
    const x = cx + rm * Math.sin(am), y = cy - rm * Math.cos(am);
    return `<text class="sl ${cls}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)})" text-anchor="middle" dominant-baseline="central" font-size="${size}">${esc(text)}</text>`;
  };
  H.views.sun = function (root) {
    const L = H.li();
    const acts = H.visible(false).filter(a => a.tasks.some(t => S.levels.has(H.levelAt(t, S.year))));
    if (!acts.length) return none(root);
    const C = 410, ring = [[84, 164], [167, 296], [299, 404]], unit = (Math.PI * 2) / acts.length;
    let a0 = 0, svg = "", labels = "", all = [0, 0, 0, 0];
    H.INDUSTRIES.forEach(ind => {
      const list = acts.filter(a => a.ind === ind.id);
      if (!list.length) return;
      const ia0 = a0, ia1 = a0 + list.length * unit, sh = indShares(list), il = H.headline(sh);
      svg += `<path class="arc lv${il}" d="${arcPath(C, C, ring[0][0], ring[0][1], ia0, ia1)}" data-tip="${tip(`<b>${esc(ind.name[L])}</b><br>NAICS ${ind.naics}<br>${H.badge(il, "sm")} ${H.lname(il)} · ${H.t("aiTakes")} ${Math.round(H.aiShare(sh))}%`)}"/>`;
      if (ia1 - ia0 > 0.2) labels += radLabel(C, C, (ring[0][0] + ring[0][1]) / 2, (ia0 + ia1) / 2, ind.sh[L], "lv" + il, 13);
      let b0 = ia0;
      list.forEach(a => {
        const b1 = b0 + unit, s = H.shares(a, S.year), l = H.headline(s);
        s.forEach((v, i) => (all[i] += v));
        svg += `<path class="arc lv${l}${a.id === S.sel ? " sel" : ""}" d="${arcPath(C, C, ring[1][0], ring[1][1], b0, b1)}" data-act="${a.id}" data-tip="${tip(actTip(a))}"/>`;
        labels += radLabel(C, C, (ring[1][0] + ring[1][1]) / 2, (b0 + b1) / 2, a.sh[L], "lv" + l, 12);
        let c0 = b0;
        a.tasks.forEach(t => {
          const c1 = c0 + (unit * t.w) / 100, tl = H.levelAt(t, S.year);
          svg += `<path class="arc lv${tl}${S.levels.has(tl) ? "" : " fade"}" d="${arcPath(C, C, ring[2][0], ring[2][1], c0, c1)}" data-act="${a.id}" data-tip="${tip(taskTip(a, t))}"/>`;
          c0 = c1;
        });
        b0 = b1;
      });
      a0 = ia1;
    });
    const tot = all.reduce((x, y) => x + y, 0) || 1, ai = Math.round(H.aiShare(all.map(v => (v * 100) / tot)));
    root.innerHTML = `<svg class="sun" viewBox="0 0 820 820" role="img" aria-label="${H.t("vSun")}">${svg}${labels}` +
      `<text x="${C}" y="${C - 14}" text-anchor="middle" class="sun-year">${S.year}</text>` +
      `<text x="${C}" y="${C + 14}" text-anchor="middle" class="sun-sub">${H.t("aiTakes")}</text>` +
      `<text x="${C}" y="${C + 36}" text-anchor="middle" class="sun-sub strong">${ai}%</text></svg>` +
      `<p class="view-note">${L === 0 ? "Кольца изнутри наружу: отрасль, вид деятельности, задача. Ширина дуги задачи равна её доле времени." : "Rings from the centre: industry, activity, task. A task arc's width is its share of time."}</p>`;
  };

  /* ---------- 5. treemap ---------- */
  const worst = (row, area, side) => {
    let mx = 0, mn = Infinity;
    row.forEach(r => { mx = Math.max(mx, r.a); mn = Math.min(mn, r.a); });
    const s2 = side * side, a2 = area * area;
    return Math.max((s2 * mx) / a2, a2 / (s2 * mn));
  };
  const squarify = (items, x, y, w, h) => {
    if (w <= 0 || h <= 0 || !items.length) return [];
    const total = items.reduce((s, i) => s + i.v, 0), k = (w * h) / total;
    let rest = items.slice().sort((a, b) => b.v - a.v).map(it => ({ it, a: it.v * k }));
    const out = [];
    let cx = x, cy = y, cw = w, ch = h;
    while (rest.length) {
      const side = Math.min(cw, ch);
      let row = [rest[0]], area = rest[0].a, wr = worst(row, area, side), n = 1;
      while (n < rest.length) {
        const nr = row.concat(rest[n]), na = area + rest[n].a, nw = worst(nr, na, side);
        if (nw <= wr) { row = nr; area = na; wr = nw; n++; } else break;
      }
      const th = area / side;
      if (cw >= ch) { let yy = cy; row.forEach(r => { const hh = r.a / th; out.push({ it: r.it, x: cx, y: yy, w: th, h: hh }); yy += hh; }); cx += th; cw -= th; }
      else { let xx = cx; row.forEach(r => { const ww = r.a / th; out.push({ it: r.it, x: xx, y: cy, w: ww, h: th }); xx += ww; }); cy += th; ch -= th; }
      rest = rest.slice(row.length);
    }
    return out;
  };
  H.views.tree = function (root) {
    const L = H.li();
    const acts = H.visible(false).filter(a => a.tasks.some(t => S.levels.has(H.levelAt(t, S.year))));
    if (!acts.length) return none(root);
    const W = Math.max(300, (root.clientWidth || 900) - 28), Ht = Math.max(520, Math.round(W * (W < 600 ? 1.5 : 0.62)));
    const groups = H.INDUSTRIES.map(i => ({ ind: i, list: acts.filter(a => a.ind === i.id) })).filter(g => g.list.length);
    let frames = "", leaves = "";
    squarify(groups.map(g => ({ v: g.list.length * 100, g })), 0, 0, W, Ht).forEach(r => {
      const g = r.it.g, px = (n) => n.toFixed(1) + "px";
      frames += `<div class="tm-ind" style="left:${px(r.x)};top:${px(r.y)};width:${px(r.w)};height:${px(r.h)}"><span>${esc(g.ind.sh[L])}</span></div>`;
      squarify(g.list.map(a => ({ v: 100, a })), r.x + 2, r.y + 12, r.w - 4, r.h - 14).forEach(ar => {
        const a = ar.it.a;
        frames += `<div class="tm-act${a.id === S.sel ? " sel" : ""}" style="left:${px(ar.x)};top:${px(ar.y)};width:${px(ar.w)};height:${px(ar.h)}"><span>${esc(a.sh[L])}</span></div>`;
        squarify(a.tasks.map(t => ({ v: t.w, t })), ar.x + 1, ar.y + 10, ar.w - 2, ar.h - 11).forEach(tr => {
          const t = tr.it.t, l = H.levelAt(t, S.year), small = tr.w < 30 || tr.h < 14;
          leaves += `<button class="tm-leaf lv${l}${S.levels.has(l) ? "" : " fade"}" data-act="${a.id}" data-tip="${tip(taskTip(a, t))}" style="left:${px(tr.x)};top:${px(tr.y)};width:${px(tr.w - 2)};height:${px(tr.h - 2)}">` +
            `<b>${l}</b>${small ? "" : `<span>${esc(t.name[L])}</span>`}</button>`;
        });
      });
    });
    root.innerHTML = `<div class="tm" style="height:${Ht}px">${frames}${leaves}</div>` +
      `<p class="view-note">${L === 0 ? "Площадь плитки равна доле рабочего времени задачи внутри вида деятельности. Виды деятельности равны между собой: данных о числе занятых здесь нет." : "Tile area is the task's share of working time inside its activity. Activities are equal in size: there is no headcount data here."}</p>`;
  };

  /* ---------- 6. constellations ---------- */
  /* A star is an activity, a line joins jobs that follow each other, a constellation is one chain.
     Positions are ready-made (sky.js, written by build_sky.js), so filters and years never move a star. */
  const SKY = { shape: "", set: "", tech: null, z: 1, cx: 0, cy: 0, fit: true };
  const calm = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const pen = document.createElement("canvas").getContext("2d");

  H.views.graph = function (root) {
    const acts = H.visible(false);
    if (!acts.length) return none(root);
    const shape = innerWidth >= 900 ? "wide" : innerWidth >= 560 ? "mid" : "tall", set = acts.map(a => a.id).join();
    const sig = H.li() + shape + set, old = root.sky && root.sky.el.isConnected ? root.sky : null;
    if (old && old.sig === sig) { old.update(); return; }
    if (SKY.shape !== shape || SKY.set !== set) { SKY.shape = shape; SKY.set = set; SKY.fit = true; }
    root.sky = skyBuild(root, acts, !old);
    root.sky.sig = sig;
    if (!root.skyRO && window.ResizeObserver) {
      root.skyRO = new ResizeObserver(() => { if (root.sky.el.isConnected) { root.sky.resize(); H.views.graph(root); } });
      root.skyRO.observe(root);
    }
  };

  function skyBuild(root, acts, intro) {
    const L = H.li(), lay = H.SKY[SKY.shape], tall = SKY.shape === "tall", ids = new Set(acts.map(a => a.id));
    const stars = acts.map(a => { const [x, y] = lay.stars[a.id] || lay.names[a.case]; return { a, hx: x, hy: y, x, y, vx: 0, vy: 0, l: H.hl(a), shown: null, out: [] }; });
    const by = Object.fromEntries(stars.map(st => [st.a.id, st]));
    const links = H.edges(acts).map(([p, q]) => { const k = { p: by[p], q: by[q], far: by[p].a.case !== by[q].a.case }; k.p.out.push(k); k.q.out.push(k); return k; });
    const cases = H.CASES.filter(c => acts.some(a => a.case === c.id)).map(c => ({ c, p: lay.names[c.id], stars: stars.filter(st => st.a.case === c.id) }));
    const uses = (a, k, y) => a.tasks.some(t => t.tech.includes(k) && (y == null || H.levelAt(t, y) >= 1));
    const techs = Object.keys(H.TECH).map(k => [k, H.ACTS.filter(a => uses(a, k)).length]).filter(x => x[1]).sort((p, q) => q[1] - p[1]).map(x => x[0]);

    /* markup */
    let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const dust = Array.from({ length: tall ? 70 : 150 }, () => `<circle cx="${(rnd() * 100).toFixed(1)}%" cy="${(rnd() * 100).toFixed(1)}%" r="${(0.4 + rnd() * 0.6).toFixed(1)}" opacity="${(0.12 + rnd() * 0.3).toFixed(2)}"/>`).join("");
    const glow = n => `<radialGradient id="sky-g${n}"><stop offset="0" class="lv${n}" stop-opacity=".75"/><stop offset=".45" class="lv${n}" stop-opacity=".28"/><stop offset="1" class="lv${n}" stop-opacity="0"/></radialGradient>`;
    root.innerHTML = `<div class="sky-tech" role="group" aria-label="${H.t("skyTech")}"><span class="lbl">${H.t("skyTech")}</span>` +
      techs.map(k => `<button class="tchip" data-sky="${k}"><span class="mono">${k}</span> <b></b></button>`).join("") + `</div>` +
      `<div class="sky${tall ? " tall" : ""}"><svg role="group" aria-label="${H.t("vGraph")}"><defs>${glow(1)}${glow(2)}${glow(3)}</defs><g class="s-dust" aria-hidden="true">${dust}</g>` +
      `<g>${links.map(k => `<line class="sl${k.far ? " far" : ""}"/>`).join("")}</g><g>` +
      stars.map(st => `<g class="gn star" data-id="${st.a.id}" data-act="${st.a.id}"><circle class="hit" r="17"/><g class="body"><circle class="halo" r="27"/><path class="rays" d="M0-23L2-2 23 0 2 2 0 23-2 2-23 0-2-2Z"/><circle class="fl" r="12"/><circle class="core" r="10"/></g><text class="gdig" text-anchor="middle" dy=".36em"></text><text class="glab" dy=".36em">${esc(st.a.sh[L])}</text></g>`).join("") +
      `</g><g>${cases.map(k => `<g class="s-name" role="button" tabindex="0" data-sky-case="${k.c.id}"><text text-anchor="middle" dy=".36em">${esc(H.x(k.c.sh))}</text></g>`).join("")}</g></svg></div>` +
      `<div class="sky-b"><div class="sky-z"><button data-sky-z="in" aria-label="${H.t("skyIn")}">+</button><button data-sky-z="out" aria-label="${H.t("skyOut")}">−</button><button data-sky-z="fit">${H.t("skyAll")}</button></div><p class="view-note"></p></div>`;
    const el = root.querySelector(".sky"), svg = el.querySelector("svg"), note = root.querySelector(".view-note"), chips = [...root.querySelectorAll(".tchip")];
    svg.querySelectorAll(".star").forEach((n, i) => { const st = stars[i]; st.el = n; st.dig = n.querySelector(".gdig"); st.lab = n.querySelector(".glab"); });
    svg.querySelectorAll(".sl").forEach((n, i) => (links[i].el = n));
    svg.querySelectorAll(".s-name").forEach((n, i) => (cases[i].el = n));
    pen.font = "600 12px Onest, system-ui, sans-serif";
    stars.forEach(st => (st.w = pen.measureText(st.a.sh[L]).width + 4));
    cases.forEach(k => (k.w = pen.measureText(H.x(k.c.sh)).width * 1.12 + 10));

    /* view: (cx, cy) of the layout sits in the middle of the frame, z is pixels per layout unit */
    let vw = 0, vh = 0, k = 1, fitted = 1;
    const sx = x => (x - SKY.cx) * SKY.z + vw / 2, sy = y => (y - SKY.cy) * SKY.z + vh / 2;
    const frame = list => {
      const ps = list.flatMap(c => [...c.stars.map(st => [st.hx, st.hy, 18]), [c.p[0], c.p[1], c.w / 2]]);
      const x0 = Math.min(...ps.map(p => p[0] - p[2])), x1 = Math.max(...ps.map(p => p[0] + p[2])), y0 = Math.min(...ps.map(p => p[1])) - 16, y1 = Math.max(...ps.map(p => p[1])) + 18;
      return { z: Math.min((vw - 12) / (x1 - x0), (vh - 12) / (y1 - y0), tall ? 2.4 : 2.8), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
    };
    const place = () => {
      k = clamp(Math.pow(SKY.z, 0.55), 0.7, 1.7) * (tall ? 0.86 : 1);
      stars.forEach(st => st.el.setAttribute("transform", `translate(${sx(st.x).toFixed(1)},${sy(st.y).toFixed(1)}) scale(${k.toFixed(3)})`));
      links.forEach(({ el, p, q }) => { el.setAttribute("x1", sx(p.x).toFixed(1)); el.setAttribute("y1", sy(p.y).toFixed(1)); el.setAttribute("x2", sx(q.x).toFixed(1)); el.setAttribute("y2", sy(q.y).toFixed(1)); });
      cases.forEach(c => c.el.setAttribute("transform", `translate(${sx(c.p[0]).toFixed(1)},${sy(c.p[1]).toFixed(1)})`));
      el.classList.toggle("free", !SKY.fit);
    };
    /* star names: only where they fit without touching a star or another name */
    const SPOTS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const setLab = (st, [ux, uy]) => { st.lab.setAttribute("x", ux * 16); st.lab.setAttribute("y", uy * 20); st.lab.setAttribute("text-anchor", ux > 0 ? "start" : ux < 0 ? "end" : "middle"); };
    const labels = () => {
      const on = SKY.z / fitted > 1.3 || stars.length <= 40, R = 12 * k, boxes = cases.map(c => [sx(c.p[0]) - c.w / 2, sy(c.p[1]) - 9, sx(c.p[0]) + c.w / 2, sy(c.p[1]) + 9]);
      const pts = stars.map(st => [sx(st.x), sy(st.y)]);
      stars.map((st, i) => i).sort((i, j) => stars[j].out.length - stars[i].out.length).forEach(i => {
        const st = stars[i], w = st.w * k, h = 7 * k, [x, y] = pts[i];
        let spot = null;
        if (on) spot = SPOTS.find(([ux, uy]) => {
          const cx = x + ux * (16 * k + w / 2), cy = y + uy * 20 * k, b = [cx - w / 2, cy - h, cx + w / 2, cy + h];
          if (b[0] < 4 || b[2] > vw - 4 || b[1] < 4 || b[3] > vh - 4) return false;
          if (boxes.some(o => o[0] < b[2] && o[2] > b[0] && o[1] < b[3] && o[3] > b[1])) return false;
          if (pts.some((p, j) => j !== i && Math.hypot(Math.max(b[0] - p[0], 0, p[0] - b[2]), Math.max(b[1] - p[1], 0, p[1] - b[3])) < R)) return false;
          boxes.push(b); return true;
        });
        st.lab.classList.toggle("on", !!spot);
        setLab(st, spot || (x + 16 * k + w > vw ? SPOTS[1] : SPOTS[0]));
      });
    };
    let fly = 0;
    const go = (to, now) => {
      cancelAnimationFrame(fly);
      const from = { z: SKY.z, cx: SKY.cx, cy: SKY.cy }, t0 = performance.now();
      const set = q => { SKY.z = from.z * Math.pow(to.z / from.z, q); SKY.cx = from.cx + (to.cx - from.cx) * q; SKY.cy = from.cy + (to.cy - from.cy) * q; place(); };
      if (now || calm) { set(1); labels(); return; }
      const run = t => { const q = clamp((t - t0) / 480, 0, 1); set(1 - Math.pow(1 - q, 3)); if (q < 1 && el.isConnected) fly = requestAnimationFrame(run); else labels(); };
      fly = requestAnimationFrame(run);
    };
    const all = () => frame(cases);
    const zoom = (f, px, py) => {
      const z = clamp(SKY.z * f, fitted * 0.8, Math.max(fitted, 1) * 4), x = px == null ? vw / 2 : px, y = py == null ? vh / 2 : py, a = (x - vw / 2) / SKY.z, b = (y - vh / 2) / SKY.z;
      SKY.fit = false;
      return { z, cx: SKY.cx + a - (x - vw / 2) / z, cy: SKY.cy + b - (y - vh / 2) / z };
    };
    const size = () => {
      vw = el.clientWidth;
      vh = Math.round(tall ? (vw * lay.h) / lay.w : clamp((vw * lay.h) / lay.w, 380, Math.max(420, innerHeight - 205)));
      svg.setAttribute("viewBox", `0 0 ${vw} ${vh}`); svg.setAttribute("height", vh);
      fitted = all().z;
    };

    /* a pulled star drags its neighbours and swings back when released */
    let grab = null, loop = 0;
    const wake = () => { if (!loop) loop = requestAnimationFrame(swing); };
    const swing = () => {
      loop = 0;
      let busy = !!grab;
      stars.forEach(st => { st.fx = (st.hx - st.x) * 0.045; st.fy = (st.hy - st.y) * 0.045; });
      links.forEach(({ p, q, far }) => { const s = far ? 0.02 : 0.09, dx = (q.x - p.x) - (q.hx - p.hx), dy = (q.y - p.y) - (q.hy - p.hy); p.fx += dx * s; p.fy += dy * s; q.fx -= dx * s; q.fy -= dy * s; });
      stars.forEach(st => {
        if (grab && grab.st === st) { st.vx = st.vy = 0; return; }
        st.vx = (st.vx + st.fx) * 0.86; st.vy = (st.vy + st.fy) * 0.86; st.x += st.vx; st.y += st.vy;
        if (Math.abs(st.vx) + Math.abs(st.vy) > 0.02 || Math.abs(st.x - st.hx) + Math.abs(st.y - st.hy) > 0.1) busy = true;
      });
      if (!busy) stars.forEach(st => { st.x = st.hx; st.y = st.hy; });
      place();
      if (busy && el.isConnected) wake();
    };

    /* pointer: pull a star, move the sky, pinch */
    const at = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, down = new Map();
    svg.addEventListener("pointerdown", e => {
      if (e.button) return;
      down.set(e.pointerId, at(e));
      const n = e.target.closest(".star"), [x, y] = at(e);
      if (down.size === 2) { const [a, b] = [...down.values()]; grab = { pinch: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1 }; return; }
      if (!n && SKY.fit && e.pointerType === "touch") return;
      grab = { st: n && by[n.dataset.id], n: n || svg, x, y, cx: SKY.cx, cy: SKY.cy, moved: false };
    });
    svg.addEventListener("pointermove", e => {
      if (!down.has(e.pointerId)) return;
      down.set(e.pointerId, at(e));
      if (!grab) return;
      const [x, y] = at(e);
      if (grab.pinch) {
        if (down.size < 2) return;
        const [a, b] = [...down.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
        go(zoom(d / grab.pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), true); grab.pinch = d; return;
      }
      if (!grab.moved) { if (Math.abs(x - grab.x) + Math.abs(y - grab.y) < 5) return; grab.moved = true; cancelAnimationFrame(fly); grab.n.setPointerCapture(e.pointerId); el.classList.add("pull"); }
      if (grab.st) { grab.st.x = (x - vw / 2) / SKY.z + SKY.cx; grab.st.y = (y - vh / 2) / SKY.z + SKY.cy; if (calm) place(); else wake(); }
      else { SKY.fit = false; SKY.cx = grab.cx - (x - grab.x) / SKY.z; SKY.cy = grab.cy - (y - grab.y) / SKY.z; place(); }
    });
    const drop = e => {
      down.delete(e.pointerId);
      const g = grab;
      if (!g || (g.pinch && down.size)) return;
      grab = null; el.classList.remove("pull");
      if (!g.moved) return;
      if (g.st) { const d = g.st.el.dataset; d.dragged = "1"; setTimeout(() => delete d.dragged, 50); if (calm) { g.st.x = g.st.hx; g.st.y = g.st.hy; place(); } else wake(); }
      else labels();
    };
    svg.addEventListener("pointerup", drop);
    svg.addEventListener("pointercancel", drop);
    svg.addEventListener("wheel", e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); go(zoom(Math.exp(-clamp(e.deltaY, -60, 60) * 0.008), ...at(e)), true); }, { passive: false });

    /* hover: the star, its neighbours and the lines between them */
    const lightUp = st => {
      el.classList.toggle("hov", !!st);
      stars.forEach(o => o.el.classList.remove("near", "here"));
      links.forEach(o => o.el.classList.remove("hi"));
      if (!st) return;
      st.el.classList.add("near", "here");
      st.out.forEach(o => { o.el.classList.add("hi"); (o.p === st ? o.q : o.p).el.classList.add("near"); });
    };
    svg.addEventListener("pointerover", e => { if (e.pointerType === "touch" || (grab && grab.moved)) return; const n = e.target.closest(".star"); lightUp(n && by[n.dataset.id]); });
    svg.addEventListener("pointerleave", () => lightUp(null));

    /* buttons and constellation names */
    let zoomed = null;
    const toCase = id => {
      const c = cases.find(o => o.c.id === id), back = zoomed === id || cases.length === 1;
      const to = back ? all() : frame([c]);
      if (tall && !back) { /* the frame is taller than a phone screen: grow the figure where it is */
        const ys = c.stars.map(st => st.hy), half = ((Math.max(...ys) - Math.min(...ys)) / 2 + 30) * to.z;
        to.cy -= (clamp(sy(to.cy), Math.min(half, vh / 2), Math.max(vh - half, vh / 2)) - vh / 2) / to.z;
      }
      zoomed = back ? null : id; SKY.fit = back; go(to);
    };
    root.querySelector(".sky-tech").addEventListener("click", e => { const b = e.target.closest("[data-sky]"); if (b) { SKY.tech = SKY.tech === b.dataset.sky ? null : b.dataset.sky; H.render(); } });
    svg.addEventListener("click", e => { const n = e.target.closest("[data-sky-case]"); if (n) toCase(n.dataset.skyCase); });
    root.querySelector(".sky-z").addEventListener("click", e => {
      const z = e.target.closest("[data-sky-z]");
      if (!z) return;
      zoomed = null;
      if (z.dataset.skyZ === "fit") { SKY.fit = true; go(all()); } else go(zoom(z.dataset.skyZ === "in" ? 1.5 : 1 / 1.5));
    });
    svg.addEventListener("keydown", e => { const n = e.target.closest("[data-sky-case]"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toCase(n.dataset.skyCase); } });

    /* what the year, the level filter, the technology and the open activity change */
    const paint = st => {
      if (st.shown === st.l) return;
      const up = st.shown != null && st.l > st.shown;
      st.el.classList.remove("lv" + st.shown, "flare"); st.el.classList.add("lv" + st.l);
      st.dig.textContent = st.shown = st.l;
      st.out.forEach(o => o.el.classList.toggle("on", o.p.shown > 0 && o.q.shown > 0));
      if (up && !calm) { void st.el.getBoundingClientRect(); st.el.classList.add("flare"); }
    };
    const update = () => {
      const ok = new Set(H.visible(true).map(a => a.id)), tech = SKY.tech;
      let n = 0;
      stars.forEach(st => {
        const l = H.hl(st.a), lit = !!tech && uses(st.a, tech, S.year);
        if (lit) n++;
        st.el.dataset.tip = tip(actTip(st.a));
        st.el.classList.toggle("dim", !ok.has(st.a.id));
        st.el.classList.toggle("sel", st.a.id === S.sel);
        st.el.classList.toggle("lit", lit);
        st.lit = lit;
        if (l !== st.l || st.shown == null) { st.l = l; if (H.playing && st.shown != null && !calm) setTimeout(paint, Math.random() * 1500, st); else paint(st); }
      });
      links.forEach(o => o.el.classList.toggle("lit", o.p.lit && o.q.lit));
      cases.forEach(c => (c.el.dataset.tip = tip(H.t("skyZoom"))));
      el.classList.toggle("teching", !!tech);
      chips.forEach(b => {
        const key = b.dataset.sky;
        b.setAttribute("aria-pressed", String(key === tech));
        b.querySelector("b").textContent = acts.filter(a => uses(a, key, S.year)).length;
        b.dataset.tip = tip(esc(H.TECH[key].name[L]));
      });
      note.innerHTML = tech ? `<b>${esc(H.TECH[tech].name[L])}</b>, ${S.year}: ${H.nActs(n)} ${H.t("of")} ${acts.length}.` : H.t("hGraphTip");
    };
    size();
    if (SKY.fit) Object.assign(SKY, all());
    if (intro && !calm) { stars.forEach(st => { const c = cases.find(o => o.c.id === st.a.case), mx = c.stars.reduce((m, o) => m + o.hx, 0) / c.stars.length, my = c.stars.reduce((m, o) => m + o.hy, 0) / c.stars.length; st.x = mx + (st.hx - mx) * 0.45; st.y = my + (st.hy - my) * 0.45; }); wake(); }
    const back = stars.map(st => [st.x, st.y]);
    stars.forEach(st => { st.x = st.hx; st.y = st.hy; }); place(); labels();
    stars.forEach((st, i) => { [st.x, st.y] = back[i]; }); place();
    update();
    return { el, update, resize: () => { const w = vw; if (el.clientWidth === w) return; size(); if (SKY.fit) Object.assign(SKY, all()); place(); labels(); } };
  }
})();
