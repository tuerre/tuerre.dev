// Replaces native text selection with a hand-painted marker. Adds html.fx-sel; layer CSS in custom.css (.fx-sel-layer).
export function mountSelectionHighlighter(): () => void {
  const root = document.documentElement;
  root.classList.add('fx-sel');
  const layer = document.createElement('div');
  layer.className = 'fx-sel-layer pointer-events-none';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  let raf = 0;
  const f = (n: number) => n.toFixed(1);

  function blob(w: number, h: number, seed: number) {
    let s = seed;
    const rnd = () => (s = (9301 * s + 49297) % 233280) / 233280;
    const pts: string[] = [];
    const tilt = (rnd() - 0.5) * Math.min(3, 0.08 * h);
    for (let i = 0; i <= 7; i++) { const u = i / 7; pts.push(`${f(u * w)},${f(0.08 * h + rnd() * h * 0.08 - tilt * u)}`); }
    for (let i = 0; i <= 4; i++) pts.push(`${f(w + 2 + 6 * rnd() - 1.5 * i)},${f(h * (0.2 + 0.17 * i))}`);
    for (let i = 7; i >= 0; i--) { const u = i / 7; pts.push(`${f(u * w)},${f(0.86 * h + rnd() * h * 0.1 + tilt * u)}`); }
    for (let i = 4; i >= 0; i--) pts.push(`${f(-2 - 4 * rnd() + 0.6 * i)},${f(h * (0.18 + 0.17 * i))}`);
    const count = 2 + Math.floor(3 * rnd());
    const streaks = Array.from({ length: count }, () => ({ y: h * (0.15 + 0.7 * rnd()), x: w * (0.55 + 0.35 * rnd()), l: 6 + rnd() * Math.min(40, 0.3 * w) }));
    return { d: `M${pts.join('L')}Z`, streaks };
  }

  const update = () => {
    raf = 0;
    const sel = getSelection();
    const anchor = sel?.anchorNode instanceof Element ? sel.anchorNode : sel?.anchorNode?.parentElement;
    if (!sel || sel.isCollapsed || !sel.rangeCount || anchor?.closest('input, textarea, [contenteditable]')) { layer.innerHTML = ''; return; }
    const rects: DOMRect[] = [];
    for (let i = 0; i < sel.rangeCount; i++) {
      const range = sel.getRangeAt(i), common = range.commonAncestorContainer, probe = document.createRange();
      const add = (node: Node) => {
        probe.setStart(node, node === range.startContainer ? range.startOffset : 0);
        probe.setEnd(node, node === range.endContainer ? range.endOffset : node.textContent?.length || 0);
        for (const r of Array.from(probe.getClientRects())) if (r.width > 1.5 && r.height > 4 && r.height < 96) rects.push(r);
      };
      if (common.nodeType === Node.TEXT_NODE) add(common);
      else {
        const walker = document.createTreeWalker(common, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(), n = 0; node && n < 3000; node = walker.nextNode(), n++)
          if ((node.textContent || '').trim() && range.intersectsNode(node)) add(node);
      }
    }
    rects.sort((a, b) => a.top - b.top || a.left - b.left);
    const lines: { l: number; r: number; t: number; b: number }[] = [];
    for (const r of rects) {
      const mid = (r.top + r.bottom) / 2;
      const line = lines.find((q) => mid > q.t && mid < q.b && r.left < q.r + 24 && r.right > q.l - 24);
      if (line) { line.l = Math.min(line.l, r.left); line.r = Math.max(line.r, r.right); line.t = Math.min(line.t, r.top); line.b = Math.max(line.b, r.bottom); }
      else lines.push({ l: r.left, r: r.right, t: r.top, b: r.bottom });
    }
    layer.innerHTML = lines.map((q, i) => {
      const w = q.r - q.l + 6, h = 0.94 * (q.b - q.t), { d, streaks } = blob(w, h, 131 * i + 7);
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="left:${q.l + scrollX - 3}px;top:${q.t + scrollY + 0.04 * (q.b - q.t)}px">
<path d="${d}" fill="var(--lily)" fill-opacity="0.88"/>${streaks.map((s, j) =>
`<rect x="${s.x}" y="${s.y}" width="${w - s.x + 1}" height="0.9" fill="#000" fill-opacity="0.4"/><rect x="${w - 1 + 2 * j}" y="${s.y}" width="${0.4 * s.l}" height="1" fill="var(--lily)" fill-opacity="0.5"/>`).join('')}</svg>`;
    }).join('');
  };
  const schedule = () => { raf ||= requestAnimationFrame(update); };
  document.addEventListener('selectionchange', schedule);
  addEventListener('scroll', schedule, { capture: true, passive: true });
  addEventListener('resize', schedule);
  return () => {
    root.classList.remove('fx-sel'); cancelAnimationFrame(raf); layer.remove();
    document.removeEventListener('selectionchange', schedule);
    removeEventListener('scroll', schedule, { capture: true } as any);
    removeEventListener('resize', schedule);
  };
}
