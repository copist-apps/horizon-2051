/* Draws og/by-industry.html: the year each chain reaches half of working hours, for the three paces.
   Run from the repository root: node og/by-industry.js, then take a 1200x675 screenshot of the HTML. */
const vm = require("vm"), fs = require("fs");
const x = { location: { search: "", href: "http://x/" }, navigator: { languages: ["en"] }, history: {}, URL, URLSearchParams,
  document: { addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; } } };
x.window = x; vm.createContext(x);
for (const f of ["data.js", "core.js"]) vm.runInContext(fs.readFileSync(f, "utf8"), x);
const H = x.H, S = H.S;
const share = (id, y) => {
  const A = H.ACTS.filter(a => a.case === id), h = [0, 0, 0, 0];
  A.forEach(a => H.shares(a, y).forEach((v, i) => (h[i] += v / A.length)));
  return H.aiShare(h);
};
const half = (id, sc) => { S.scen = sc; for (let y = H.Y0; y <= H.Y1; y++) if (share(id, y) >= 50) return y; throw new Error(id + " never reaches half: " + sc); };
const rows = H.CASES.map(c => ({ n: c.sh[1], slow: half(c.id, "slow"), base: half(c.id, "base"), fast: half(c.id, "fast") }))
  .sort((a, b) => a.base - b.base || a.slow - b.slow || a.fast - b.fast);
console.log(rows.map(r => [r.n, r.fast, r.base, r.slow].join(" ")).join("\n"));
const X0 = 330, X1 = 1130, Y = 168, R = 35, px = y => X0 + (y - 2026) / 20 * (X1 - X0), end = Y + R * (rows.length - 1);
let g = "";
for (let y = 2026; y <= 2046; y += 4) g += `<line x1="${px(y)}" x2="${px(y)}" y1="${Y - 20}" y2="${end + 18}" stroke="#E3E6EA"/><text x="${px(y)}" y="${end + 42}" class="ax" text-anchor="middle">${y}</text>`;
rows.forEach((r, i) => {
  const y = Y + i * R;
  g += `<text x="${X0 - 36}" y="${y + 6}" class="n" text-anchor="end">${r.n}</text>
<line x1="${px(r.fast)}" x2="${px(r.slow)}" y1="${y}" y2="${y}" stroke="#CDB9F7" stroke-width="8" stroke-linecap="round"/>
<circle cx="${px(r.base)}" cy="${y}" r="9" fill="#7B3FE4" stroke="#fff" stroke-width="2"/>
<text x="${px(r.base)}" y="${y - 13}" class="b" text-anchor="middle">${r.base}</text>
<text x="${px(r.slow) + 13}" y="${y + 5}" class="s">${r.slow}</text>
${r.fast < r.base ? `<text x="${px(r.fast) - 13}" y="${y + 5}" class="s" text-anchor="end">${r.fast}</text>` : ""}`;
});
fs.writeFileSync("og/by-industry.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="../dist/fonts.css"><style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:675px;background:#fff;font-family:Onest,sans-serif;color:#16181C;overflow:hidden;position:relative}
h1{position:absolute;left:48px;top:32px;font-size:38px;font-weight:700;letter-spacing:-.02em}
.key{position:absolute;left:48px;top:88px;font-size:20px;color:#4A525C;display:flex;align-items:center;gap:10px}
.key i{display:inline-block}.d{width:16px;height:16px;border-radius:50%;background:#7B3FE4}.l{width:44px;height:8px;border-radius:4px;background:#CDB9F7;margin-left:16px}
svg{position:absolute;left:0;top:0}.n,.b,.s{paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}.n{font:500 19px Onest}.b{font:700 15px Onest;fill:#16181C}.s{font:500 14px Onest;fill:#5B6470}.ax{font:400 16px 'IBM Plex Mono';fill:#5B6470}
.foot{position:absolute;left:48px;right:48px;bottom:22px;font-size:16px;line-height:1.4;color:#5B6470;display:flex;justify-content:space-between;align-items:flex-end}
</style></head><body><h1>When do AI and machines take half of the working hours?</h1>
<div class="key"><i class="d"></i>base pace of AI adoption <i class="l"></i>from fast to slow pace</div>
<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">${g}</svg>
<div class="foot"><span>AI-suggested dates, not a forecast. 2026 start adjusted to US Census survey data.<br>Rough index: augmentation counts as 20% of hours, partial automation 65%, full replacement 95%.</span><span>Horizon 2051</span></div>
</body></html>`);
