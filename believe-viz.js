/* 「你不用判断价格，只用判断这三件事你信不信」：每件事下面放一个小图，配一个有数据的数。
   用法：<div class="bv" data-kind="grid" data-v="45" data-c="var(--ms)" data-cap="……"></div>
         <div class="bv" data-kind="pair" data-a="1540" data-b="3290" data-fa="$1,540 亿" data-fb="$3,290 亿"
              data-la="现在" data-lb="需要" data-cap="……" [data-neg="a|b|ab"] [data-c="右杯颜色"] [data-ca="左杯颜色"]></div>
   grid：10×10 方格，涂满 v 格（可带小数）。pair：两个同一比例的小杯子；neg 的杯子挂在水平线下面，杯口在线上。 */
(function () {
  const cup = (x, w, top, bot) => { const tp = w * .1, r = Math.min(4, (bot - top) / 2); return `M${x} ${top} L${x + w} ${top} L${x + w - tp} ${bot - r} Q${x + w - tp} ${bot} ${x + w - tp - r} ${bot} L${x + tp + r} ${bot} Q${x + tp} ${bot} ${x + tp} ${bot - r} Z`; };
  const grid = el => {
    const v = +el.dataset.v, c = el.dataset.c || 'var(--sugar)', s = 7, g = 2; let h = '';
    for (let i = 0; i < 100; i++) {
      const x = (i % 10) * (s + g), y = Math.floor(i / 10) * (s + g), f = Math.max(0, Math.min(1, v - i));
      h += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="1.5" fill="var(--surface2)"/>`;
      if (f > 0) h += `<rect x="${x}" y="${y}" width="${(s * f).toFixed(2)}" height="${s}" rx="1.5" fill="${c}"/>`;
    }
    return `<svg viewBox="0 0 88 88" width="72" height="72" aria-hidden="true">${h}</svg>`;
  };
  const pair = el => {
    const d = el.dataset, a = +d.a, b = +d.b, neg = d.neg || '', W = 132, H = 96, cw = 34, mx = Math.max(a, b);
    const anyNeg = neg.length > 0, anyPos = neg !== 'ab';
    const base = anyNeg && anyPos ? 52 : anyNeg ? 22 : H - 18, room = anyNeg && anyPos ? 30 : 58;
    let s = anyNeg ? `<line x1="8" x2="${W - 8}" y1="${base}" y2="${base}" stroke="var(--line)"/>` : '';
    if (!anyNeg) { const y0 = (base - Math.max(3, room * a / mx)).toFixed(1); s += `<line class="cldash" x1="${18 + cw + 3}" x2="${80 + cw}" y1="${y0}" y2="${y0}" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>`; }
    [['a', a, d.fa, d.la, d.ca || 'var(--surface2)', 18], ['b', b, d.fb, d.lb, d.c || 'var(--sugar)', 80]].forEach(([k, v, f, l, c, x]) => {
      const n = neg.includes(k), h = Math.max(3, room * v / mx), top = n ? base : base - h, bot = n ? base + h : base;
      s += `<path d="${cup(x, cw, top, bot)}" fill="${n ? 'var(--rose2)' : c}" stroke="var(--ink2)" stroke-width="1.2"/>`;
      s += `<line x1="${x - 3}" x2="${x + cw + 3}" y1="${top}" y2="${top}" stroke="var(--ink2)" stroke-width="2" stroke-linecap="round"/>`;
      s += `<text x="${x + cw / 2}" y="${n ? bot + 12 : top - 5}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${n ? 'var(--roseInk)' : 'var(--ink)'}">${f}</text>`;
      if (l) s += `<text x="${x + cw / 2}" y="${anyNeg && !anyPos ? 12 : H - 3}" text-anchor="middle" font-size="10.5" fill="var(--ink2)">${l}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${s}</svg>`;
  };
  const go = () => document.querySelectorAll('.bv').forEach(el => {
    if (el.dataset.done) return; el.dataset.done = 1;
    el.innerHTML = (el.dataset.kind === 'grid' ? grid(el) : pair(el)) + `<span class="tiny">${el.dataset.cap}</span>`;
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
