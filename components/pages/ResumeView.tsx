import { useState } from "react";
import { ArrowUpRight, Check, Download, ExternalLink, FileText, LayoutList, Link2, Printer } from "lucide-react";
import { SketchOutline } from "@/components/ui/SketchOutline";
import { StripeDivider } from "@/components/ui/StripeDivider";
import BackButton from "@/components/pages/BackButton";
import { certifications, education, experience, profile, socials } from "@/lib/data/portfolio";
import { sfx } from "@/lib/sound";
import { useCopy } from "@/lib/use-copy";

type View = "overview" | "pdf";

const SECONDARY =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 border border-border bg-bg px-3 font-mono text-xs pixel-shadow hover:border-lily/60";
const GLASS_LINK =
  "glass-link -mx-1 inline-flex items-center gap-0.5 rounded px-1 text-[14px] font-medium text-fg underline decoration-fg/25 underline-offset-[3px] hover:decoration-transparent";
const PROFILES = socials.filter((s) => s.id !== "email" && s.id !== "cv");

function Heading({ n, title }: { n: string; title: string }) {
  return (
    <div className="screen-line-bottom flex items-center gap-2 px-3 py-3 sm:px-5 sm:py-3.5">
      <span className="font-mono text-[11px] text-dim tabular-nums">{n}</span>
      <h2 className="font-heading text-lg font-medium tracking-tight text-fg sm:text-xl">{title}</h2>
    </div>
  );
}

function Entry({ period, meta, children }: { period?: string; meta: (string | undefined)[]; children: React.ReactNode }) {
  return (
    <article className="grid gap-2 px-3 py-5 sm:grid-cols-[10rem_1fr] sm:gap-5 sm:px-5">
      <div className="font-mono text-[11px] text-dim sm:pt-0.5">
        {period && <p className="text-fg/80 tabular-nums">{period}</p>}
        {meta.filter(Boolean).map((m) => (
          <p key={m} className="mt-0.5">{m}</p>
        ))}
      </div>
      <div className="min-w-0">{children}</div>
    </article>
  );
}

function ExternalA({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" className="size-3 text-muted" />
    </a>
  );
}

export default function ResumeView() {
  const [view, setView] = useState<View>("overview");
  const link = useCopy();
  const mail = useCopy();
  const pick = (next: View) => {
    sfx.tick();
    setView(next);
  };

  return (
    <div className="flex flex-col">
      <header className="screen-line-bottom px-3 py-6 sm:px-5 sm:py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <BackButton href="/" />
          <div role="group" aria-label="Modo de vista del currículum" className="inline-flex items-center border border-border bg-bg p-0.5 pixel-shadow-sm">
            {(
              [
                ["overview", "Resumen", LayoutList],
                ["pdf", "PDF", FileText],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => pick(id)}
                aria-pressed={view === id}
                className={`inline-flex h-7 cursor-pointer items-center gap-1.5 px-2.5 font-mono text-[11px] transition-colors ${view === id ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"}`}
              >
                <Icon aria-hidden="true" className="size-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-medium tracking-tight text-fg sm:text-4xl">{profile.name}</h1>
            <p className="mt-1.5 max-w-[34rem] text-[13px] leading-relaxed text-muted sm:text-sm">
              Desarrollador Full Stack (<span className="font-mono text-fg/90">@{profile.handle}</span>) que construye
              soluciones web y móviles con React, Next.js, Node.js y TypeScript.
            </p>
          </div>
          <span className="hidden font-mono text-[11px] tracking-wider text-dim uppercase sm:inline">Curriculum Vitae</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 print:hidden">
          <a
            href={profile.cv}
            download
            className="group relative inline-flex h-8 items-center gap-1.5 bg-primary px-3.5 font-mono text-xs font-medium text-primary-fg pixel-shadow-primary"
          >
            <SketchOutline seed={21} over={4} />
            <Download aria-hidden="true" className="size-3.5" />
            <span>Descargar PDF</span>
          </a>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className={`${SECONDARY} text-fg hover:text-lily`}>
            <ExternalLink aria-hidden="true" className="size-3.5 text-muted" />
            <span>Abrir PDF</span>
          </a>
          <button
            type="button"
            onClick={() => link.copy(window.location.href, window.location.href)}
            className={`${SECONDARY} text-muted hover:text-fg`}
          >
            {link.copied ? (
              <Check aria-hidden="true" className="size-3.5 text-emerald" />
            ) : (
              <Link2 aria-hidden="true" className="size-3.5" />
            )}
            <span aria-live="polite">{link.copied ? "Enlace copiado" : "Copiar enlace"}</span>
          </button>
          {view === "overview" && (
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden h-8 cursor-pointer items-center gap-1.5 border border-border bg-bg px-3 font-mono text-xs text-muted pixel-shadow hover:border-lily/60 hover:text-fg sm:inline-flex"
            >
              <Printer aria-hidden="true" className="size-3.5" />
              <span>Imprimir</span>
            </button>
          )}
        </div>
      </header>

      <div className="screen-line-bottom grid grid-cols-1 divide-y divide-line font-mono text-xs sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
        {[
          ["Ubicación", profile.shortLocation, "sm:border-b sm:border-r sm:border-line lg:border-b-0"],
          ["Actual", profile.currentCompany, "sm:border-b sm:border-line lg:border-b-0 lg:border-r"],
          ["Enfoque", "Web · Móvil · IA", "sm:border-r sm:border-line"],
        ].map(([label, value, border]) => (
          <div key={label} className={`px-3 py-3 sm:px-5 ${border}`}>
            <p className="text-[10px] tracking-wider text-dim uppercase">{label}</p>
            <p className="mt-1 text-fg">{value}</p>
          </div>
        ))}
        <div className="px-3 py-3 sm:px-5">
          <p className="text-[10px] tracking-wider text-dim uppercase">Correo</p>
          <button
            type="button"
            onClick={() => mail.copy(profile.email)}
            title={`Copiar ${profile.email}`}
            className="glass-link -mx-1 mt-1 inline-block max-w-full cursor-pointer truncate rounded px-1 text-left text-fg"
          >
            {mail.copied ? "¡Copiado!" : profile.email}
          </button>
        </div>
      </div>

      {view === "pdf" ? (
        <section aria-label="PDF del currículum" className="px-3 py-6 sm:px-5 sm:py-8">
          <div className="hidden overflow-hidden border border-border bg-muted-bg/30 p-3 sm:block sm:p-5">
            <iframe
              src={`${profile.cv}#toolbar=0&navpanes=0`}
              title={`Currículum en PDF de ${profile.name}`}
              className="mx-auto h-[calc(100dvh-10rem)] min-h-[640px] w-full max-w-[42rem] border border-border bg-white"
            />
          </div>
          <div className="border border-border bg-card p-6 text-center sm:hidden">
            <FileText aria-hidden="true" className="mx-auto size-6 text-muted" />
            <p className="mt-3 text-sm text-fg">El PDF se ve mejor en pantallas grandes.</p>
            <p className="mt-1 text-xs text-muted">Vuelve al resumen o descarga el PDF aquí abajo.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <a href={profile.cv} download className="inline-flex h-8 items-center gap-1.5 bg-primary px-3.5 font-mono text-xs text-primary-fg">
                <Download aria-hidden="true" className="size-3.5" />
                Descargar PDF
              </a>
              <button type="button" onClick={() => pick("overview")} className="inline-flex h-8 items-center gap-1.5 border border-border bg-bg px-3 font-mono text-xs text-fg">
                Ver resumen
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          <StripeDivider />
          <section id="resume-experience" className="screen-line-top screen-line-bottom scroll-mt-16">
            <Heading n="01" title="Experiencia" />
            <div className="divide-y divide-line">
              {experience.map((job) => (
                <Entry key={job.company} period={job.period} meta={[job.type, job.location]}>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="text-[15px] font-medium text-fg">{job.role}</h3>
                    <span aria-hidden="true" className="text-dim">·</span>
                    {job.href ? (
                      <ExternalA href={job.href} className={GLASS_LINK}>{job.company}</ExternalA>
                    ) : (
                      <span className="text-[14px] font-medium text-fg/90">{job.company}</span>
                    )}
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-muted">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-dim/60" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <span key={t} className="rounded-full border border-border bg-chip px-2 py-0.5 font-mono text-[10px] text-muted">{t}</span>
                    ))}
                  </div>
                </Entry>
              ))}
            </div>
          </section>

          <StripeDivider />
          <section id="resume-education" className="screen-line-top screen-line-bottom scroll-mt-16">
            <Heading n="02" title="Educación" />
            <div className="divide-y divide-line">
              {education.map((e) => (
                <Entry key={e.school} period={e.period} meta={[e.location]}>
                  <h3 className="text-[15px] font-medium text-fg">{e.school}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{e.degree}</p>
                  <p className="text-[13px] leading-relaxed text-muted">{e.note}</p>
                </Entry>
              ))}
            </div>
          </section>

          <StripeDivider />
          <section id="resume-certifications" className="screen-line-top screen-line-bottom scroll-mt-16">
            <Heading n="03" title="Certificaciones" />
            <div className="divide-y divide-line">
              {certifications.map((c) => (
                <Entry key={c.title} meta={[c.issuer]}>
                  <h3>
                    <ExternalA href={c.href} className={GLASS_LINK}>{c.title}</ExternalA>
                  </h3>
                </Entry>
              ))}
            </div>
          </section>

          <StripeDivider />
          <section aria-label="Perfiles" className="screen-line-top px-3 py-5 sm:px-5 print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] tracking-wider text-dim uppercase">04 · Perfiles</span>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                {PROFILES.map((s) => (
                  <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="glass-link inline-flex items-center gap-0.5 rounded px-1.5 py-0.5">
                    {s.label}
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
