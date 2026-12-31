// Notas a mano en el margen (>= 1100px). Van justo después del divisor, antes de la sección.
const NOTES = {
  work: { rotate: -5, d: "M5 12 Q31 4 82 7 M23 14 Q48 9 71 11" },
  projects: { rotate: -4, d: "M14 9 Q32 6 38 9 C53 16 52 0 44 5 S52 15 59 10 Q65 6 77 8" },
  stack: { rotate: 3, d: "M9 10 Q17 3 26 9 T44 9 T62 9 T80 8" },
  contact: { rotate: -6, d: "M17 9 Q29 6 39 9 C40 0 51 2 45 14 C58 6 51 1 46 7 M55 9 Q63 7 73 9" },
};

export function MarginNote({ variant, text }: { variant: keyof typeof NOTES; text: string }) {
  const note = NOTES[variant];
  return (
    <aside aria-hidden="true" className="pointer-events-none relative hidden h-0 select-none min-[1100px]:block">
      <span
        className="absolute top-3 right-full mr-5 flex w-28 flex-col items-center font-handwritten text-[21px] leading-none whitespace-nowrap text-muted"
        style={{ transform: `rotate(${note.rotate}deg)` }}
      >
        {text}
        <svg viewBox="0 0 90 18" className="w-20 text-lily/75" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.4">
          <path d={note.d} />
        </svg>
      </span>
    </aside>
  );
}
