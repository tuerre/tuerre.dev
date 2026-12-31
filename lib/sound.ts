// Sonidos de interfaz sintetizados + música ambiental (singleton compartido por todas las islas).
import { useSyncExternalStore } from 'react';
let ac: AudioContext | null = null;
function ctx() {
  if (!ac) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ac = new AC();
  }
  if (ac!.state === 'suspended') ac!.resume().catch(() => {});
  return ac!;
}
function tone(type: OscillatorType, from: number, to: number, glide: number, vol: number, decay: number, stop: number) {
  const a = ctx(); if (!a) return;
  const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + glide);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + decay);
  o.connect(g); g.connect(a.destination);
  o.start(t); o.stop(t + stop);
}
/** Mechanical click: triangle thump + 12ms band-passed noise. */
function click(vol = 0.08) {
  const a = ctx(); if (!a) return;
  tone('triangle', 160, 55, 0.032, vol, 0.04, 0.045);
  const t = a.currentTime, len = Math.floor(0.012 * a.sampleRate);
  const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (2 * Math.random() - 1) * (1 - i / len);
  const src = a.createBufferSource(); src.buffer = buf;
  const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 1.6;
  const g = a.createGain();
  g.gain.setValueAtTime(0.65 * vol, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + 0.012);
  src.connect(bp); bp.connect(g); g.connect(a.destination); src.start(t);
}
/** Two-note chime D5 -> A5. */
function chime(vol = 0.055) {
  const a = ctx(); if (!a) return;
  const now = a.currentTime;
  [587.33, 880].forEach((f, i) => {
    const t = now + 0.055 * i, o = a.createOscillator(), g = a.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(1e-4, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(1e-4, t + 0.16);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.18);
  });
}

export const TRACKS = [
  { id: 'rain-piano', label: 'Lluvia + Melodía', sources: [{ src: '/audio/rain.mp3', volume: 0.24 }, { src: '/audio/melodia.mp3', volume: 0.18 }] },
  { id: 'rain', label: 'Solo lluvia', sources: [{ src: '/audio/rain.mp3', volume: 0.28 }] },
  { id: 'piano', label: 'Melodía suave', sources: [{ src: '/audio/melodia.mp3', volume: 0.22 }] },
] as const;

// Nothing is persisted: state resets on full reload. Call dispatch so islands re-render.
export const state = { playing: false, sfxEnabled: false, audioError: false, trackId: 'rain-piano' as string };
const serialize = () => `${state.playing}|${state.sfxEnabled}|${state.audioError}|${state.trackId}`;
const emit = () => window.dispatchEvent(new CustomEvent('audiochange', { detail: state }));
let els: HTMLAudioElement[] = [];
const dispose = () => { els.forEach((a) => { a.pause(); a.src = ''; }); els = []; };

export function play(id = state.trackId) {
  const track = TRACKS.find((t) => t.id === id) ?? TRACKS[0];
  state.audioError = false; dispose();
  els = track.sources.map(({ src, volume }) => { const a = new Audio(src); a.loop = true; a.volume = volume; a.preload = 'auto'; return a; });
  Promise.all(els.map((a) => a.play()))
    .then(() => { state.playing = true; state.sfxEnabled = true; emit(); })   // playing turns UI clicks on
    .catch(() => { dispose(); state.playing = false; state.audioError = true; emit(); });
}
export function pause() { els.forEach((a) => a.pause()); state.playing = false; state.sfxEnabled = false; emit(); }
export function toggle() { if (state.playing) { click(0.06); pause(); } else { click(0.07); play(); } }
export function setTrack(id: string) { state.trackId = id; emit(); if (state.playing) { click(0.065); play(id); } }
export function toggleSfx() { state.sfxEnabled = !state.sfxEnabled; if (state.sfxEnabled) click(0.07); emit(); }

export const sfx = {
  tick: () => state.sfxEnabled && click(0.08),                    // view toggles, "Let's talk"
  switchTheme: (toDark: boolean) => state.sfxEnabled && tone('sine', toDark ? 420 : 280, toDark ? 210 : 480, 0.065, 0.065, 0.075, 0.08), // call with !isCurrentlyDark, before toggling
  copy: () => state.sfxEnabled && chime(),                        // copy email/link
  flip: (opening: boolean) => state.sfxEnabled && tone('triangle', opening ? 220 : 280, opening ? 320 : 180, 0.045, 0.05, 0.055, 0.06), // accordion
};

const subscribe = (cb: () => void) => {
  window.addEventListener('audiochange', cb);
  return () => window.removeEventListener('audiochange', cb);
};
/** Re-renderiza la isla cuando cambia el estado de audio. */
export function useAudioState() {
  // Se deriva del snapshot (no de `state`) para que la hidratación coincida con el HTML del servidor.
  const [playing, sfxEnabled, audioError, trackId] = useSyncExternalStore(
    subscribe,
    serialize,
    () => 'false|false|false|rain-piano',
  ).split('|');
  return { playing: playing === 'true', sfxEnabled: sfxEnabled === 'true', audioError: audioError === 'true', trackId };
}
