import type { CSSProperties } from "react";
import {
  Bot, Boxes, Braces, Cloud, CodeXml, Database, GitBranch, HardDrive, PenTool, Plug, Rocket, Sparkles, SquarePen, SquareTerminal, Workflow, type LucideIcon,
} from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { stack } from "@/lib/data/portfolio";

/** Iconos de marca en public/icons (máscara teñida con el color). */
const BRANDS: Record<string, [file: string, color: string]> = {
  JavaScript: ["javascript", "#f7df1e"],
  TypeScript: ["typescript", "#3178c6"],
  Python: ["python", "#3776ab"],
  HTML: ["html5", "#f06529"],
  CSS: ["css", "#2999db"],
  React: ["react", "#61dafb"],
  "React Native": ["react", "#61dafb"],
  "Next.js": ["nextjs", "#a1a1aa"],
  "Node.js": ["nodejs", "#5fa04e"],
  "Express.js": ["express", "#a1a1aa"],
  Vite: ["vitejs", "#646cff"],
  "Tailwind CSS": ["tailwindcss", "#06b6d4"],
  PostgreSQL: ["postgresql", "#5086b5"],
  "Prisma ORM": ["prisma", "#818cf8"],
  Angular: ["angular", "#dd0031"],
  Bootstrap: ["bootstrap", "#7952b3"],
  Claude: ["claude", "#d97757"],
  Vercel: ["vercel", "#a1a1aa"],
  Jira: ["jira", "#2684ff"],
  Firebase: ["firebase", "#ffca28"],
  "Testing Libraries": ["testinglibrary", "#e33332"],
  GraphQL: ["graphql", "#e535ab"],
  Supabase: ["supabase", "#3ecf8e"],
};

const ICONS: Record<string, [Icon: LucideIcon, color?: string]> = {
  SQL: [Database],
  Codex: [SquareTerminal],
  Astro: [Rocket, "#ff5d01"],
  "Discord.js": [Bot, "#5865f2"],
  "LLM APIs": [Sparkles],
  "Agent Workflows": [Workflow],
  "Prompt Engineering": [SquarePen],
  Git: [GitBranch, "#f05032"],
  "CI/CD": [Boxes],
  "AWS S3": [HardDrive, "#ff9900"],
  "AWS RDS": [Database, "#ff9900"],
  Cloudflare: [Cloud, "#f38020"],
  Figma: [PenTool, "#a259ff"],
  "VS Code": [CodeXml, "#2999db"],
  "REST APIs": [Plug],
  MongoDB: [Database, "#47a248"],
  TypeORM: [Braces, "#fe0803"],
  MySQL: [Database, "#4479a1"],
  "SQL Server": [Database, "#cc2927"],
};

function Pill({ name }: { name: string }) {
  const brand = BRANDS[name];
  const [Icon, color] = ICONS[name] ?? [Braces];
  const tint = brand?.[1] ?? color;
  return (
    <span
      className="stack-pill inline-flex h-6 max-w-full items-center gap-1.5 rounded-md px-2 font-mono text-[11px] font-medium select-none"
      style={tint ? ({ "--stack-color": tint } as CSSProperties) : undefined}
    >
      {brand ? (
        <span
          aria-hidden="true"
          className="stack-pill-icon size-3.5 shrink-0"
          style={{ mask: `url(/icons/${brand[0]}.svg) center / contain no-repeat` }}
        />
      ) : name === "GitHub" ? (
        <BrandIcon name="github" className="size-3.5 shrink-0" />
      ) : (
        <Icon aria-hidden="true" className="size-3.5 shrink-0 text-muted" style={color ? { color } : undefined} />
      )}
      <span>{name}</span>
    </span>
  );
}

export default function Stack() {
  const total = stack.reduce((sum, g) => sum + g.items.length, 0);
  return (
    <section id="stack" className="screen-line-top screen-line-bottom scroll-mt-16">
      <SectionHeader title="Stack">
        <span className="font-mono text-[11px] text-dim">{total} habilidades y herramientas</span>
      </SectionHeader>
      <div>
        {stack.map((group, i) => (
          <div key={group.group} className="grid border-b border-line last:border-b-0 sm:grid-cols-[12rem_1fr]">
            <div className="flex items-center gap-2 px-3 py-2 sm:border-r sm:border-dashed sm:border-line sm:px-5 sm:py-2.5">
              <span className="font-mono text-[11px] text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[13px] font-medium text-fg">{group.group}</h3>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 px-3 pt-0.5 pb-2.5 sm:px-5 sm:py-2.5">
              {group.items.map((item) => (
                <Pill key={item} name={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
