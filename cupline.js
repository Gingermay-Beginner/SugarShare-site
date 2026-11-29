/* 并排两个杯子（分成两张 svg 画的）：从左杯杯口拉一条虚线到右杯同一高度（Terran 2026-11-29）。
   用法：容器里两张 svg 都带 data-lvl（杯口高度，viewBox 坐标）和 data-r（杯子右边 x），画完后调用 cupLine(容器)。 */
window.cupLine = function (box) {
  const draw = () => {
    const sv = [...box.querySelectorAll('svg[data-lvl]')];
    let ov = box.querySelector(':scope > svg.cupline');
    if (sv.length < 2) return;
    if (!ov) {
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      ov = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      ov.setAttribute('class', 'cupline'); ov.setAttribute('aria-hidden', 'true');
      ov.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible';
      box.appendChild(ov);
    }
    const br = box.getBoundingClientRect();
    const at = (el, x, y) => { const m = el.getScreenCTM(); if (!m) return null; const p = el.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m); return [q.x - br.left, q.y - br.top]; };
    const a = sv[0], b = sv[1], y = +a.dataset.lvl;
    const p = at(a, +a.dataset.r + 3, y), q = at(b, +b.dataset.r, y);
    if (!p || !q) return;
    ov.innerHTML = `<line x1="${p[0].toFixed(1)}" x2="${q[0].toFixed(1)}" y1="${p[1].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="var(--ink2)" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  };
  new ResizeObserver(draw).observe(box);
  window.addEventListener('resize', draw);
  requestAnimationFrame(draw);
};
/* 同一张 svg 里画的并排杯：虚线带 class="cldash"，画完后挪到最上层，压在右杯上面也看得见。 */
(function () {
  const lift = () => document.querySelectorAll('svg line.cldash').forEach(l => { const s = l.ownerSVGElement; if (s && s.lastElementChild !== l && !l.dataset.lifted) { l.dataset.lifted = 1; s.appendChild(l); } });
  const mo = new MutationObserver(lift);
  const start = () => { lift(); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
