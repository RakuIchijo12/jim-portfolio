"use client";

import { useEffect } from "react";
import { earn, setWanted, showHelp } from "@/app/lib/game";
import { toggleTheme } from "@/app/lib/theme";

export type Cheat = { code: string; effect: string; run: () => void };

/** Typed anywhere on the page (outside a text field), like the old days. */
export const CHEATS: Cheat[] = [
  {
    code: "HIREME",
    effect: "Maximum wanted level",
    run: () => {
      setWanted(5);
      showHelp("Cheat activated", "Maximum wanted level. Recruiters are on the way: head to *Contact*.", "cheat");
    },
  },
  {
    code: "PAYDAY",
    effect: "+$1,000,000",
    run: () => {
      earn(1_000_000);
      showHelp("Cheat activated", "*+$1,000,000.* Spend it on a good engineer.", "cheat");
    },
  },
  {
    code: "TIMEWARP",
    effect: "Switch day and night",
    run: () => {
      toggleTheme();
      showHelp("Cheat activated", "Time of day changed. Type *TIMEWARP* again to go back.", "cheat");
    },
  },
];

const LONGEST = Math.max(...CHEATS.map((c) => c.code.length));

/** Listens for the codes. Renders nothing. */
export default function Cheats() {
  useEffect(() => {
    let typed = "";
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.key.length !== 1) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      typed = (typed + event.key.toUpperCase()).slice(-LONGEST);
      const hit = CHEATS.find((c) => typed.endsWith(c.code));
      if (hit) {
        typed = "";
        hit.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return null;
}
