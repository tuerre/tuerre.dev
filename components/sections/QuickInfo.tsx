import { useEffect, useState, type ReactNode } from "react";
import { AtSign, Check, Clock, Code2, Mail, MapPin } from "lucide-react";
import { profile, socials } from "@/lib/data/portfolio";
import { useCopy } from "@/lib/use-copy";

const github = socials.find((s) => s.id === "github")!.href;
const CELL = "flex items-center gap-2.5";
const CELL_DIVIDED = `${CELL} sm:border-r sm:border-dashed sm:border-line sm:pr-4`;

function Tile({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-md border border-dim/20 bg-muted-bg text-muted ring-1 ring-line ring-offset-1 ring-offset-bg">
      {children}
    </span>
  );
}

/** Minutos de diferencia del visitante respecto a la hora de Santo Domingo. */
function offsetLabel(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: profile.timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const there = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  const here = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes());
  const diff = Math.round((here - there) / 60000);
  if (diff === 0) return "";
  const abs = Math.abs(diff);
  const minutes = abs % 60;
  return `${profile.timeZoneLabel} ${diff > 0 ? "+" : "-"}${Math.floor(abs / 60)}h${minutes ? ` ${minutes}m` : ""}`;
}

export default function QuickInfo() {
  const [clock, setClock] = useState<{ time: string; diff: string }>();
  const { copied, copy } = useCopy();

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: profile.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => {
      const now = new Date();
      setClock({ time: format.format(now), diff: offsetLabel(now) });
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="screen-line-bottom px-3 py-3 sm:px-5 sm:py-4">
      <div className="grid gap-x-5 gap-y-2.5 font-mono text-xs text-fg sm:grid-cols-2 sm:text-[13px]">
        <div className={`${CELL} sm:col-span-2`}>
          <Tile>
            <Code2 className="size-3.5" />
          </Tile>
          <span className="truncate">
            {profile.currentRole}{" "}
            <a href="/#experience" className="ink-underline text-fg transition-colors hover:text-lily">
              @{profile.currentCompany}
            </a>
          </span>
        </div>
        <div className={CELL_DIVIDED}>
          <Tile>
            <MapPin className="size-3.5" />
          </Tile>
          <span className="truncate">{profile.shortLocation}</span>
        </div>
        <div className={CELL}>
          <Tile>
            <Clock className="size-3.5" />
          </Tile>
          <span className="truncate tabular-nums">
            {clock?.time ?? "--:--"}
            {clock && <span className="text-dim"> {`// ${clock.diff}`}</span>}
          </span>
        </div>
        <div className={CELL_DIVIDED}>
          <Tile>{copied ? <Check className="size-3.5 text-emerald" /> : <Mail className="size-3.5" />}</Tile>
          <button type="button" onClick={() => copy(profile.email)} className="truncate text-left transition-colors hover:text-lily">
            {copied ? "¡Correo copiado!" : profile.email}
          </button>
        </div>
        <div className={CELL}>
          <Tile>
            <AtSign className="size-3.5" />
          </Tile>
          <a href={github} target="_blank" rel="noopener noreferrer" className="truncate transition-colors hover:text-lily">
            github.com/{profile.handle}
          </a>
        </div>
      </div>
    </div>
  );
}
