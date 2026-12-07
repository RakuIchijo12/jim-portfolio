import type { BlipKind } from "@/app/components/ui/game-icons";

/**
 * The places a visitor passes through on a page, in order: each one is a
 * blip on the minimap, an objective line at the bottom of the screen, and
 * (on the home page) a payout the first time it is found.
 */
export type Stop = {
  /** The id of the section on the page. */
  id: string;
  label: string;
  blip: BlipKind;
  /** *word* is highlighted, like a destination in a mission objective. */
  objective: string;
  reward?: number;
  tip?: { title: string; body: string };
};

export const HOME_STOPS: Stop[] = [
  // The title screen has its own "scroll to start"; objectives begin after it.
  { id: "home", label: "Home", blip: "home", objective: "" },
  {
    id: "about",
    label: "Profile",
    blip: "profile",
    objective: "Check the *player profile*.",
    reward: 2500,
    tip: { title: "Character switch", body: "Flip the player card between *on duty* and *off duty*." },
  },
  {
    id: "stack",
    label: "Arsenal",
    blip: "arsenal",
    objective: "Pick a weapon from the *arsenal*.",
    reward: 5000,
    tip: { title: "Weapon wheel", body: "Hover a slot, or focus the wheel and use the *arrow keys*, to switch loadouts." },
  },
  {
    id: "projects",
    label: "Missions",
    blip: "missions",
    objective: "Choose a *mission* to play.",
    reward: 10000,
    tip: { title: "Tip", body: "Each mission opens a full case study. Press [Ctrl K] or [/] to jump anywhere." },
  },
  { id: "experience", label: "Career", blip: "career", objective: "Follow the *route* so far.", reward: 7500 },
  {
    id: "services",
    label: "Contracts",
    blip: "contract",
    objective: "Pick a *contract* to take on.",
    reward: 15000,
    tip: { title: "Contracts", body: "*Take a contract* and your message to Jimuel is already half written." },
  },
  {
    id: "contact",
    label: "Contact",
    blip: "contact",
    objective: "Send Jimuel a *message*.",
    reward: 25000,
    tip: { title: "Final mission", body: "Text Jimuel from the *phone*. Replies come within 24 hours." },
  },
];

export function missionStops(hasRoute: boolean): Stop[] {
  return [
    { id: "cs-cover", label: "Briefing", blip: "brief", objective: "Read the *mission briefing*." },
    { id: "cs-overview", label: "Intel", blip: "intel", objective: "Study the *intel*." },
    ...(hasRoute
      ? [{ id: "cs-architecture", label: "The route", blip: "route" as const, objective: "Follow *the route* the data takes." }]
      : []),
    { id: "cs-screens", label: "Surveillance", blip: "intel", objective: "Review the *surveillance* shots." },
    { id: "cs-features", label: "Objectives", blip: "goal", objective: "Tick off the *objectives*." },
    { id: "cs-stack", label: "Loadout", blip: "loadout", objective: "Inspect the *loadout*, then finish the mission." },
  ];
}
