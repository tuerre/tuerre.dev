// Hand-drawn 4-stroke rectangle drawn around a button/card on hover. Put an empty <svg> as a child of a `group relative` element:
// <svg aria-hidden class="sketch-outline pointer-events-none absolute inset-0 h-full w-full overflow-visible" data-mode="hover" style="--pen:var(--lily);--rest:transparent">
// CSS in custom.css. Seeds used: hero primary 11 (over 4), "View projects" 19 (4), resume Back 15, Download 22, contact 88 (4), project card 32+7*i (over 2).
// (Default over = 6. Other "Back" buttons use the same component.)
export function mountSketchOutline(svg: SVGSVGElement, seed = 1, over = 6) {
  const host = svg.parentElement!;
  const rnd = (k: number, amp: number) => {
    const v = (43758.5453 * Math.sin(127.1 * (seed + k) + 311.7)) % 1;
    return (v - (v < 0 ? -0.5 : 0.5)) * amp;
  };
  const draw = () => {
    const w = host.clientWidth, h = host.clientHeight;
    const bow = Math.min(2.2, 0.012 * Math.max(w, h));
    const seg = (x1: number, y1: number, x2: number, y2: number, k: number) => {
      const cx = (x1 + x2) / 2 + rnd(k, 2 * bow), cy = (y1 + y2) / 2 + rnd(k + 1, 2 * bow);
      return `M${(x1 + rnd(k+2,1.5)).toFixed(1)} ${(y1 + rnd(k+3,1.5)).toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${(x2 + rnd(k+4,1.5)).toFixed(1)} ${(y2 + rnd(k+5,1.5)).toFixed(1)}`;
    };
    const paths = [
      seg(1.5 - over, 1.5, w - 1.5 + 0.6 * over, 1.5 + rnd(9, 1), 10),
      seg(w - 1.5, 1.5 - 0.6 * over, w - 1.5 + rnd(19, 1), h - 1.5 + over, 20),
      seg(w - 1.5 + 0.5 * over, h - 1.5, 1.5 - over, h - 1.5 + rnd(29, 1), 30),
      seg(1.5, h - 1.5 + 0.5 * over, 1.5 + rnd(39, 1), 1.5 - over, 40),
    ];
    svg.innerHTML = paths.map((d, i) => `<path d="${d}" pathLength="1" style="transition-delay:${80 * i}ms"/>`).join('');
  };
  const ro = new ResizeObserver(draw);
  ro.observe(host); draw();
  return () => ro.disconnect();
}
