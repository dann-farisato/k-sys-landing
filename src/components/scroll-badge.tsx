/* Rotating circular caption, lifted from the reference's SCROLL mark.
   Pure SVG textPath — no library, no layout cost. */
export function ScrollBadge() {
  return (
    <a
      href="#modules"
      aria-label="Scroll to the modules"
      className="group relative grid size-28 place-items-center"
    >
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path
            id="badge-arc"
            d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
            fill="none"
          />
        </defs>
        <text
          className="fill-bone-soft transition-colors group-hover:fill-orange"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            letterSpacing: "0.34em",
            textTransform: "uppercase",
          }}
        >
          <textPath href="#badge-arc" startOffset="0">
            Scroll · The system · Scroll · The system ·
          </textPath>
        </text>
      </svg>
      <span className="block h-8 w-px bg-bone-soft transition-colors group-hover:bg-orange" />
    </a>
  );
}
