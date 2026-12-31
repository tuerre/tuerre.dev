import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { productWork } from "@/lib/data/portfolio";

interface Row {
  name: string;
  href?: string;
  meta: string;
  description: string;
  metric: string;
  metricLabel: string;
  mono?: boolean;
}

/** Filas con cifra grande a la derecha (producto y logros). */
export function MetricRows({ items }: { items: Row[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.name}
          className="grid items-center gap-3 border-b border-line px-3 py-5 last:border-b-0 sm:grid-cols-[1fr_10rem] sm:gap-6 sm:px-5"
        >
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-[15px] font-semibold text-fg">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="glass-link -mx-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5">
                    {item.name}
                    <ArrowUpRight className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
                  </a>
                ) : (
                  item.name
                )}
              </h3>
              <span className="text-xs text-muted">{item.meta}</span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
          </div>
          <div className="flex items-baseline gap-2 sm:block sm:text-right">
            <span className={`${item.mono ? "font-mono" : "font-heading"} text-2xl leading-none font-semibold tracking-tight tabular-nums sm:text-[26px]`}>{item.metric}</span>
            <span className="text-xs text-muted sm:mt-1 sm:block">{item.metricLabel}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ProductWork() {
  return (
    <section id="deployments" className="screen-line-top screen-line-bottom scroll-mt-16">
      <SectionHeader title="Desarrollo de producto" count={productWork.items.length} large />
      <p className="border-b border-line px-3 py-4 text-sm leading-relaxed text-muted sm:px-5">{productWork.intro}</p>
      <MetricRows items={productWork.items} />
    </section>
  );
}
