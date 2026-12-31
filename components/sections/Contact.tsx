import { Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SketchOutline } from "@/components/ui/SketchOutline";
import { profile } from "@/lib/data/portfolio";
import { useCopy } from "@/lib/use-copy";

export default function Contact() {
  const { copied, copy } = useCopy(2000);
  return (
    <section id="contact" className="screen-line-top scroll-mt-16">
      <SectionHeader title="Hablemos" />
      <div className="flex flex-col items-center px-4 py-10 text-center sm:px-6 sm:py-12">
        <p className="max-w-md text-[13px] leading-relaxed text-muted sm:text-sm">
          ¿Tienes una idea, una vacante o algo que valga la pena construir juntos? Escríbeme. Leo todos los mensajes.
        </p>
        <button
          type="button"
          onClick={() => copy(profile.email)}
          className="group relative mt-5 inline-flex h-10 max-w-full cursor-pointer items-center gap-2.5 border border-border bg-bg px-4 text-xs font-medium text-fg pixel-shadow hover:border-lily/60 hover:text-lily sm:h-11 sm:text-sm"
        >
          <SketchOutline seed={88} over={4} />
          <span className="relative size-6 shrink-0 overflow-hidden border border-border bg-surface">
            <img src={profile.avatar} alt="" className="absolute inset-0 size-full object-cover [image-rendering:pixelated]" />
          </span>
          {copied ? (
            <>
              <Check className="size-4 text-emerald" />
              <span>¡Correo copiado!</span>
            </>
          ) : (
            <span className="truncate">Saluda · {profile.email}</span>
          )}
        </button>
      </div>
    </section>
  );
}
