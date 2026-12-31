// WebGL hero banner. Usage: const dispose = mountBanner(wrapper, canvas)
// wrapper: "relative h-28 min-[24rem]:h-32 sm:h-44 md:h-48 w-full overflow-hidden select-none"
//   style="background:radial-gradient(ellipse 65% 110% at 72% 45%, #30559b 0%, #0b1e44 38%, #020613 72%, #010209 100%)"  (no-WebGL fallback)
// canvas: "block size-full", aria-hidden. Outer box: "relative overflow-hidden bg-[#01030a]".
export const VERTEX = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

export const FRAGMENT = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_hover;

  // Fast hash for fine film grain
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Smooth value noise for organic silk folds
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 1.9 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    // Centered aspect-corrected coordinates
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

    float t = u_time * 0.22;

    // Subtle cursor warp: pulls silk folds gently toward the pointer on hover
    vec2 toMouse = p - m;
    float mDist = length(toMouse);
    float pull = exp(-mDist * mDist * 2.1) * u_hover;
    p -= toMouse * pull * 0.22;

    // Rotate coordinates to match diagonal bottom-left -> top-right light sweep
    float angle = 0.48 + 0.04 * sin(t * 0.6) + (m.x * 0.06 * u_hover);
    float ca = cos(angle);
    float sa = sin(angle);
    vec2 rp = mat2(ca, -sa, sa, ca) * p;

    // Slow domain warp for liquid silk motion
    float warpA = fbm(vec2(rp.x * 0.85 + t * 0.55, rp.y * 1.35 - t * 0.35));
    float warpB = fbm(vec2(rp.x * 1.4 - t * 0.4, rp.y * 1.1 + t * 0.28 + warpA * 1.15));

    // Primary diagonal velvet crest (upper-right to center)
    float d1 = rp.y - (-0.06 + 0.26 * sin(rp.x * 1.1 + t * 0.85 + warpA * 1.6) + 0.14 * (warpB - 0.5));
    float band1 = exp(-pow(d1 / 0.26, 2.0));
    float spec1 = exp(-pow((d1 - 0.02) / 0.105, 2.0)) * smoothstep(-1.4, 1.2, rp.x + 0.25);

    // Secondary softer lower diagonal wave
    float d2 = rp.y - (-0.34 + 0.19 * cos(rp.x * 0.9 - t * 0.7 + warpB * 1.4));
    float band2 = exp(-pow(d2 / 0.32, 2.0));
    float spec2 = exp(-pow(d2 / 0.13, 2.0)) * (0.45 + 0.55 * smoothstep(-1.1, 0.9, rp.x));

    // Subtle counter-wave near top-right corner
    float d3 = rp.y - (0.34 + 0.16 * sin(rp.x * 1.3 - t * 0.55 + warpA));
    float band3 = exp(-pow(d3 / 0.28, 2.0)) * 0.42;

    // Interactive warm sheen blooming around cursor on hover
    float hoverGlow = exp(-mDist * mDist * 2.8) * u_hover;
    float hoverRidge = exp(-pow(d1 / 0.16, 2.0)) * hoverGlow;

    // Deep darkroom navy -> blue velvet -> pale blue highlight palette
    vec3 colVoid    = vec3(0.003, 0.009, 0.029);
    vec3 colDeep    = vec3(0.020, 0.073, 0.186);
    vec3 colWine    = vec3(0.071, 0.185, 0.406);
    vec3 colCrimson = vec3(0.165, 0.317, 0.612);
    vec3 colBlush   = vec3(0.526, 0.647, 0.865);

    // Combine soft ambient folds
    float fold = clamp(band1 * 0.92 + band2 * 0.58 + band3 + warpB * 0.16, 0.0, 1.0);
    vec3 col = mix(colVoid, colDeep, smoothstep(0.05, 0.45, fold));
    col = mix(col, colWine, smoothstep(0.28, 0.78, band1 + band2 * 0.48));
    col = mix(col, colCrimson, clamp(spec2 * 0.65 + band1 * 0.35 + hoverGlow * 0.28, 0.0, 1.0));

    // Specular pale-blue crest highlight
    float crest = clamp(spec1 * (0.72 + 0.28 * warpA) + spec2 * 0.26 + hoverRidge * 0.65 + hoverGlow * 0.18, 0.0, 1.0);
    col = mix(col, colBlush, pow(crest, 1.35) * 0.88);

    // Slight brightening across the whole wave on hover
    col *= 1.0 + u_hover * 0.14;

    // Vignette so left/bottom corners stay velvety dark
    float vig = 1.0 - smoothstep(0.45, 1.75, length((uv - vec2(0.60, 0.52)) * vec2(1.15, 1.45)));
    col *= 0.58 + 0.42 * vig;

    // Fine tactile analog film grain (prevents banding)
    float g = hash(gl_FragCoord.xy + fract(u_time * 1.7) * 250.0) - 0.5;
    float grainStrength = 0.055 + 0.025 * crest;
    col += g * grainStrength;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export function mountBanner(wrapper: HTMLElement, canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return () => {};
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERTEX), fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vs || !fs) return () => {};
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(prog, 'a_position');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'u_resolution'), uTime = gl.getUniformLocation(prog, 'u_time'),
    uMouse = gl.getUniformLocation(prog, 'u_mouse'), uHover = gl.getUniformLocation(prog, 'u_hover');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target = { x: 0.62, y: 0.52, hover: 0 };
  let raf = 0, visible = true, last = performance.now();
  let time = 2.4, mx = 0.62, my = 0.52, hover = 0;

  const draw = () => {
    gl.uniform1f(uTime, time); gl.uniform2f(uMouse, mx, my); gl.uniform1f(uHover, hover);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const resize = () => {
    const dpr = Math.min(1, window.devicePixelRatio || 1); // deliberately capped at 1
    const w = Math.max(1, Math.round(wrapper.clientWidth * dpr)), h = Math.max(1, Math.round(wrapper.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
  };
  const frame = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    const k = 1 - Math.exp(-4.2 * dt);
    mx += (target.x - mx) * k; my += (target.y - my) * k; hover += (target.hover - hover) * k;
    time += dt * (1 + 0.9 * hover);
    draw();
    if (visible && !reduced) raf = requestAnimationFrame(frame);
  };
  const move = (e: PointerEvent) => {
    const r = wrapper.getBoundingClientRect();
    target.x = (e.clientX - r.left) / Math.max(r.width, 1);
    target.y = 1 - (e.clientY - r.top) / Math.max(r.height, 1);
    target.hover = 1;
  };
  const leave = () => { target.hover = 0; };
  wrapper.addEventListener('pointerenter', move);
  wrapper.addEventListener('pointermove', move);
  wrapper.addEventListener('pointerleave', leave);

  resize(); frame(performance.now());
  const ro = new ResizeObserver(() => { resize(); draw(); });
  ro.observe(wrapper);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible && !reduced) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  io.observe(wrapper);
  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    wrapper.removeEventListener('pointerenter', move);
    wrapper.removeEventListener('pointermove', move);
    wrapper.removeEventListener('pointerleave', leave);
    gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs);
  };
}
