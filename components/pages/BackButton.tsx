import { ArrowLeft } from "lucide-react";
import { SketchOutline } from "@/components/ui/SketchOutline";

/** Botón "Volver" de las páginas internas. Necesita hidratación para el contorno. */
export default function BackButton({ href, label = "Volver" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      className="group relative inline-flex h-8 items-center gap-1.5 border border-border bg-bg px-3 font-mono text-xs text-muted pixel-shadow hover:border-lily/60 hover:text-lily"
    >
      <SketchOutline seed={15} over={4} />
      <ArrowLeft aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
      <span>{label}</span>
    </a>
  );
}
