import { about } from "@/lib/data/portfolio";
import { TEXT_LINK } from "@/lib/ui";

/** Convierte `[texto](url)` en enlaces. */
function rich(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const external = /^https?:/.test(link[2]);
    return (
      <a key={i} href={link[2]} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={TEXT_LINK}>
        {link[1]}
      </a>
    );
  });
}

export default function About() {
  return (
    <section id="about" className="screen-line-top screen-line-bottom scroll-mt-16">
      <div className="screen-line-bottom px-3 py-3 sm:px-5 sm:py-4">
        <h2 className="font-handwritten text-2xl leading-none text-fg sm:text-3xl">
          ¡Hola a todos<span className="text-lily">!</span>
        </h2>
      </div>
      <ul className="list-disc space-y-3 py-4 pr-3 pl-7 text-sm leading-relaxed font-medium text-fg marker:text-fg/25 sm:py-5 sm:pr-5 sm:pl-9 sm:text-[15px]">
        {about.map((item) => (
          <li key={item} className="pl-1">
            {rich(item)}
          </li>
        ))}
      </ul>
    </section>
  );
}
