/**
 * The logo mark and a line icon per stack group. The mark is drawn from the
 * same Archivo cut as the titles (900, squeezed to 62%), converted to a
 * path so it renders the same as the favicon, before any font has loaded.
 */

const J =
  "M208 -12Q149 -12 103 7.5Q57 27 31 71.5Q5 116 5 190V242H182V200Q182 175 187 160Q192 145 211 145Q231 145 236 160Q241 175 241 200V688H424V191Q424 117 395 72Q366 27 317 7.5Q268 -12 208 -12Z";

/* A slanted "J" on a sunset tile, the same mark as the favicon. The tile
   is a CSS gradient (.mark), so no SVG ids repeat when it appears twice. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span className={`mark ${className}`} aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <g fill="#1C0A26" opacity="0.22">
          <rect x="0" y="45" width="64" height="2" />
          <rect x="0" y="50.5" width="64" height="2.6" />
          <rect x="0" y="56.5" width="64" height="3.2" />
        </g>
        <g transform="translate(4.5 0) skewX(-8)">
          <path d={J} transform="translate(20.3 55) scale(0.06286 -0.06286)" fill="#FFF4FB" />
          <path d={J} transform="translate(18.52 53.25) scale(0.06286 -0.06286)" fill="#1C0A26" />
        </g>
      </svg>
    </span>
  );
}

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
} as const;

export type GroupId = "frontend" | "backend" | "database" | "languages" | "ai" | "tools";

/** One line icon per group of the stack. */
export function GroupGlyph({ id, className = "h-5 w-5" }: { id: GroupId; className?: string }) {
  switch (id) {
    case "frontend":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <rect x="2.5" y="4" width="19" height="14" rx="2" />
          <path d="M2.5 8h19M5.5 6h.01M8 6h.01M9 21h6M12 18v3" />
        </svg>
      );
    case "backend":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <rect x="3" y="3.5" width="18" height="7" rx="1.5" />
          <rect x="3" y="13.5" width="18" height="7" rx="1.5" />
          <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
        </svg>
      );
    case "database":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
        </svg>
      );
    case "languages":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />
        </svg>
      );
    case "ai":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <circle cx="5" cy="6" r="1.8" />
          <circle cx="5" cy="18" r="1.8" />
          <circle cx="12" cy="12" r="2.2" />
          <circle cx="19" cy="6" r="1.8" />
          <circle cx="19" cy="18" r="1.8" />
          <path d="M6.6 7.2 10.2 10.6M6.6 16.8l3.6-3.4M13.8 10.6l3.6-3.4M13.8 13.4l3.6 3.4" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <rect x="2.5" y="4" width="19" height="16" rx="2" />
          <path d="m6.5 9 3 3-3 3M12 15h5" />
        </svg>
      );
  }
}
