// Circular theme reveal from the toggle button (View Transitions API). CSS: see custom.css (.theme-reveal, theme-clip-reveal 0.26s).
// Default theme dark, localStorage key "theme", no system mode, CSS transitions not otherwise animated.
// In this project reuse lib/theme.ts as the `apply` callback (must update the DOM synchronously).
let busy = false;
export function revealTheme(button: HTMLElement | null, apply: () => void) {
  if (busy) return;
  const doc = document as any;
  if (!button || typeof doc.startViewTransition !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
  const r = button.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const el = document.documentElement;
  busy = true;
  el.style.setProperty('--theme-x', `${x}px`);
  el.style.setProperty('--theme-y', `${y}px`);
  el.style.setProperty('--theme-r', `${Math.ceil(radius)}px`);
  el.classList.add('theme-reveal');
  const done = () => {
    el.classList.remove('theme-reveal');
    ['--theme-x', '--theme-y', '--theme-r'].forEach((p) => el.style.removeProperty(p));
    busy = false;
  };
  doc.startViewTransition(apply).finished.then(done, done);
}

/** Key "d" clicks the toggle (ignored in inputs, with modifiers or on key repeat). */
export function bindThemeHotkey(button: HTMLButtonElement) {
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t?.tagName === 'INPUT' || t?.tagName === 'TEXTAREA' || t?.isContentEditable || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!e.repeat && e.key.toLowerCase() === 'd') button.click();
  };
  addEventListener('keydown', onKey);
  return () => removeEventListener('keydown', onKey);
}
