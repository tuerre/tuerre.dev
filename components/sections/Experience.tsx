import { useState } from "react";
import { ArrowUpRight, Briefcase, ChevronDown, ChevronUp } from "lucide-react";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experience, type Experience as ExperienceItem } from "@/lib/data/portfolio";
import { sfx } from "@/lib/sound";

function Item({ item, initialOpen }: { item: ExperienceItem; initialOpen: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const Chevron = open ? ChevronUp : ChevronDown;

  return (
    <div className="border-b border-line px-3 py-4 last:border-b-0 sm:px-5 sm:py-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div aria-hidden="true" className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-md border border-border bg-white">
            {item.logo ? (
              <img src={item.logo} alt="" width={28} height={28} className="size-full object-cover" />
            ) : (
              <span className="font-mono text-[10px] font-semibold text-zinc-900">{item.company.slice(0, 2).toUpperCase()}</span>
            )}
          </div>
          {item.href ? (
            <h3 className="min-w-0">
              <LinkPreview
                href={item.href}
                className="glass-link group -mx-1.5 inline-flex min-w-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[15px] font-medium text-fg"
              >
                <span className="truncate">{item.company}</span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 -translate-x-0.5 translate-y-0.5 text-dim opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-fg group-hover:opacity-100"
                  aria-hidden="true"
                />
              </LinkPreview>
            </h3>
          ) : (
            <h3 className="truncate text-[15px] font-medium text-fg">{item.company}</h3>
          )}
          {item.current && (
            <span className="relative inline-flex shrink-0 items-center rounded-full bg-lily/10 px-2.5 py-0.5 font-mono text-[10px] text-lily">
              Actual
              <BorderBeam radius={10} />
            </span>
          )}
        </div>
        <span className="shrink-0 font-mono text-[11px] text-dim">({item.location})</span>
      </div>
      <div className="relative mt-3 pl-10 before:absolute before:top-2 before:bottom-1 before:left-3.5 before:w-px before:bg-border">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-0.5 -left-10 grid size-6 translate-x-0.5 place-items-center rounded-md border border-border bg-muted-bg text-muted ring-2 ring-bg"
          >
            <Briefcase className="size-3.5" />
          </div>
          <button
            type="button"
            onClick={() => {
              sfx.flip(!open);
              setOpen(!open);
            }}
            aria-expanded={open}
            className="glass-row group -mx-2 flex w-full cursor-pointer items-start justify-between gap-3 rounded-md px-2 py-1 text-left"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-fg">{item.role}</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-dim tabular-nums">
                {item.type && (
                  <>
                    <span>{item.type}</span>
                    <span className="h-3 w-px bg-border" aria-hidden="true" />
                  </>
                )}
                <span>{item.period}</span>
              </div>
            </div>
            <span className="mt-1 shrink-0 text-dim transition-colors group-hover:text-fg">
              <Chevron className="size-4" />
            </span>
            <BorderBeam radius={6} className="border-beam-top" />
          </button>
          {open && (
            <div className="mt-2.5 space-y-2.5">
              <ul className="space-y-1.5 text-[13px] leading-relaxed text-muted">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 bg-lily/70" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-border bg-chip px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Experience({ items = experience }: { items?: ExperienceItem[] }) {
  return (
    <section id="experience" className="screen-line-top screen-line-bottom scroll-mt-16">
      <SectionHeader title="Experiencia" count={items.length} />
      <div>
        {items.map((item, i) => (
          <Item key={item.company} item={item} initialOpen={i < 3} />
        ))}
      </div>
    </section>
  );
}
