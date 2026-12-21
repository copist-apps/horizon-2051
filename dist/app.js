/* Horizon 2051: page wiring (controls, dynamics chart, detail drawer, export dialog). */
(function () {
  const S = H.S, esc = H.esc, $ = s => document.querySelector(s);
  const VIEWS = [["cards", "vCards", "hCards"], ["chain", "vChain", "hChain"], ["matrix", "vMatrix", "hMatrix"], ["sun", "vSun", "hSun"], ["tree", "vTree", "hTree"], ["graph", "vGraph", "hGraph"]];
  const D = { open: false }, IN = { open: true }, F = { open: false };
  const X = { open: false, fmt: "csv", scope: "sel", tasks: false };
  let timer = null;

  /* ---------- static text ---------- */
  function setStatic() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll("[data-i]").forEach(e => (e.textContent = H.t(e.dataset.i)));
    $("#q").placeholder = H.t("search");
    $("#q").setAttribute("aria-label", H.t("search"));
    document.querySelectorAll("#lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === S.lang)));
    document.querySelectorAll("#scen button").forEach(b => { b.textContent = H.t(b.dataset.scen); b.setAttribute("aria-pressed", String(b.dataset.scen === S.scen)); });
    $("#scen").title = H.t("scenHint");
    document.querySelectorAll("[data-ititle]").forEach(e => { e.title = H.t(e.dataset.ititle); e.setAttribute("aria-label", e.title); });
    document.querySelectorAll("#kind button").forEach(b => { b.textContent = H.t(b.dataset.kind); b.setAttribute("aria-pressed", String(b.dataset.kindv === S.kind)); });
  }

  /* ---------- toggling helper (solo / multi) ---------- */
  function toggleSet(set, id, all) {
    if (set.size === all.length) { set.clear(); set.add(id); }
    else if (set.has(id)) { set.delete(id); if (!set.size) all.forEach(x => set.add(x)); }
    else set.add(id);
  }

  /* ---------- legend, industries, tabs ---------- */
  function renderLegend() {
    const acts = H.visible(false), cnt = [0, 0, 0, 0];
    acts.forEach(a => cnt[H.hl(a)]++);
    $("#legend").innerHTML = H.LEVELS.map(l =>
      `<button class="lg lv-edge${l.n}" data-level="${l.n}" aria-pressed="${S.levels.has(l.n)}" title="${esc(H.t("legendTip") + ". " + H.x(l.mean))}">` +
      `${H.badge(l.n)}<span class="lg-t"><b>${esc(H.x(l.name))}</b><small>${cnt[l.n]} ${H.t("of")} ${acts.length}</small></span></button>`).join("");
  }
  function renderInds() {
    const all = H.INDUSTRIES.map(i => i.id);
    $("#cases").innerHTML = H.GROUPS.map(g => {
      const cs = H.CASES.filter(c => c.grp === g.id), only = S.cases.size === cs.length && cs.every(c => S.cases.has(c.id));
      return `<div class="grp"><button class="grp-l" data-grp="${g.id}" aria-pressed="${only}" title="${esc(H.t("grpTip"))}">${esc(H.x(g.name))}</button>` +
        cs.map(c => `<button class="chip" data-case="${c.id}" aria-pressed="${S.cases.has(c.id)}">${esc(H.x(c.sh))}</button>`).join("") + `</div>`;
    }).join("") +
      `<button class="chip ghost" data-case="*" ${S.cases.size === H.CASES.length ? "disabled" : ""}>${H.t("allInds")}</button>`;
    $("#inds").innerHTML = H.INDUSTRIES.filter(i => S.cases.has(i.case)).map(i =>
      `<button class="chip" data-ind="${i.id}" aria-pressed="${S.inds.has(i.id)}">${esc(H.x(i.sh))}<span class="mono">${i.naics}</span></button>`).join("") +
      `<button class="chip ghost" data-ind="*" ${S.inds.size === all.length ? "disabled" : ""}>${H.t("allInds")}</button>`;
    $("#reset").hidden = !H.filtersOn();
    $("#reset").textContent = H.t("reset");
    renderFilterBox();
  }
  /* compact by default: search only; filters that are on stay named under it */
  function renderFilterBox() {
    const on = [], add = (k, v) => on.push(`<span><small>${H.t(k)}:</small> ${esc(v)}</span>`);
    const names = (all, set) => { const p = all.filter(i => set.has(i.id)); return p.length > 2 ? `${p.length} ${H.t("of")} ${all.length}` : p.map(i => H.x(i.sh)).join(", "); };
    if (S.cases.size < H.CASES.length) {
      const g = H.GROUPS.find(g => { const cs = H.CASES.filter(c => c.grp === g.id); return cs.length === S.cases.size && cs.every(c => S.cases.has(c.id)); });
      add("branch", g ? H.x(g.name) : names(H.CASES, S.cases));
    }
    if (S.inds.size < H.INDUSTRIES.length) add("inds", names(H.INDUSTRIES, S.inds));
    if (S.kind !== "all") add("kind", H.t(S.kind === "compute" ? "kCompute" : "kEmb"));
    $("#fmore").hidden = !F.open;
    $("#ftoggle").setAttribute("aria-expanded", String(F.open));
    $("#fsum").hidden = F.open || !on.length;
    $("#fsum").innerHTML = on.join("");
  }
  function renderTabs() {
    const tab = (cur, attr) => VIEWS.map(([id, n]) => `<button role="tab" class="tab" ${attr}="${id}" aria-selected="${cur === id}">${H.t(n)}</button>`).join("");
    $("#tabs").innerHTML = (S.compare ? `<span class="side-lbl">${H.t("left")}</span>` : "") + tab(S.view, "data-view");
    $("#vhint").textContent = H.t(VIEWS.find(v => v[0] === S.view)[2]);
    const t2 = $("#tabs2");
    t2.hidden = !S.compare;
    t2.innerHTML = S.compare ? `<span class="side-lbl">${H.t("right")}</span>` + tab(S.view2, "data-view2") : "";
  }

  /* ---------- dynamics chart ---------- */
  let pts = [];
  function renderDyn() {
    const acts = H.visible(false), n = acts.length || 1, Wd = 260, Hd = 100;
    pts = [];
    for (let y = H.Y0; y <= H.Y1; y++) {
      const s = [0, 0, 0, 0];
      acts.forEach(a => H.shares(a, y).forEach((v, i) => (s[i] += v / n)));
      pts.push(s);
    }
    let svg = "";
    for (let k = 0; k < 4; k++) {
      let top = "", bot = [];
      pts.forEach((s, i) => {
        const x = (i / (pts.length - 1)) * Wd, below = s.slice(0, k).reduce((a, b) => a + b, 0), above = below + s[k];
        top += `${i ? "L" : "M"}${x.toFixed(1)},${(Hd - above).toFixed(2)}`;
        bot.push(`L${x.toFixed(1)},${(Hd - below).toFixed(2)}`);
      });
      svg += `<path class="dl lv${k}" d="${top}${bot.reverse().join("")}Z"/>`;
    }
    $("#dchart").innerHTML = `<div class="dc-y"><span>100%</span><span>50%</span><span>0%</span></div>` +
      `<div class="dc" id="dc"><svg viewBox="0 0 ${Wd} ${Hd}" preserveAspectRatio="none" role="img" aria-label="${esc(H.t("dyn"))}">${svg}</svg>` +
      `<span class="dcur"></span><span class="dc-flag"></span></div>` +
      `<div class="dc-x">${H.MILESTONES.map(y => `<span>${y}</span>`).join("")}</div>`;
  }
  function renderDynYear() {
    const cur = pts[S.year - H.Y0], ai = Math.round(H.aiShare(cur)), line = $("#dchart .dcur"), flag = $("#dchart .dc-flag");
    const put = (y, ms) => {
      const left = ((y - H.Y0) / (H.Y1 - H.Y0)) * 100 + "%";
      line.style.transition = flag.style.transition = ms ? `left ${ms}ms linear` : "none";
      line.style.left = left;
      flag.style.left = `clamp(23px, ${left}, calc(100% - 23px))`; /* the label stays whole at both ends */
    };
    /* while playing, the marker glides from this year to the next and arrives when the year changes */
    const glide = timer && !calm && S.year < H.Y1 && (!auto || rewound), rest = Math.max(0, Math.min(STEP, due - performance.now()));
    put(glide ? S.year + 1 - rest / STEP : S.year, 0);
    if (glide) { void line.offsetWidth; put(S.year + 1, rest); }
    flag.textContent = S.year;
    $("#dsum").innerHTML = `<div class="ds-head"><b>${S.year}</b> · ${H.t("aiTakes")} <b>${ai}%</b> ${H.t("time")}<small title="${esc(H.t("aiHint"))}"> ⓘ</small></div>` +
      H.LEVELS.map(l => `<div class="ds-row">${H.badge(l.n, "sm")}<span>${esc(H.x(l.name))}</span><b>${Math.round(cur[l.n])}%</b></div>`).join("");
  }

  /* ---------- views ---------- */
  function renderViews() {
    H.resetTips();
    const panes = $("#panes");
    panes.className = "panes" + (S.compare ? " two" : "");
    /* the frames stay in place: the constellations update themselves inside instead of being redrawn */
    if (panes.children.length !== (S.compare ? 2 : 1)) panes.innerHTML = `<div class="pane" id="p1"></div>` + (S.compare ? `<div class="pane" id="p2"></div>` : "");
    H.views[S.view]($("#p1"));
    if (S.compare) H.views[S.view2]($("#p2"));
  }

  /* ---------- drawer ---------- */
  function calText(c) {
    const ru = H.li() === 0, sw = c.sec === "sw", where = sw ? (ru ? "разработчики ПО" : "software developers") : "NAICS " + c.sec;
    const src = sw ? "Stack Overflow 2025" : "Census BTOS";
    if (!S.cal) return ru ? "Поправка выключена: показаны исходные оценки." : "Adjustment is off: original estimates are shown.";
    const use = ru ? `Использование ИИ ≈ ${String(c.rate).replace(".", ",")}% (${where}, ${src}).` : `AI use ≈ ${c.rate}% (${where}, ${src}).`;
    const p = c[S.scen], pace = H.CAL.pace[S.scen];
    if (!p.lag) return use + (ru ? " Сдвига нет." : " No delay.");
    return use + (ru ? ` Задачи с ИИ-вычислениями получают уровень 1 не раньше ${p.enter} года (темп: ${H.t(S.scen).toLowerCase()}, ${pace} п. в год).` : ` Tasks driven by AI compute reach level 1 no earlier than ${p.enter} (pace: ${H.t(S.scen).toLowerCase()}, ${pace} points a year).`);
  }
  function renderDrawer() {
    const dr = $("#drawer"), a = S.sel && H.byId[S.sel];
    $("#layout").classList.toggle("has-drawer", !!a);
    dr.hidden = !a;
    if (!a) { dr.innerHTML = ""; return; }
    const L = H.li(), s = H.shares(a, S.year), l = H.headline(s), ind = H.indById[a.ind];
    const flow = tl => tl.map((p, i) => (i ? `<span class="arrow">→</span>` : "") + `<span class="step">${H.badge(p.level, "sm")}${i ? `<small>${p.year}</small>` : `<small>2026</small>`}</span>`).join("");
    dr.innerHTML = `<div class="dr-in"><button class="x" data-close="1" aria-label="${H.t("drClose")}">×</button>` +
      `<p class="dr-ind">${esc(ind.name[L])} · NAICS ${ind.naics}${a.extra ? ` · <em class="tag">${H.t("extraTag")}</em>` : ""}</p>` +
      `<h2>${esc(a.name[L])}</h2>` +
      `<div class="dr-now">${H.badge(l, "lg")}<div><b>${esc(H.lname(l))}</b><span>${S.year} · ${H.t("aiTakes")} ${Math.round(H.aiShare(s))}%</span></div></div>` +
      `<p class="dr-desc">${esc(a.desc[L])}</p>` +
      (ind.cal ? `<p class="dr-cal"><b>${H.t("drCal")}.</b> ${esc(calText(ind.cal))}</p>` : "") +
      `<dl class="codes"><dt>${H.t("drCodes")}</dt><dd class="mono">NAICS ${esc(a.naics)}</dd><dd class="mono">SOC ${esc(a.soc)}</dd></dl>` +
      `<h3>${H.t("drPath")}</h3>${H.strip(y => H.hl(a, y), S.year)}<div class="strip-cap"><span>2026</span><span>2051</span></div><div class="flow-steps">${flow(H.hlTimeline(a))}</div>` +
      `<h3>${H.t("drShare")}</h3>${H.bar(s, true)}<ul class="shares">${H.LEVELS.map(x => `<li>${H.badge(x.n, "sm")} ${esc(H.x(x.name))} <b>${Math.round(s[x.n])}%</b></li>`).join("")}</ul>` +
      `<h3>${H.t("drTasks")}</h3><ul class="dtasks">${a.tasks.map(t => {
        const tl = H.levelAt(t, S.year);
        return `<li><div class="dt-top">${H.badge(tl, "sm")}<span class="dt-name">${esc(t.name[L])}</span></div>` +
          `<div class="dt-meta"><span>${H.TYPES[t.type][L]}</span><span>${t.w}% ${H.t("time")}</span>${t.tech.map(k => `<span class="tech mono" title="${esc(H.TECH[k].name[L])}">${k}</span>`).join("")}</div>` +
          H.strip(y => H.levelAt(t, y), S.year) + `<div class="flow-steps tiny">${flow(H.taskTimeline(t))}</div></li>`;
      }).join("")}</ul>` +
      `<h3>${H.t("drEx")}</h3><p>${esc(a.ex[L])}</p>` +
      `<h3>${H.t("drRoles")}</h3><p>${esc(a.roles[L])}</p>` +
      (a.note ? `<h3>${H.t("drNote")}</h3><p>${esc(a.note[L])}</p>` : "") +
      `<h3>${H.t("drCopy")}</h3><div class="copyrow"><button class="btn" data-copy="md">Markdown</button><button class="btn" data-copy="csv">CSV</button><button class="btn" data-copy="mmc">Mermaid</button></div></div>`;
  }

  /* ---------- export dialog ---------- */
  function exportActs() { return X.scope === "sel" ? H.visible(true) : H.ACTS; }
  function exportText() {
    const f = H.exp.FORMATS.find(x => x.id === X.fmt);
    return f.f(exportActs(), { tasks: X.tasks });
  }
  function renderExport() {
    const m = $("#modal");
    m.hidden = !X.open;
    if (!X.open) return;
    const f = H.exp.FORMATS.find(x => x.id === X.fmt), acts = exportActs();
    $("#xtabs").innerHTML = H.exp.FORMATS.map(x => `<button role="tab" class="tab" data-fmt="${x.id}" aria-selected="${x.id === X.fmt}">${H.t(x.n)}</button>`).join("");
    $("#xuse").textContent = H.t(f.u);
    $("#xscope").innerHTML = `<label class="chk"><input type="radio" name="xs" value="sel"${X.scope === "sel" ? " checked" : ""}> ${H.t("scopeSel")} (${H.visible(true).length})</label>` +
      `<label class="chk"><input type="radio" name="xs" value="all"${X.scope === "all" ? " checked" : ""}> ${H.t("scopeAll")} (${H.ACTS.length})</label>` +
      `<label class="chk"><input type="checkbox" id="xtasks"${X.tasks ? " checked" : ""}> ${H.t("withTasks")}</label>`;
    const txt = acts.length ? exportText() : "";
    $("#xtext").value = txt;
    $("#xmeta").textContent = `${txt.split("\n").length} ${S.lang === "ru" ? "строк" : "lines"} · ${txt.length} ${S.lang === "ru" ? "символов" : "chars"}`;
    $("#xdl").hidden = window.self !== window.top;
  }
  function renderIntro() { $("#imodal").hidden = !IN.open; }
  function calTable() {
    const ru = H.li() === 0, rows = Object.keys(H.BTOS).map(sec => {
      const v = H.BTOS[sec], vals = v.filter(x => x != null), rate = vals.reduce((p, c) => p + c, 0) / vals.length;
      const ent = Object.keys(H.CAL.pace).map(sc => [sc, H.CAL.from + H.calLag(rate, sc)]), ex = H.BTOS_EXACT[sec] || [false, false];
      const inds = H.INDUSTRIES.filter(i => i.cal.sec === sec).map(i => H.x(i.sh));
      return { sec, v, rate, ent, ex, inds };
    }).sort((p, q) => q.rate - p.rate);
    const n = (x, exact) => x == null ? "—" : (exact ? "" : "≈ ") + String(x).replace(".", ru ? "," : ".");
    const head = ru ? ["Сектор (NAICS)", "Фирмы, %", "Занятые, %", "Среднее, %", "С года: медл.", "базовый", "быстрый", "Наши отрасли"] : ["Sector (NAICS)", "Firms, %", "Employment, %", "Mean, %", "From: slow", "base", "fast", "Our branches"];
    const body = rows.map(r => `<tr><td>${esc(H.x(H.BTOS_NAMES[r.sec]))}${r.sec === "sw" ? "" : ` <span class="mono">${esc(r.sec)}</span>`}</td><td>${n(r.v[0], r.ex[0])}</td><td>${n(r.v[1], r.ex[1])}</td>` +
      `<td>${String(Math.round(r.rate * 10) / 10).replace(".", ru ? "," : ".")}</td>${r.ent.map(([sc, y]) => `<td${sc === S.scen ? ' class="cur"' : ""}>${y}</td>`).join("")}<td class="tl">${esc(r.inds.join(", "))}</td></tr>`).join("");
    const cap = ru ? "Значения со знаком ≈ считаны с рисунка работы, остальные названы в её тексте. Для ПО это доля участников опроса, которые уже используют ИИ (сумма трёх ответов), а не доля фирм. «С года» это год, когда в секторе начинается уровень 1: 2026 + округлённое (50 − среднее) / темп, где темп 3, 6 или 12 пунктов в год, но не раньше 2027 года, если сектор ниже 50%. Выделен выбранный сценарий." : "Values marked ≈ are read off the paper's figure; the others are quoted in its text. For software it is the share of survey respondents who already use AI (three answers added up), not of firms. “From” is the year level 1 starts in the sector: 2026 + rounded (50 − mean) / pace, with a pace of 3, 6 or 12 points a year, and no earlier than 2027 while the sector is below 50%. The chosen scenario is in bold.";
    return `<div class="dis-tbl"><table><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div><p class="dis-cap">${esc(cap)}</p>`;
  }
  function renderDis() {
    const m = $("#dmodal");
    m.hidden = !D.open;
    if (!D.open) return;
    $("#dbody").innerHTML = H.DIS.map(s => `<section><h3>${esc(H.x(s.h))}</h3><p>${esc(H.x(s.p))}</p>` +
      (s.cal ? calTable() : "") + (s.links ? `<ul class="dis-links">${s.links.map(k => `<li><a href="${esc(k.u)}" target="_blank" rel="noopener noreferrer">${esc(H.x(k.t))}</a>${H.x(k.n) ? ` <span>${esc(H.x(k.n))}</span>` : ""}</li>`).join("")}</ul>` : "") + `</section>`).join("");
  }
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  /* ---------- main render ---------- */
  function renderPlay() {
    H.playing = !!timer;
    $("#play").textContent = timer ? "❚❚ " + H.t("stop") : "▶ " + H.t("play");
    $("#play").setAttribute("aria-pressed", String(!!timer));
    $("#dsum").setAttribute("aria-live", timer ? "off" : "polite"); /* no announcement at every step */
  }
  /* only what depends on the year: a play step */
  function renderYear() {
    $("#year").value = S.year;
    $("#yout").textContent = S.year;
    $("#tip").hidden = true;
    renderPlay(); renderLegend(); renderDynYear(); renderViews(); renderDrawer();
  }
  /* everything: the page was changed by hand, so passive play is over */
  function render(keepPassive) {
    if (keepPassive !== true) endPassive();
    document.body.classList.toggle("pat", S.patterns);
    setStatic();
    renderInds(); renderTabs(); renderDyn(); renderYear(); renderExport(); renderDis(); renderIntro();
    $("#patterns").checked = S.patterns;
  }
  H.render = render;

  /* ---------- play ---------- */
  /* Passive play: one run from the first year, started when the dynamics chart scrolls into view.
     Any change made by hand ends it for good (see render); scrolling away, a dialog, a hidden tab,
     a tooltip or keyboard focus on the map only hold it. Not started when reduced motion is requested. */
  const STEP = 5000, SOON = 500; /* ms per year; ms before the passive run starts or a held one is checked again */
  const calm = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let passive = !calm, auto = false, rewound = false, due = 0;
  function next(ms) { clearTimeout(timer); due = performance.now() + ms; timer = setTimeout(step, ms); }
  function startPlay(isAuto) { auto = isAuto; next(auto && !rewound ? SOON : STEP); }
  function stopPlay() { clearTimeout(timer); timer = null; auto = false; }
  function endPassive() { passive = false; if (auto) stopPlay(); }
  function held() {
    const f = document.activeElement;
    return document.hidden || IN.open || D.open || X.open || !$("#tip").hidden || !!(f && f.matches(":focus-visible") && f.closest("#panes, #legend"));
  }
  function step() {
    if (auto && held()) { next(SOON); return; }
    if (auto && !rewound) { rewound = true; S.year = H.Y0; }
    else if (S.year < H.Y1) S.year++;
    if (S.year < H.Y1) next(STEP);
    else { if (auto) passive = false; stopPlay(); }
    renderYear();
  }
  function togglePlay() {
    if (timer) { stopPlay(); render(); return; }
    if (S.year >= H.Y1) S.year = H.Y0;
    startPlay(false); render();
  }
  function watchChart() {
    if (!passive || !window.IntersectionObserver) return;
    new IntersectionObserver((es, io) => {
      if (!passive) { io.disconnect(); return; }
      const seen = es[es.length - 1].intersectionRatio >= .6;
      if (seen && !timer) { startPlay(true); renderPlay(); renderDynYear(); }
      else if (!seen && auto) { stopPlay(); renderPlay(); renderDynYear(); }
    }, { threshold: .6 }).observe($("#dchart"));
  }

  /* ---------- events ---------- */
  document.addEventListener("click", e => {
    const t = e.target;
    const g = t.closest(".gn");
    if (g && g.dataset.dragged) return;
    let el;
    if ((el = t.closest("[data-act]"))) { S.sel = S.sel === el.dataset.act && !t.closest("#drawer") ? S.sel : el.dataset.act; render(); return; }
    if ((el = t.closest("[data-close]"))) { S.sel = null; render(); return; }
    if ((el = t.closest("[data-level]"))) { toggleSet(S.levels, +el.dataset.level, [0, 1, 2, 3]); render(); return; }
    if ((el = t.closest("[data-grp]"))) {
      const ids = H.CASES.filter(c => c.grp === el.dataset.grp).map(c => c.id);
      const same = S.cases.size === ids.length && ids.every(i => S.cases.has(i));
      S.cases = new Set(same ? H.CASES.map(c => c.id) : ids);
      render(); return;
    }
    if ((el = t.closest("[data-case]"))) {
      const all = H.CASES.map(c => c.id);
      if (el.dataset.case === "*") all.forEach(c => S.cases.add(c)); else toggleSet(S.cases, el.dataset.case, all);
      render(); return;
    }
    if ((el = t.closest("[data-ind]"))) {
      const all = H.INDUSTRIES.map(i => i.id);
      if (el.dataset.ind === "*") all.forEach(i => S.inds.add(i)); else toggleSet(S.inds, el.dataset.ind, all);
      render(); return;
    }
    if ((el = t.closest("[data-view]"))) { S.view = el.dataset.view; render(); return; }
    if ((el = t.closest("[data-view2]"))) { S.view2 = el.dataset.view2; render(); return; }
    if ((el = t.closest("[data-scen]"))) { S.scen = el.dataset.scen; render(); return; }
    if ((el = t.closest("[data-kindv]"))) { S.kind = el.dataset.kindv; render(); return; }
    if ((el = t.closest("[data-lang]"))) { S.lang = el.dataset.lang; H.syncLangUrl(S.lang); render(true); return; }
    if ((el = t.closest("[data-ms]"))) { S.year = +el.dataset.ms; stopPlay(); render(); return; }
    if (t.closest("#play")) { togglePlay(); return; }
    if (t.closest("#ftoggle")) { F.open = !F.open; renderFilterBox(); return; }
    if (t.closest("#reset")) { S.cases = new Set(H.CASES.map(c => c.id)); S.levels = new Set([0, 1, 2, 3]); S.inds = new Set(H.INDUSTRIES.map(i => i.id)); S.kind = "all"; S.q = ""; S.extras = true; $("#q").value = ""; render(); return; }
    if (t.closest("#open-export")) { X.open = true; renderExport(); $("#xtext").focus(); return; }
    if (t.closest("#intro-dis")) { IN.open = false; D.open = true; renderIntro(); renderDis(); $("#dmodal .x").focus(); return; }
    if (t.closest("[data-iclose]") || t.id === "imodal") { IN.open = false; renderIntro(); return; }
    if (t.closest("#open-dis")) { D.open = true; renderDis(); $("#dmodal .x").focus(); return; }
    if (t.closest("[data-dclose]") || t.id === "dmodal") { D.open = false; renderDis(); return; }
    if (t.closest("[data-xclose]")) { X.open = false; renderExport(); return; }
    if ((el = t.closest("[data-fmt]"))) { X.fmt = el.dataset.fmt; renderExport(); return; }
    if (t.closest("#xcopy")) { copyOut(exportText()); return; }
    if (t.closest("#xdl")) { download(); return; }
    if ((el = t.closest("[data-copy]"))) {
      const a = H.byId[S.sel], map = { md: H.exp.md, csv: H.exp.csv, mmc: H.exp.mmChain };
      copyOut(map[el.dataset.copy]([a], { tasks: true })); return;
    }
  });
  async function copyOut(txt) {
    const ok = await H.copyText(txt);
    if (!ok && X.open) { const ta = $("#xtext"); ta.focus(); ta.select(); }
    toast(ok ? H.t("copied") : H.t("copyFail"));
  }
  function download() {
    const f = H.exp.FORMATS.find(x => x.id === X.fmt);
    const blob = new Blob([f.id === "csv" ? "﻿" + exportText() : exportText()], { type: f.mime + ";charset=utf-8" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `horizon-2051-${f.id}.${f.ext}`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.id === "year") { S.year = +t.value; stopPlay(); render(); }
    else if (t.id === "q") { S.q = t.value; clearTimeout(input.t); input.t = setTimeout(render, 120); }
  });
  const input = {};
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.id === "patterns") S.patterns = t.checked;
    else if (t.dataset.ctl === "sort") S.sort = t.value;
    else if (t.dataset.ctl === "expand") S.expand = t.checked;
    else if (t.name === "xs") { X.scope = t.value; renderExport(); return; }
    else if (t.id === "xtasks") { X.tasks = t.checked; renderExport(); return; }
    else return;
    render();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (IN.open) { IN.open = false; renderIntro(); } else if (D.open) { D.open = false; renderDis(); } else if (X.open) { X.open = false; renderExport(); } else if (S.sel) { S.sel = null; render(); }
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("tr.row")) { e.preventDefault(); S.sel = e.target.dataset.act; render(); }
  });
  // dynamics chart scrubbing
  let scrub = false;
  const setFromPointer = e => {
    const r = $("#dc").getBoundingClientRect();
    S.year = Math.max(H.Y0, Math.min(H.Y1, Math.round(H.Y0 + ((e.clientX - r.left) / r.width) * (H.Y1 - H.Y0))));
    stopPlay(); render();
  };
  document.addEventListener("pointerdown", e => { if (e.target.closest("#dc")) { scrub = true; setFromPointer(e); } });
  document.addEventListener("pointermove", e => { if (scrub) setFromPointer(e); });
  document.addEventListener("pointerup", () => (scrub = false));
  // tooltip: black bubble with an arrow; also replaces native title tooltips
  const tipEl = $("#tip");
  tipEl.setAttribute("role", "tooltip");
  let tipFor = null, tipBig = false;
  const tipText = el => {
    if (el.hasAttribute("title")) { el.dataset.tt = el.getAttribute("title"); el.removeAttribute("title"); }
    if (el.dataset.tip) return H.tipMap[el.dataset.tip] || "";
    return el.dataset.tt ? esc(el.dataset.tt) : "";
  };
  const placeTip = (cx, cy) => {
    if (!tipFor || !tipFor.isConnected) { tipEl.hidden = true; return; }
    const r = tipFor.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    const ax = tipBig ? cx : r.left + r.width / 2;
    const up = (tipBig ? cy : r.top) - h - (tipBig ? 14 : 10);
    const place = up >= 8 ? "top" : "bottom";
    const y = place === "top" ? up : (tipBig ? cy + 24 : r.bottom + 10);
    const x = Math.min(Math.max(8, ax - w / 2), Math.max(8, innerWidth - w - 8));
    tipEl.dataset.place = place;
    tipEl.style.setProperty("--ax", Math.min(Math.max(14, ax - x), Math.max(14, w - 14)) + "px");
    tipEl.style.left = x + "px"; tipEl.style.top = Math.max(8, y) + "px";
  };
  const showTip = (el, cx, cy) => {
    const html = tipText(el);
    if (!html) return;
    tipFor = el;
    const r = el.getBoundingClientRect();
    tipBig = el instanceof SVGElement || r.width > 360 || r.height > 110;
    tipEl.innerHTML = `<i class="tip-arrow"></i><span class="tip-c">${html}</span>`;
    tipEl.hidden = false;
    placeTip(cx, cy);
  };
  const tipTarget = n => n && n.closest ? n.closest("[data-tip], [title], [data-tt]") : null;
  document.addEventListener("pointerover", e => {
    const el = tipTarget(e.target);
    if (!el || e.pointerType === "touch") return;
    showTip(el, e.clientX, e.clientY);
  });
  document.addEventListener("pointermove", e => { if (!tipEl.hidden && tipBig) placeTip(e.clientX, e.clientY); });
  document.addEventListener("pointerout", e => {
    const el = tipTarget(e.target);
    if (el && !(e.relatedTarget && tipTarget(e.relatedTarget) === el)) { tipEl.hidden = true; tipFor = null; }
  });
  document.addEventListener("focusin", e => {
    const el = tipTarget(e.target);
    if (!el || !el.matches(":focus-visible")) return;
    const r = el.getBoundingClientRect(); showTip(el, r.left + r.width / 2, r.top);
  });
  document.addEventListener("focusout", () => { tipEl.hidden = true; tipFor = null; });
  addEventListener("scroll", () => { tipEl.hidden = true; tipFor = null; }, { passive: true });
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (S.view === "tree" || (S.compare && S.view2 === "tree")) renderViews(); }, 200); });

  // static milestone ticks
  $("#ticks").innerHTML = H.MILESTONES.map(y => `<button data-ms="${y}" style="left:${((y - H.Y0) / (H.Y1 - H.Y0)) * 100}%">${y}</button>`).join("");
  $("#year").min = H.Y0; $("#year").max = H.Y1;
  render(true);
  watchChart();
  $("#intro-dis").focus();
  window.__ready = true;
})();
