import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "@/lib/data/portfolio";

interface Day {
  date: string;
  count: number;
  level: number;
}

const github = socials.find((s) => s.id === "github")!.href;
const LEVELS = [
  "bg-zinc-200/75 dark:bg-fg/[0.06]",
  "bg-[#c5dafe] dark:bg-fg/20",
  "bg-[#6d9fff] dark:bg-fg/40",
  "bg-[#3176fe] dark:bg-fg/60",
  "bg-[#1c4cab] dark:bg-fg/85",
];

const utc = (date: string) => new Date(`${date}T00:00:00Z`);
const longDate = (date: string) =>
  utc(date).toLocaleDateString("es-DO", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Graph({ days }: { days: Day[] }) {
  const offset = utc(days[0].date).getUTCDay();
  const weeks = Math.max(1, Math.ceil((days.length + offset) / 7));
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const months = days
    .flatMap((d, i) => {
      const date = utc(d.date);
      if (date.getUTCDate() !== 1 && i !== 0) return [];
      const name = date.toLocaleString("es", { month: "short", timeZone: "UTC" }).replace(".", "");
      return [{ label: name[0].toUpperCase() + name.slice(1, 3), week: Math.floor((i + offset) / 7) }];
    })
    // El primer mes se omite si queda pegado al siguiente.
    .filter((m, i, all) => i !== 0 || !all[1] || all[1].week - m.week >= 3);

  return (
    <>
      <div className="overflow-x-auto pb-1" role="img" aria-label={`${total.toLocaleString("es-DO")} contribuciones en GitHub en el último año.`}>
        <div className="min-w-[600px]">
          <div className="relative mb-1.5 h-4 font-mono text-[10px] text-dim" aria-hidden="true">
            {months.map((m, i) => (
              <span key={`${m.week}-${i}`} className="absolute" style={{ left: `${(m.week / weeks) * 100}%` }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-[2.5px]" aria-hidden="true">
            {Array.from({ length: offset }, (_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {days.map((d) => (
              <span
                key={d.date}
                title={`${d.count} ${d.count === 1 ? "contribución" : "contribuciones"} el ${longDate(d.date)}`}
                className={`aspect-square rounded-[2px] transition-colors hover:bg-lily ${LEVELS[d.level] ?? LEVELS[0]}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-dim">
        <span>
          <span className="text-fg tabular-nums">{total.toLocaleString("es-DO")}</span> contribuciones, {longDate(days[0].date)} –{" "}
          {longDate(days[days.length - 1].date)}.
        </span>
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          Menos
          {LEVELS.map((level) => (
            <span key={level} className={`size-2.5 rounded-[2px] ${level}`} />
          ))}
          Más
        </span>
      </div>
    </>
  );
}

export default function Activity() {
  const [days, setDays] = useState<Day[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contributions", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { contributions?: Day[] }) => {
        if (data.contributions?.length) setDays(data.contributions);
        else setFailed(true);
      })
      .catch(() => controller.signal.aborted || setFailed(true));
    return () => controller.abort();
  }, []);

  return (
    <section id="activity" className="screen-line-top screen-line-bottom scroll-mt-16 px-3 py-4 sm:px-5 sm:py-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-dim">Actividad</span>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-lily"
        >
          <span>@{profile.handle}</span>
          <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
      {days ? (
        <Graph days={days} />
      ) : failed ? (
        <p className="py-4 font-mono text-xs text-muted">
          El gráfico de contribuciones no está disponible ahora.{" "}
          <a href={github} target="_blank" rel="noopener noreferrer" className="ulink">
            Ver en GitHub
          </a>
        </p>
      ) : (
        <div aria-label="Cargando contribuciones de GitHub">
          <div className="grid grid-flow-col grid-rows-7 gap-[2.5px] opacity-60">
            {Array.from({ length: 364 }, (_, i) => (
              <span key={i} className="aspect-square animate-pulse rounded-[2px] bg-zinc-200/75 dark:bg-fg/[0.06]" />
            ))}
          </div>
          <p className="mt-2.5 font-mono text-[11px] text-dim">Cargando actividad de GitHub…</p>
        </div>
      )}
    </section>
  );
}
