import { createStore } from "@/app/lib/store";

/**
 * The light game layer over the portfolio: a cash counter and a wanted
 * level that grow as a visitor discovers each section, the help box in the
 * corner, the big banner for a finished mission, and the cheat codes.
 * Plain external stores, so the HUD reads them without React owning them,
 * and the run survives route changes and reloads within one session.
 */

export type Game = {
  /** Sections and missions found this session, in the order found. */
  found: readonly string[];
  cash: number;
  /** 0 to 5 stars. */
  wanted: number;
  /** The last payout, keyed so each one pops once. */
  pop: { id: number; amount: number } | null;
};

const EMPTY: Game = { found: [], cash: 0, wanted: 0, pop: null };
const KEY = "jdr-game";

function restore(): Game {
  if (typeof window === "undefined") return EMPTY;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Partial<Game> | null;
    if (!saved || !Array.isArray(saved.found)) return EMPTY;
    return {
      found: saved.found.filter((x): x is string => typeof x === "string"),
      cash: Number(saved.cash) || 0,
      wanted: Math.min(5, Math.max(0, Number(saved.wanted) || 0)),
      pop: null,
    };
  } catch {
    return EMPTY;
  }
}

export const gameStore = createStore<Game>(restore());
export const serverGame = () => EMPTY;

function commit(next: Game) {
  gameStore.set(next);
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ found: next.found, cash: next.cash, wanted: next.wanted }));
  } catch {
    /* storage blocked: the run lasts for this page only */
  }
}

let popId = 0;

/** Pays out once per key. Returns false when it was already found. */
export function discover(key: string, amount: number, star = true) {
  const g = gameStore.get();
  if (g.found.includes(key)) return false;
  commit({
    found: [...g.found, key],
    cash: g.cash + amount,
    wanted: star ? Math.min(5, g.wanted + 1) : g.wanted,
    pop: amount > 0 ? { id: ++popId, amount } : g.pop,
  });
  return true;
}

export function earn(amount: number) {
  const g = gameStore.get();
  commit({ ...g, cash: g.cash + amount, pop: { id: ++popId, amount } });
}

export function setWanted(stars: number) {
  const g = gameStore.get();
  commit({ ...g, wanted: Math.min(5, Math.max(0, stars)) });
}

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/* ── Help box ─────────────────────────────────────────────────────────── */

export type Help = {
  id: number;
  title: string;
  /** *word* is highlighted and [Key] is drawn as a key cap. */
  body: string;
  tone: "tip" | "cheat" | "reward";
};

export const helpStore = createStore<Help | null>(null);
let helpId = 0;

export function showHelp(title: string, body: string, tone: Help["tone"] = "tip") {
  helpStore.set({ id: ++helpId, title, body, tone });
}

export const dismissHelp = () => helpStore.set(null);

/* ── Banner ───────────────────────────────────────────────────────────── */

export type Banner = { id: number; title: string; sub: string };

export const bannerStore = createStore<Banner | null>(null);
let bannerId = 0;

export function showBanner(title: string, sub: string) {
  bannerStore.set({ id: ++bannerId, title, sub });
}

export const clearBanner = () => bannerStore.set(null);

/* ── Phone ────────────────────────────────────────────────────────────── */

export const phoneStore = createStore(false);
export const openPhone = () => phoneStore.set(true);
export const closePhone = () => phoneStore.set(false);

/* ── A message started elsewhere ──────────────────────────────────────── */

/**
 * A text the visitor began somewhere else on the page (a contract card, the
 * plan board): the phone picks it up the next time it renders, so the
 * message is already half written when they get there.
 */
export type Draft = { id: number; topic: string; body: string };

export const draftStore = createStore<Draft | null>(null);
let draftId = 0;

export function startDraft(topic: string, body: string) {
  draftStore.set({ id: ++draftId, topic, body });
}

export const clearDraft = () => draftStore.set(null);

/** A message about one of the missions, started from its case study. */
export function startMissionDraft(name: string) {
  startDraft(
    `Something like ${name}`,
    `Hi Jimuel! I just read about ${name} and I'd like to build something like it. Here's what we need: `,
  );
}

/* ── HUD on or off ────────────────────────────────────────────────────── */

/* For visitors who would rather just read: hides the minimap, the cash,
   the tips and the objective line. The boot script in the layout restores
   the choice before first paint, so the HUD never flashes on. */
const hudOnAtLoad = typeof document === "undefined" || !document.documentElement.classList.contains("hud-off");

export const hudStore = createStore<boolean>(hudOnAtLoad);

export function setHud(on: boolean) {
  document.documentElement.classList.toggle("hud-off", !on);
  try {
    localStorage.setItem("hud", on ? "on" : "off");
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
  hudStore.set(on);
}

export const toggleHud = () => setHud(!hudStore.get());
