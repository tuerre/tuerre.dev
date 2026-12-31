import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { mountCursorDotGrid } from "@/lib/effects/cursor-dot-grid";
import { mountSelectionHighlighter } from "@/lib/effects/selection-highlighter";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Efectos globales: scroll suave, anclas, rejilla de puntos y marcador de selección. */
export default function Effects() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced
      ? undefined
      : new Lenis({
          duration: 0.8,
          easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.5,
          autoRaf: true,
        });
    window.__lenis = lenis;

    const scrollTo = (target: HTMLElement | number, offset = 0) => {
      // Se pasa un número: con un elemento, Lenis restaría además su scroll-margin-top.
      const top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY + offset;
      if (lenis) lenis.scrollTo(top, { duration: 0.9 });
      else window.scrollTo({ top });
    };

    // En captura: se adelanta al ClientRouter, que saltaría sin animación.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = e.target as Element;
      if (el.closest("[data-scroll-top]")) return scrollTo(0);
      const link = el.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || !link.hash) return;
      if (link.origin !== location.origin || link.pathname !== location.pathname) return;
      const target = link.hash === "#home" ? 0 : document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (target === null) return;
      e.preventDefault();
      scrollTo(target, Number(link.dataset.scrollOffset ?? -32));
      history.replaceState(history.state, "", link.hash);
    };
    document.addEventListener("click", onClick, true);

    const disposeGrid = canvas.current ? mountCursorDotGrid(canvas.current) : undefined;
    const disposeSelection = mountSelectionHighlighter();

    return () => {
      document.removeEventListener("click", onClick, true);
      disposeGrid?.();
      disposeSelection();
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden">
      <canvas
        ref={canvas}
        className="pointer-events-none absolute inset-0 size-full opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]"
      />
    </div>
  );
}
