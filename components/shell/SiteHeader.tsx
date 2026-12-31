import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Check, Volume2, VolumeX } from "lucide-react";
import { Logo } from "./Logo";
import { profile } from "@/lib/data/portfolio";
import { sfx, setTrack, toggle, toggleSfx, TRACKS, useAudioState } from "@/lib/sound";
import { bindThemeHotkey, revealTheme } from "@/lib/effects/theme-reveal";
import { useTheme } from "@/lib/theme";

const ICON_BUTTON =
  "group grid size-8 cursor-pointer place-items-center rounded-md transition-colors duration-200 hover:bg-muted-bg/80 active:scale-95";

export default function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();
  const { playing, sfxEnabled, trackId } = useAudioState();
  const [menu, setMenu] = useState(false);
  const themeButton = useRef<HTMLButtonElement>(null);
  const audioBox = useRef<HTMLDivElement>(null);
  const dark = resolvedTheme === "dark";

  useEffect(() => (themeButton.current ? bindThemeHotkey(themeButton.current) : undefined), []);

  useEffect(() => {
    if (!menu) return;
    const outside = (e: PointerEvent) => {
      if (!audioBox.current?.contains(e.target as Node)) setMenu(false);
    };
    const escape = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("keydown", escape);
    };
  }, [menu]);

  const toggleTheme = () => {
    // Se lee del DOM: es la verdad aunque la isla aún no se haya sincronizado.
    const isDark = document.documentElement.classList.contains("dark");
    sfx.switchTheme(!isDark);
    revealTheme(themeButton.current, () => flushSync(() => setTheme(isDark ? "light" : "dark")));
  };

  return (
    <header className="sticky top-0 z-50 bg-bg/85 px-1 backdrop-blur-md sm:px-2 print:hidden">
      <div className="portfolio-shell screen-line-top screen-line-bottom screen-line-border-top screen-line-border-bottom flex h-[var(--header-height)] items-center gap-2 border-x border-border pr-2 pl-3 sm:gap-3 sm:pr-3 sm:pl-4">
        <a href="/#home" className="group flex items-center gap-2" aria-label={`${profile.name} — Inicio`}>
          <Logo />
        </a>
        <div className="flex-1" />
        <a
          href="/#contact"
          onClick={() => sfx.tick()}
          className="group inline-flex items-center gap-1.5 border border-border bg-muted-bg/50 px-2 py-0.5 font-pixel text-[11px] leading-none text-fg pixel-shadow-sm transition-colors hover:border-lily/60 hover:text-lily sm:px-2.5 sm:py-1 sm:text-xs"
        >
          <span className="relative flex size-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping bg-emerald opacity-75" />
            <span className="relative inline-flex size-1.5 bg-emerald" />
          </span>
          <span>Hablemos</span>
        </a>
        <span className="h-5 w-px bg-border" aria-hidden="true" />

        <div
          ref={audioBox}
          className="relative"
          onContextMenu={(e) => {
            e.preventDefault();
            setMenu((open) => !open);
          }}
        >
          <button
            type="button"
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? "Pausar la música ambiental" : "Reproducir música ambiental"}
            title="Clic para el sonido · Clic derecho para cambiar la pista"
            className={`${ICON_BUTTON} ${playing ? "text-fg" : "text-muted hover:text-fg"}`}
          >
            {playing ? (
              <Volume2 className="size-4 transition-transform duration-200 group-hover:scale-105" />
            ) : (
              <VolumeX className="size-4 transition-transform duration-200 group-hover:scale-105" />
            )}
          </button>
          {menu && (
            <div
              role="menu"
              aria-label="Ajustes de audio"
              className="absolute top-full right-0 z-50 mt-2 w-44 border border-border bg-bg p-1 font-mono text-xs pixel-shadow-sm"
            >
              <p className="px-2 py-1 text-[10px] tracking-wider text-dim uppercase">Música ambiental</p>
              {TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={track.id === trackId}
                  onClick={() => {
                    setTrack(track.id);
                    setMenu(false);
                  }}
                  className={`flex w-full items-center justify-between px-2 py-1.5 text-left transition-colors hover:bg-muted-bg ${track.id === trackId ? "text-fg" : "text-muted"}`}
                >
                  <span>{track.label}</span>
                  {track.id === trackId && <Check className="size-3 text-fg" />}
                </button>
              ))}
              <div className="my-1 border-t border-line" />
              <button
                type="button"
                role="menuitemcheckbox"
                aria-checked={sfxEnabled}
                onClick={toggleSfx}
                className="flex w-full items-center justify-between px-2 py-1.5 text-left text-muted transition-colors hover:bg-muted-bg hover:text-fg"
              >
                <span>Clics de interfaz</span>
                <span className={sfxEnabled ? "text-emerald" : "text-dim"}>{sfxEnabled ? "Sí" : "No"}</span>
              </button>
            </div>
          )}
        </div>

        <button
          ref={themeButton}
          type="button"
          onClick={toggleTheme}
          aria-label="Cambiar tema (D)"
          title="Cambiar tema (D)"
          className={`${ICON_BUTTON} text-muted hover:text-fg`}
        >
          <svg
            viewBox="0 0 24 24"
            className={`size-[15px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${dark ? "rotate-180" : "rotate-0"}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 3.5a8.5 8.5 0 0 0 0 17Z" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </div>
    </header>
  );
}
