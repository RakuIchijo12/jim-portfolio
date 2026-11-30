/**
 * Each project as a mission, shared by the home list, the cover collage,
 * the case study and the pager, so a project looks the same wherever it
 * appears: one hue, a codename, where it happened, a small cover image and
 * the route its data takes from the source to the screen.
 */
export type FlowNode = {
  /** What sits at this stage. */
  label: string;
  /** Which layer of the system it belongs to. */
  layer: string;
};

export type ProjectLook = {
  /** Identity hue for tags, rails and highlights. Decorative only. */
  accent: string;
  /** The mission's codename, set in the neon script. */
  codename: string;
  /** Where the mission took place. */
  location: string;
  /** A 1200px cover made from one of the project's screens. */
  thumb: string;
  /** Source to screen, in order. */
  flow: FlowNode[];
};

export const PROJECT_LOOKS: Record<string, ProjectLook> = {
  obsentry: {
    accent: "#4CB8FF",
    codename: "Tail the Fleet",
    location: "University of Mindanao",
    thumb: "/projects/obsentry/thumb.webp",
    flow: [
      { label: "GPS, gas and RFID", layer: "sensors" },
      { label: "Arduino", layer: "firmware" },
      { label: "HTTP / SSL module", layer: "transport" },
      { label: "Node.js + Express", layer: "server" },
      { label: "Socket.io", layer: "realtime" },
      { label: "Leaflet.js map", layer: "client" },
    ],
  },
  eingress: {
    accent: "#FFC23D",
    codename: "The Door Job",
    location: "Davao City",
    thumb: "/projects/eingress/thumb.webp",
    flow: [
      { label: "Door lock", layer: "device" },
      { label: "NestJS REST API", layer: "server" },
      { label: "PostgreSQL", layer: "database" },
      { label: "Angular admin", layer: "client" },
    ],
  },
  "velora-motors": {
    accent: "#FF4D5A",
    codename: "Red Line",
    location: "Davao City",
    thumb: "/projects/velora-motors/thumb.webp",
    flow: [
      { label: "Angular storefront", layer: "client" },
      { label: "Angular back office", layer: "client" },
      { label: "NestJS 11 API", layer: "server" },
      { label: "TypeORM", layer: "data access" },
      { label: "PostgreSQL on Neon", layer: "database" },
    ],
  },
  "marrea-erp": {
    accent: "#B07CFF",
    codename: "Property Empire",
    location: "Agusan del Sur",
    thumb: "/projects/marrea-erp/thumb.webp",
    flow: [
      { label: "Filament admin", layer: "client" },
      { label: "Livewire + Alpine.js", layer: "interface" },
      { label: "Laravel, 8 modules", layer: "server" },
      { label: "MySQL", layer: "database" },
    ],
  },
};

const FALLBACK: ProjectLook = {
  accent: "#FF2E88",
  codename: "Side Job",
  location: "Davao City",
  thumb: "",
  flow: [],
};

export function lookFor(id: string): ProjectLook {
  return PROJECT_LOOKS[id] ?? FALLBACK;
}

/** What an address bar shows: the host, plus the path for a GitHub link. */
export function displayUrl(link: string) {
  if (!link) return "localhost:8000";
  try {
    const url = new URL(link);
    const host = url.host.replace(/^www\./, "");
    const path = url.pathname.replace(/\/$/, "");
    return host === "github.com" ? `${host}${path}` : host;
  } catch {
    return link;
  }
}

/** "01", "02": mission numbers and counters. */
export const pad = (n: number) => String(n).padStart(2, "0");
