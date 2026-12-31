import { useEffect, useRef, type CSSProperties } from "react";
import { mountSketchOutline } from "@/lib/effects/sketch-outline";

interface Props {
  seed?: number;
  over?: number;
  /** hover: se dibuja al pasar el cursor por el padre `.group`; view: al entrar en pantalla. */
  mode?: "hover" | "view";
}

/** Contorno dibujado a mano. El padre debe ser `group relative`. */
export function SketchOutline({ seed = 1, over = 6, mode = "hover" }: Props) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const dispose = mountSketchOutline(svg, seed, over);
    if (mode !== "view") return dispose;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        svg.setAttribute("data-seen", "");
        io.disconnect();
      }
    });
    io.observe(svg);
    return () => {
      io.disconnect();
      dispose();
    };
  }, [seed, over, mode]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="sketch-outline pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      data-mode={mode}
      style={{ "--pen": "var(--lily)", "--rest": mode === "hover" ? "transparent" : "var(--sketch-rest)" } as CSSProperties}
    />
  );
}
