import { useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/sound";

/** Copia al portapapeles con sonido y estado "copiado"; si falla abre `fallbackHref`. */
export function useCopy(ms = 1800) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (text: string, fallbackHref = `mailto:${text}`) => {
    try {
      await navigator.clipboard.writeText(text);
      sfx.copy();
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), ms);
    } catch {
      window.location.href = fallbackHref;
    }
  };

  return { copied, copy };
}
