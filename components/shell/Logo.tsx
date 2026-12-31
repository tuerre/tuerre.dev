// "JD." en píxeles (rejilla de 8px).
export function Logo() {
  return (
    <svg
      viewBox="0 0 112 40"
      className="h-4 w-auto text-fg transition-colors duration-200 group-hover:text-lily sm:h-5"
      fill="currentColor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="8" y="0" width="40" height="8" />
      <rect x="32" y="8" width="8" height="24" />
      <rect x="8" y="32" width="24" height="8" />
      <rect x="0" y="24" width="8" height="8" />
      <rect x="56" y="0" width="8" height="40" />
      <rect x="64" y="0" width="24" height="8" />
      <rect x="64" y="32" width="24" height="8" />
      <rect x="88" y="8" width="8" height="24" />
      <rect x="104" y="32" width="8" height="8" className="fill-lily" />
    </svg>
  );
}
