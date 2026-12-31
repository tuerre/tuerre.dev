import { useEffect, useState } from "react";

const ITEMS = [
  { id: "home", label: "Inicio" },
  { id: "activity", label: "Actividad" },
  { id: "about", label: "Sobre mí" },
  { id: "projects", label: "Proyectos" },
  { id: "experience", label: "Experiencia" },
  { id: "stack", label: "Stack" },
  { id: "writing", label: "Blog" },
  { id: "contact", label: "Contacto" },
];

function initialFor(pathname: string) {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/blog")) return "writing";
  if (pathname.startsWith("/how-i-work")) return "about";
  return "home";
}

export default function IndexRail({ pathname }: { pathname: string }) {
  const [active, setActive] = useState(() => initialFor(pathname));
  const home = pathname === "/";

  useEffect(() => {
    if (!home) return;
    const spy = () => {
      const y = window.scrollY + 200;
      const current = [...ITEMS].reverse().find((item) => {
        const el = document.getElementById(item.id);
        return el && y >= el.offsetTop;
      });
      setActive(current?.id ?? "home");
    };
    window.addEventListener("scroll", spy, { passive: true });
    spy();
    return () => window.removeEventListener("scroll", spy);
  }, [home]);

  return (
    <aside aria-label="Índice de la página" className="pointer-events-none fixed inset-0 z-40 hidden lg:block print:hidden">
      <nav className="pointer-events-auto absolute top-[20vh] left-[calc(50%+24rem+2rem)] flex flex-col gap-3">
        <p className="text-[10px] font-bold tracking-[0.2em] text-dim/70 uppercase">Índice</p>
        <ul className="flex flex-col gap-2">
          {ITEMS.map((item) => {
            const on = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  data-scroll-offset="-64"
                  aria-current={on ? "true" : undefined}
                  className={`group flex items-center text-xs font-medium tracking-wider transition-colors ${on ? "text-fg" : "text-dim/70 hover:text-lily"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-[1.5px] transition-all duration-300 ease-out ${on ? "mr-2 w-3 bg-lily" : "mr-0 w-0 bg-lily/70 group-hover:mr-2 group-hover:w-2.5"}`}
                  />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
