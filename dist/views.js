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

  /* ---------- 6. graph ---------- */
  const seed = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  H.gpos = H.gpos || {};
  H.views.graph = function (root) {
    const L = H.li(), acts = H.visible(false);
    if (!acts.length) return none(root);
    const ok = new Set(H.visible(true).map(a => a.id));
    const W = Math.max(320, (root.clientWidth || 900) - 30), Ht = Math.max(520, Math.min(780, Math.round(W * 0.72)));
    if (H.gW && Math.abs(H.gW - W) > W * 0.12) H.gpos = {};
    H.gW = W;
    const techIds = [...new Set(acts.flatMap(a => a.tasks.flatMap(t => t.tech)))];
    const P = (H.gpos = H.gpos || {}), fresh = [];
    techIds.forEach((k, i) => { if (!P["T" + k]) { const an = (i / techIds.length) * Math.PI * 2; P["T" + k] = { x: W / 2 + Math.cos(an) * W * 0.3, y: Ht / 2 + Math.sin(an) * Ht * 0.3 }; fresh.push("T" + k); } });
    acts.forEach(a => { if (!P[a.id]) { P[a.id] = { x: W / 2 + (seed() - 0.5) * W * 0.5, y: Ht / 2 + (seed() - 0.5) * Ht * 0.5 }; fresh.push(a.id); } });
    // links and sizes
    const links = [], tot = {}, act = {};
    techIds.forEach(k => { tot[k] = 0; act[k] = 0; });
    acts.forEach(a => {
      const m = {};
      a.tasks.forEach(t => t.tech.forEach(k => {
        m[k] = m[k] || { all: 0, on: 0 };
        m[k].all += t.w; tot[k] += t.w;
        if (H.levelAt(t, S.year) >= 1) { m[k].on += t.w; act[k] += t.w; }
      }));
      Object.keys(m).forEach(k => links.push({ a: a.id, k: "T" + k, tech: k, all: m[k].all, on: m[k].on }));
    });
    const maxTot = Math.max(...techIds.map(k => tot[k]), 1);
    const R = id => (id[0] === "T" && !H.byId[id] ? 12 + 20 * Math.sqrt(act[id.slice(1)] / maxTot) : 15);
    const ids = Object.keys(P).filter(id => (H.byId[id] ? acts.some(a => a.id === id) : techIds.includes(id.slice(1))));
    const isT = id => !H.byId[id];
    const ringR = 0.36 * Math.min(W, Ht);
    const relax = n => {
      for (let it = 0; it < n; it++) {
        const f = {}; ids.forEach(id => (f[id] = [0, 0]));
        for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
          const A = P[ids[i]], B = P[ids[j]];
          let dx = A.x - B.x, dy = A.y - B.y, d2 = dx * dx + dy * dy;
          if (d2 < 1) { dx = seed() - 0.5; dy = seed() - 0.5; d2 = 1; }
          const d = Math.sqrt(d2), q = (isT(ids[i]) ? 2.2 : 1) * (isT(ids[j]) ? 2.2 : 1), force = (9000 * q) / Math.max(d2, 1200);
          f[ids[i]][0] += (dx / d) * force; f[ids[i]][1] += (dy / d) * force; f[ids[j]][0] -= (dx / d) * force; f[ids[j]][1] -= (dy / d) * force;
        }
        links.forEach(l => {
          const A = P[l.a], B = P[l.k], dx = B.x - A.x, dy = B.y - A.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
          const len = 150 - Math.min(l.all, 60) * 0.8, k = 0.004 + l.all * 0.00012, pull = (d - len) * k;
          f[l.a][0] += (dx / d) * pull; f[l.a][1] += (dy / d) * pull; f[l.k][0] -= (dx / d) * pull; f[l.k][1] -= (dy / d) * pull;
        });
        ids.forEach(id => {
          if (H.gfix === id) return;
          const p = P[id], cx = p.x - W / 2, cy = p.y - Ht / 2, r = Math.sqrt(cx * cx + cy * cy) || 1;
          if (isT(id)) { const pull = (ringR - r) * 0.02; f[id][0] += (cx / r) * pull; f[id][1] += (cy / r) * pull; }
          else { f[id][0] -= cx * 0.003; f[id][1] -= cy * 0.003; }
          const sx = Math.max(-14, Math.min(14, f[id][0])), sy = Math.max(-14, Math.min(14, f[id][1]));
          p.x = Math.max(40, Math.min(W - 40, p.x + sx)); p.y = Math.max(34, Math.min(Ht - 34, p.y + sy));
        });
      }
    };
    relax(fresh.length ? 520 : 30);
    let svg = `<svg class="graph" viewBox="0 0 ${W} ${Ht}" width="${W}" height="${Ht}" role="img" aria-label="${H.t("vGraph")}"><g class="g-links">`;
    links.forEach((l, i) => {
      const w = l.on ? 1.2 + (l.on / 100) * 9 : 1;
      svg += `<line class="gl${l.on ? " on" : ""}" data-li="${i}" stroke-width="${w.toFixed(1)}"/>`;
    });
    svg += `</g><g class="g-nodes">`;
    techIds.forEach(k => {
      const r = R("T" + k), pct = Math.round((act[k] / tot[k]) * 100);
      svg += `<g class="gn tech" data-id="T${k}" data-tip="${tip(`<b>${esc(H.TECH[k].name[L])}</b><br><span class="mono">${k}</span><br>${H.t("techActive")} ${S.year}: ${pct}%`)}">` +
        `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="7"/><text class="tcode" text-anchor="middle" dominant-baseline="central">${k}</text></g>`;
    });
    acts.forEach(a => {
      const l = H.hl(a);
      svg += `<g class="gn actn${ok.has(a.id) ? "" : " dim"}${a.id === S.sel ? " sel" : ""}" data-id="${a.id}" data-act="${a.id}" data-tip="${tip(actTip(a))}">` +
        `<circle r="15" class="lv${l}"/><text class="gdig lv${l}" text-anchor="middle" dominant-baseline="central">${l}</text><text class="glab" y="0" dominant-baseline="central">${esc(a.sh[L])}</text></g>`;
    });
    svg += "</g></svg>";
    root.innerHTML = `<div class="g-wrap">${svg}</div><p class="view-note">${H.t("hGraphTip")}</p>` +
      `<ul class="g-key">${techIds.map(k => `<li><span class="mono">${k}</span> ${esc(H.TECH[k].name[L])}</li>`).join("")}</ul>`;
    const el = root.querySelector("svg"), lineEls = el.querySelectorAll(".gl");
    const nodes = [...el.querySelectorAll(".gn")];
    const upd = () => {
      nodes.forEach(n => {
        const id = n.dataset.id, p = P[id];
        n.setAttribute("transform", `translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`);
        const lab = n.querySelector(".glab");
        if (lab) { const right = p.x < W - 130; lab.setAttribute("x", right ? 20 : -20); lab.setAttribute("text-anchor", right ? "start" : "end"); }
      });
      links.forEach((l, i) => { const A = P[l.a], B = P[l.k]; lineEls[i].setAttribute("x1", A.x); lineEls[i].setAttribute("y1", A.y); lineEls[i].setAttribute("x2", B.x); lineEls[i].setAttribute("y2", B.y); });
    };
    upd();
    // tech nodes: size set via rect geometry; labels for tech names are in the key list
    // hover highlight
    const light = id => {
      const nb = new Set([id]);
      links.forEach((l, i) => { const hit = l.a === id || l.k === id; lineEls[i].classList.toggle("hi", hit); if (hit) { nb.add(l.a); nb.add(l.k); } });
      nodes.forEach(n => n.classList.toggle("faded", !nb.has(n.dataset.id)));
    };
    const clear = () => { lineEls.forEach(x => x.classList.remove("hi")); nodes.forEach(n => n.classList.remove("faded")); };
    nodes.forEach(n => {
      n.addEventListener("pointerenter", () => light(n.dataset.id));
      n.addEventListener("pointerleave", clear);
      n.addEventListener("pointerdown", e => {
        const id = n.dataset.id, start = { x: e.clientX, y: e.clientY }; let moved = false;
        n.setPointerCapture(e.pointerId);
        const rect = el.getBoundingClientRect(), sc = W / rect.width;
        const mv = ev => {
          if (Math.abs(ev.clientX - start.x) + Math.abs(ev.clientY - start.y) > 4) moved = true;
          if (!moved) return;
          H.gfix = id;
          P[id].x = Math.max(20, Math.min(W - 20, (ev.clientX - rect.left) * sc)); P[id].y = Math.max(20, Math.min(Ht - 20, (ev.clientY - rect.top) * sc));
          relax(3); upd();
        };
        const up = () => { n.removeEventListener("pointermove", mv); n.removeEventListener("pointerup", up); H.gfix = null; if (moved) { n.dataset.dragged = "1"; setTimeout(() => delete n.dataset.dragged, 50); } };
        n.addEventListener("pointermove", mv); n.addEventListener("pointerup", up);
      });
    });
    // size tech nodes
    el.querySelectorAll(".gn.tech").forEach(n => {
      const r = R(n.dataset.id), rect = n.querySelector("rect");
      rect.setAttribute("x", -r); rect.setAttribute("y", -r); rect.setAttribute("width", 2 * r); rect.setAttribute("height", 2 * r);
    });
  };
})();
