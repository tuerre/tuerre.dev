/** Destello azul que recorre sin parar el borde del elemento padre (que debe ser `relative`). */
const TRAILS = [
  { length: 30, color: "var(--lily)", opacity: 0.3 },
  { length: 18, color: "var(--lily)", opacity: 0.7 },
  { length: 6, color: "#c5dafe", opacity: 1 },
];

export function BorderBeam({ radius, className = "", duration = 3 }: { radius: number; className?: string; duration?: number }) {
  return (
    <svg aria-hidden="true" className={`border-beam ${className}`}>
      <rect className="border-beam-base" width="100%" height="100%" rx={radius} />
      {TRAILS.map(({ length, color, opacity }) => (
        <rect
          key={length}
          className="border-beam-run"
          width="100%"
          height="100%"
          rx={radius}
          pathLength={100}
          stroke={color}
          strokeOpacity={opacity}
          strokeDasharray={`${length} ${100 - length}`}
        >
          {/* Todos los tramos comparten la misma punta. */}
          <animate attributeName="stroke-dashoffset" from={length} to={length - 100} dur={`${duration}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </svg>
  );
}
