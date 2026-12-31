// Dot grid that lights up along the cursor trail. Mount once in the layout:
// <div aria-hidden class="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden">
//   <canvas class="pointer-events-none absolute inset-0 size-full opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]"></canvas></div>
// Page content sits above it in "relative z-10 min-h-dvh flex flex-col".
const GRID = 22, RADIUS = 135, LIFE = 1200, HEAD = 68, MAX_POINTS = 26;

export function mountCursorDotGrid(canvas: HTMLCanvasElement): () => void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  let w = innerWidth, h = innerHeight, raf = 0, running = false;
  const trail: { x: number; y: number; t: number }[] = [];
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const frame = (now: number) => {
    ctx.clearRect(0, 0, w, h);
    while (trail.length && now - trail[0].t > LIFE) trail.shift();
    if (!trail.length) { running = false; return; }
    const dark = document.documentElement.classList.contains('dark');
    const rgb = dark ? '250, 250, 250' : '9, 9, 11';
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of trail) {
      minX = Math.min(minX, p.x - RADIUS); maxX = Math.max(maxX, p.x + RADIUS);
      minY = Math.min(minY, p.y - RADIUS); maxY = Math.max(maxY, p.y + RADIUS);
    }
    const x0 = Math.max(0, GRID * Math.floor(minX / GRID)), x1 = Math.min(w, GRID * Math.ceil(maxX / GRID));
    const y0 = Math.max(0, GRID * Math.floor(minY / GRID)), y1 = Math.min(h, GRID * Math.ceil(maxY / GRID));
    const head = trail[trail.length - 1];
    for (let y = y0; y <= y1; y += GRID) {
      for (let x = x0; x <= x1; x += GRID) {
        let strength = 0;
        for (let i = trail.length - 1; i >= 0; i--) {
          const p = trail[i], dx = x - p.x, dy = y - p.y, d2 = dx * dx + dy * dy;
          if (d2 > RADIUS * RADIUS) continue;
          const falloff = 1 - Math.sqrt(d2) / RADIUS;
          strength = Math.max(strength, falloff * falloff * (1 - (now - p.t) / LIFE));
          if (strength > 0.92) break;
        }
        if (strength < 0.02) continue;
        const near = Math.max(0, 1 - Math.hypot(x - head.x, y - head.y) / HEAD) * Math.min(1, 1.4 * strength);
        const size = 1.2 + 1.15 * strength;
        ctx.fillStyle = near > 0.15
          ? `rgba(49, 118, 254, ${(0.22 + 0.55 * near).toFixed(3)})`
          : `rgba(${rgb}, ${(strength * (dark ? 0.32 : 0.24)).toFixed(3)})`;
        ctx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size);
      }
    }
    raf = requestAnimationFrame(frame);
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const now = performance.now(), prev = trail[trail.length - 1];
    if (!prev || Math.hypot(e.clientX - prev.x, e.clientY - prev.y) > 8 || now - prev.t > 45) {
      trail.push({ x: e.clientX, y: e.clientY, t: now });
      if (trail.length > MAX_POINTS) trail.shift();
    }
    if (!running) { running = true; raf = requestAnimationFrame(frame); }
  };
  resize();
  addEventListener('resize', resize);
  addEventListener('pointermove', move, { passive: true });
  return () => { removeEventListener('resize', resize); removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
}
