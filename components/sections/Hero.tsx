import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Briefcase, Check, LayoutGrid, MapPin } from "lucide-react";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { SketchOutline } from "@/components/ui/SketchOutline";
import { profile, socials } from "@/lib/data/portfolio";
import { mountBanner } from "@/lib/effects/webgl-banner";
import { BTN, BTN_PRIMARY } from "@/lib/ui";
import { useCopy } from "@/lib/use-copy";

const github = socials.find((s) => s.id === "github")!.href;

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  if (!time) return null;
  return (
    <div
      aria-label={`Hora local en ${profile.shortLocation}`}
      className="pointer-events-none absolute top-2.5 right-2.5 z-30 border border-white/15 bg-black/50 px-2 py-0.5 font-mono text-[11px] text-white/90 tabular-nums backdrop-blur-sm"
    >
      {time} {profile.timeZoneLabel}
    </div>
  );
}

function Banner() {
  const wrapper = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (wrapper.current && canvas.current ? mountBanner(wrapper.current, canvas.current) : undefined), []);

  return (
    <div className="relative overflow-hidden bg-[#01030a]">
      <Clock />
      <div
        ref={wrapper}
        role="img"
        aria-label="Banner animado de ondas de luz azul"
        className="relative h-28 w-full overflow-hidden select-none min-[24rem]:h-32 sm:h-44 md:h-48"
        style={{ background: "radial-gradient(ellipse 65% 110% at 72% 45%, #30559b 0%, #0b1e44 38%, #020613 72%, #010209 100%)" }}
      >
        <canvas ref={canvas} aria-hidden="true" className="block size-full" />
        </div>
      {/* Sobresale 1px para que no asome una línea azul en el borde inferior. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-20 bg-linear-to-t from-bg from-5% via-bg/30 to-transparent" />
    </div>
  );
}

export default function Hero() {
  const { copied, copy } = useCopy(2000);

  return (
    <section id="home" className="screen-line-bottom scroll-mt-16">
      <Banner />
      <div className="px-3 pb-5 sm:px-5 sm:pb-6">
        <div className="relative z-10 -mt-10 flex items-end gap-4 sm:-mt-12 sm:gap-5">
          <div className="group pixel-shadow relative size-20 shrink-0 rounded-2xl sm:size-24">
            <div className="size-full overflow-hidden rounded-2xl bg-surface">
              <img
                src={profile.avatar}
                alt={`Avatar de ${profile.name}`}
                width={96}
                height={96}
                fetchPriority="high"
                className="size-full object-cover transition-transform duration-300 [image-rendering:pixelated] group-hover:scale-105"
              />
            </div>
            <BorderBeam radius={16} />
          </div>
          <div className="min-w-0 pb-0.5">
            <div className="flex items-center gap-1.5">
              <h1 className="font-heading text-xl font-medium tracking-tight text-fg sm:text-2xl">{profile.name}</h1>
              <BadgeCheck className="size-[18px] shrink-0 text-fg transition-colors hover:text-lily" aria-label="Verificado" />
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted sm:text-[13px]">
              <a href={github} target="_blank" rel="noopener noreferrer" className="font-mono transition-colors hover:text-lily">
                @{profile.handle}
              </a>
              <span className="inline-flex items-center gap-1 text-dim">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.shortLocation}
              </span>
            </div>
          </div>
        </div>
        <p className="mt-4 max-w-[38rem] text-[13px] leading-relaxed text-fg/90 sm:text-[15px]">{profile.tldr}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={() => copy(profile.email)} className={BTN_PRIMARY} aria-label={`Contrátame: copiar el correo ${profile.email}`}>
            <SketchOutline seed={11} over={4} />
            {copied ? <Check className="size-3.5 text-emerald" /> : <Briefcase className="size-3.5" />}
            <span>{copied ? "¡Correo copiado!" : "Contrátame"}</span>
          </button>
          <a href="/#projects" className={BTN}>
            <SketchOutline seed={19} over={4} />
            <LayoutGrid className="size-3.5 text-muted transition-colors group-hover:text-lily" />
            <span>Ver proyectos</span>
          </a>
        </div>
      </div>
    </section>
  );
}
