import { useState } from "react";
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { SketchOutline } from "@/components/ui/SketchOutline";
import { projects, type Project } from "@/lib/data/portfolio";
import { sfx } from "@/lib/sound";

interface Props {
  /** home: solo destacados; projects: todos (página /projects). */
  mode?: "home" | "projects";
}

const primaryHref = (p: Project) => p.caseStudy ?? p.live ?? p.github ?? "/projects";
const preview = (p: Project) => (p.placeholder ? undefined : p.image);

const TITLE = "ink-underline font-heading text-[16px] font-medium text-fg transition-colors group-hover:text-lily sm:text-[17px]";
const ACTION = "inline-flex items-center gap-0.5 transition-colors hover:text-lily";

function ListRow({ project }: { project: Project }) {
  const external = !project.caseStudy;
  return (
    <div className="group border-b border-line px-3 py-4 transition-colors last:border-b-0 hover:bg-accent-muted sm:px-5 sm:py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3>
          {external ? (
            <LinkPreview href={primaryHref(project)} image={preview(project)} className={TITLE}>
              {project.name}
            </LinkPreview>
          ) : (
            <a href={project.caseStudy} className={TITLE}>
              {project.name}
            </a>
          )}
        </h3>
        <div className="flex items-center gap-3.5 font-mono text-xs text-muted">
          {project.caseStudy && (
            <a href={project.caseStudy} className={ACTION}>
              <span>Caso de estudio</span>
              <ArrowUpRight className="size-3" />
            </a>
          )}
          {project.live && (
            <LinkPreview href={project.live} image={preview(project)} className={ACTION}>
              <span>Sitio web</span>
              <ArrowUpRight className="size-3" />
            </LinkPreview>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={ACTION}>
              <span>GitHub</span>
              <ArrowUpRight className="size-3" />
            </a>
          )}
        </div>
      </div>
      <p className="mt-1.5 max-w-[40rem] text-[13px] leading-relaxed text-muted sm:text-[14px]">{project.description}</p>
    </div>
  );
}

function Card({ project, index }: { project: Project; index: number }) {
  const href = primaryHref(project);
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-lily/45 hover:bg-accent-muted"
    >
      <SketchOutline seed={32 + 7 * index} over={2} />
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
        {project.placeholder ? (
          <div className="flex size-full flex-col items-center justify-center gap-1 bg-surface font-pixel text-lg text-dim transition-colors group-hover:text-lily">
            <span>{project.name}</span>
            <span className="font-mono text-[10px] tracking-widest text-dim/70 uppercase">{project.year}</span>
          </div>
        ) : (
          <img src={project.image} alt={project.name} loading="lazy" className="block size-full object-cover object-top" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-heading text-base font-medium text-fg transition-colors group-hover:text-lily">{project.name}</h3>
            {project.year && <p className="font-mono text-[10px] text-dim">{project.year}</p>}
          </div>
          <ArrowUpRight className="size-4 shrink-0 text-dim transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lily" />
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-border bg-chip px-2 py-0.5 font-mono text-[10px] text-muted">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

const VIEWS = [
  { id: "list", label: "Vista de lista", Icon: List },
  { id: "grid", label: "Vista de cuadrícula", Icon: LayoutGrid },
] as const;

export default function Projects({ mode = "home" }: Props) {
  const [view, setView] = useState<"list" | "grid">("list");
  const home = mode === "home";
  const shown = home ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" className={`${home ? "screen-line-top " : ""}screen-line-bottom scroll-mt-16`}>
      <div className={`${home ? "screen-line-bottom" : "border-b border-line"} flex items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-3.5`}>
        <div className="flex items-baseline gap-1.5">
          {home ? (
            <>
              <h2 className="font-heading text-lg font-medium tracking-tight text-fg sm:text-xl">Proyectos</h2>
              <sup className="font-mono text-[11px] text-dim">({projects.length})</sup>
            </>
          ) : (
            <span className="font-mono text-[11px] tracking-wider text-dim uppercase">{projects.length} proyectos</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div role="group" aria-label="Modo de vista de proyectos" className="inline-flex items-center border border-border bg-bg p-0.5 pixel-shadow-sm">
            {VIEWS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  sfx.tick();
                  setView(id);
                }}
                aria-pressed={view === id}
                aria-label={label}
                title={label}
                className={`grid size-6 cursor-pointer place-items-center transition-colors ${view === id ? "bg-primary text-primary-fg" : "text-dim hover:text-lily"}`}
              >
                <Icon className="size-3.5" />
              </button>
            ))}
          </div>
          {home && (
            <a
              href="/projects"
              className="group inline-flex h-[30px] items-center gap-1.5 border border-border bg-bg px-2.5 font-mono text-[11px] text-muted pixel-shadow-sm transition-colors hover:border-lily/60 hover:text-lily"
            >
              <span>Ver todos</span>
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
      <p className="border-b border-line px-3 py-3.5 text-[13px] leading-relaxed text-muted sm:px-5 sm:text-sm">
        Proyectos propios y en equipo, casi siempre para resolver un problema concreto o crear la herramienta que me hacía falta.
      </p>
      {view === "list" ? (
        <div>
          {shown.map((project) => (
            <ListRow key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="grid gap-2.5 p-2.5 sm:grid-cols-2 sm:gap-3 sm:p-4">
          {shown.map((project, i) => (
            <Card key={project.slug} project={project} index={i} />
          ))}
        </div>
      )}
      {home && projects.length > 4 && (
        <div className="relative z-10 border-t border-line px-3 py-3.5 text-center sm:px-5">
          <a
            href="/projects"
            className="group inline-flex h-8 items-center gap-2 border border-border bg-bg px-4 font-mono text-xs text-fg pixel-shadow hover:border-lily/60 hover:text-lily"
          >
            <span>Ver los {projects.length} proyectos</span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      )}
    </section>
  );
}
