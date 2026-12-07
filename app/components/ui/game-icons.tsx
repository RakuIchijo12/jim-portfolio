/**
 * The HUD's own icon set: map blips, wanted stars, phone status glyphs and
 * a few action marks. Solid shapes, because blips are drawn small and need
 * to read at a glance, like the ones on a game's radar.
 */

type P = { className?: string };

export type BlipKind =
  | "home"
  | "profile"
  | "arsenal"
  | "missions"
  | "career"
  | "contract"
  | "contact"
  | "brief"
  | "route"
  | "intel"
  | "goal"
  | "loadout";

export function Blip({ kind, className = "h-3.5 w-3.5" }: { kind: BlipKind } & P) {
  switch (kind) {
    case "home":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <path d="M8 1.6 15 7.6h-2.2V14H9.6v-4H6.4v4H3.2V7.6H1Z" />
        </svg>
      );
    case "profile":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <circle cx="8" cy="4.6" r="3.1" />
          <path d="M1.8 15c.4-3.7 3-6 6.2-6s5.8 2.3 6.2 6Z" />
        </svg>
      );
    case "arsenal":
    case "loadout":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="8" cy="8" r="5" />
          <path d="M8 0.5v4M8 11.5v4M0.5 8h4M11.5 8h4" strokeLinecap="round" />
        </svg>
      );
    case "missions":
    case "goal":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <path d="M3 1h1.8v14H3Z" />
          <path d="M4.8 1.8h9.4l-2.4 3.4 2.4 3.4H4.8Z" />
        </svg>
      );
    case "career":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <path d="M5.6 2h4.8c.6 0 1 .4 1 1v1.4H15V14H1V4.4h3.6V3c0-.6.4-1 1-1Zm.8 1.6v.8h3.2v-.8Z" />
        </svg>
      );
    case "contract":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <path d="M7.1 1h1.8v1.4c1.6.2 2.8 1 3.3 2.4l-1.7.7c-.4-.9-1.1-1.3-2.4-1.3-1.2 0-1.9.4-1.9 1.1 0 .7.6 1 2.1 1.3 2.4.5 4 1.2 4 3.3 0 1.6-1.2 2.7-3.4 2.9V15H7.1v-1.2C5.3 13.6 4 12.7 3.5 11.2l1.8-.6c.4 1 1.3 1.6 2.7 1.6 1.4 0 2.1-.5 2.1-1.2 0-.8-.7-1.1-2.3-1.4C5.6 9.1 4.2 8.4 4.2 6.4c0-1.5 1.1-2.6 2.9-2.9Z" />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <path d="M4.2 1.2 6.4 4c.4.5.3 1.2-.1 1.6l-1 .9a8.6 8.6 0 0 0 4.2 4.2l.9-1c.4-.4 1.1-.5 1.6-.1l2.8 2.2c.5.4.5 1.1.1 1.6l-1.2 1.3c-.6.6-1.5.8-2.3.5A13.4 13.4 0 0 1 .8 4.6C.5 3.8.7 2.9 1.3 2.3L2.6 1.1c.5-.4 1.2-.4 1.6.1Z" />
        </svg>
      );
    case "brief":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <path d="M3 1h7l3 3v11H3Zm2 6v1.4h6V7Zm0 3v1.4h6V10Z" />
        </svg>
      );
    case "route":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="3.5" cy="12.5" r="2" fill="currentColor" stroke="none" />
          <circle cx="12.5" cy="3.5" r="2" fill="currentColor" stroke="none" />
          <path d="M3.5 10V7.5a2 2 0 0 1 2-2h5" />
        </svg>
      );
    case "intel":
      return (
        <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
          <path d="M1 4h3l1.4-2h5.2L12 4h3v10H1Zm7 2.4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
      );
  }
}

/** A wanted star, lit or empty. */
export function Star({ lit, className = "h-4 w-4" }: { lit: boolean } & P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" data-lit={lit}>
      <path
        d="m12 2.2 2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.1l-6.1 3.5 1.5-6.8-5.2-4.6 6.9-.7Z"
        fill={lit ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={lit ? 0 : 1.6}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SignalIcon({ className = "h-3 w-4" }: P) {
  return (
    <svg viewBox="0 0 18 12" className={className} aria-hidden="true" fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="0.8" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
      <rect x="10" y="3" width="3" height="9" rx="0.8" />
      <rect x="15" y="0" width="3" height="12" rx="0.8" />
    </svg>
  );
}

export function BatteryIcon({ className = "h-3 w-6" }: P) {
  return (
    <svg viewBox="0 0 26 12" className={className} aria-hidden="true">
      <rect x="0.75" y="0.75" width="21.5" height="10.5" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
      <rect x="2.5" y="2.5" width="15" height="7" rx="1.6" fill="currentColor" />
      <path d="M24 4v4" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function PhoneGlyph({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2" width="12" height="20" rx="2.6" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}

/** The interaction menu: a list with a selected row. */
export function MenuListIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 5h16M4 12h16M4 19h10" />
    </svg>
  );
}

export function SendIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M3.4 20.6 21.5 12 3.4 3.4l-.1 6.7L15 12 3.3 13.9Z" />
    </svg>
  );
}

export function PinIcon({ className = "h-3.5 w-3.5" }: P) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
      <path d="M8 .8a5.4 5.4 0 0 0-5.4 5.4C2.6 10.3 8 15.2 8 15.2s5.4-4.9 5.4-9A5.4 5.4 0 0 0 8 .8Zm0 7.4a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
    </svg>
  );
}

export function PlayIcon({ className = "h-3.5 w-3.5" }: P) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
      <path d="M4 2.2v11.6c0 .6.7 1 1.2.7l9.1-5.8c.5-.3.5-1 0-1.4L5.2 1.5c-.5-.3-1.2 0-1.2.7Z" />
    </svg>
  );
}

/** The HUD switch: a screen with the minimap's player arrow on it. */
export function HudIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3.5" width="18" height="14" rx="2.5" />
      <path d="m12 7.2 3.2 6.6-3.2-1.7-3.2 1.7Z" fill="currentColor" strokeWidth="1.4" />
      <path d="M8.5 21h7" />
    </svg>
  );
}
