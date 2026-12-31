import { Check, FileText, Mail } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { profile, socials } from "@/lib/data/portfolio";
import { ICON_SQUARE } from "@/lib/ui";
import { useCopy } from "@/lib/use-copy";

export default function SocialStrip() {
  const { copied, copy } = useCopy();

  return (
    <div className="screen-line-bottom relative px-3 py-3 sm:px-5 sm:py-3.5">
      <div aria-hidden="true" className="pointer-events-none absolute -top-2 right-full mr-4 hidden w-20 flex-col items-end lg:flex">
        <span className="-rotate-6 font-handwritten text-xl leading-none text-dim">sígueme</span>
        <svg viewBox="0 0 42 28" className="mt-0.5 mr-1 w-9 text-dim/70" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 3 C 18 5, 28 12, 33 24" />
          <path d="M27 21 L33 24 L37 18" />
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {socials.map((social) => {
          if (social.id === "email") {
            return (
              <button
                key={social.id}
                type="button"
                onClick={() => copy(profile.email)}
                aria-label={`Copiar el correo ${profile.email}`}
                title={copied ? "¡Copiado!" : "Copiar correo"}
                className={ICON_SQUARE}
              >
                {copied ? <Check className="size-3.5 text-emerald" /> : <Mail className="size-3.5" />}
              </button>
            );
          }
          const external = social.id !== "cv";
          return (
            <a
              key={social.id}
              href={social.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              title={social.label}
              className={ICON_SQUARE}
            >
              {social.id === "cv" ? <FileText className="size-3.5" /> : <BrandIcon name={social.id} />}
            </a>
          );
        })}
      </div>
    </div>
  );
}
