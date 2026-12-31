import { useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

interface Props {
  href: string;
  /** Captura 16:10; sin ella es un enlace normal. */
  image?: string;
  label?: string;
  className?: string;
  children: ReactNode;
}

function hostname(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

/** Enlace con vista previa tipo navegador (oculta en móvil). Necesita `client:*`. */
export function LinkPreview({ href, image, label, className = "", children }: Props) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const show = () => {
    setLoaded(true);
    setOpen(true);
  };
  const external = /^https?:/.test(href);
  const host = label ?? hostname(href);

  return (
    <span className="relative inline-block" onMouseEnter={show} onMouseLeave={() => setOpen(false)} onFocus={show} onBlur={() => setOpen(false)}>
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={className}>
        {children}
      </a>
      {image && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-full left-1/2 z-50 mb-2.5 hidden w-[264px] -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-bg pixel-shadow-sm transition-all duration-200 ease-out sm:block ${open ? "translate-y-0 scale-100 opacity-100" : "translate-y-1.5 scale-[0.97] opacity-0"}`}
        >
          <span className="flex items-center justify-between gap-2 border-b border-line bg-surface px-2.5 py-1.5 font-mono text-[10px] text-muted">
            <span className="flex items-center gap-1.5 truncate">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-dim/40" />
                <span className="size-1.5 rounded-full bg-dim/40" />
                <span className="size-1.5 rounded-full bg-dim/40" />
              </span>
              <span className="truncate text-fg/90">{host}</span>
            </span>
            <ArrowUpRight className="size-3 shrink-0 text-dim" />
          </span>
          <span className="relative block aspect-[16/10] w-full bg-zinc-950">
            {loaded && <img src={image} alt="" className="absolute inset-0 size-full object-cover object-top" />}
          </span>
        </span>
      )}
    </span>
  );
}
