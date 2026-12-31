import type { ReactNode } from "react";

interface Props {
  title: string;
  count?: number;
  /** Variante grande (h2 de "Desarrollo de producto"). */
  large?: boolean;
  /** Acciones alineadas a la derecha. */
  children?: ReactNode;
}

export function SectionHeader({ title, count, large, children }: Props) {
  if (large) {
    return (
      <h2 className="screen-line-bottom px-3 py-3 font-heading text-2xl leading-tight tracking-tight sm:px-5 sm:text-3xl">
        {title}
        {count !== undefined && <sup className="ml-1 font-mono text-xs text-muted">({count})</sup>}
      </h2>
    );
  }
  return (
    <div className="screen-line-bottom flex items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-3.5">
      <div className="flex items-baseline gap-1.5">
        <h2 className="font-heading text-lg font-medium tracking-tight text-fg sm:text-xl">{title}</h2>
        {count !== undefined && <sup className="font-mono text-[11px] text-dim">({count})</sup>}
      </div>
      {children}
    </div>
  );
}
