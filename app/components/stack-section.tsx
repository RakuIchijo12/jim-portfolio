"use client";

import { useRef, useState } from "react";
import { m } from "framer-motion";
import { stackGroups, totalTechnologies } from "@/app/lib/data";
import { pad } from "@/app/lib/project-looks";
import SectionHead from "@/app/components/ui/section-head";
import { ease, Reveal } from "@/app/components/ui/reveal";
import { TechIcon } from "@/app/components/ui/tech";
import { GroupGlyph, type GroupId } from "@/app/components/ui/glyphs";

const AI_ICON_PATHS: Record<string, string> = {
  claude: "/ai-icons/claude-color.png",
  codex: "/ai-icons/codex-color.png",
  openai: "/ai-icons/openai.png",
};

function iconSrc(icon: string, ai?: boolean) {
  return ai ? (AI_ICON_PATHS[icon] ?? `/stack-icons/${icon}.png`) : `/stack-icons/${icon}.png`;
}

const META: Record<GroupId, { layer: string; blurb: string }> = {
  frontend: { layer: "client", blurb: "Interfaces, design systems and the browser runtime." },
  backend: { layer: "server", blurb: "Frameworks and services that run the server side." },
  database: { layer: "storage", blurb: "Storage, querying and managed data platforms." },
  languages: { layer: "compiler", blurb: "The core languages everything else is written in." },
  ai: { layer: "assist", blurb: "Assistants and models woven into the daily workflow." },
  tools: { layer: "devops", blurb: "Version control, containers, editors and delivery." },
};

/* The wheel: one ring slot per group, a gap between slots, a hub inside. */
const R = 194;
const HUB = 98;
const GAP = 1.3;
const N = stackGroups.length;
const STEP = 360 / N;

const rad = (deg: number) => (deg * Math.PI) / 180;
const at = (r: number, deg: number) => `${(r * Math.cos(rad(deg))).toFixed(2)} ${(r * Math.sin(rad(deg))).toFixed(2)}`;
const midOf = (i: number) => -90 + i * STEP;

function slotPath(i: number) {
  const a0 = midOf(i) - STEP / 2 + GAP;
  const a1 = midOf(i) + STEP / 2 - GAP;
  return `M${at(R, a0)}A${R} ${R} 0 0 1 ${at(R, a1)}L${at(HUB, a1)}A${HUB} ${HUB} 0 0 0 ${at(HUB, a0)}Z`;
}

const SLOTS = stackGroups.map((group, i) => {
  const mid = rad(midOf(i));
  const labelR = (R + HUB) / 2;
  return {
    id: group.id,
    d: slotPath(i),
    // The label's centre, in percent of the wheel.
    left: 50 + ((labelR * Math.cos(mid)) / 400) * 100,
    top: 50 + ((labelR * Math.sin(mid)) / 400) * 100,
    // The slot pushes out along its own spoke when selected.
    dx: Math.cos(mid) * 8,
    dy: Math.sin(mid) * 8,
  };
});

/**
 * The stack as a weapon wheel: hover or tap a slot (or focus the wheel and
 * use the arrow keys) and its loadout fills the panel beside it.
 */
export default function StackSection() {
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = stackGroups[sel];
  const meta = META[group.id];

  const choose = (i: number, focus = false) => {
    setSel(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (event.key in keys) {
      event.preventDefault();
      choose((sel + keys[event.key] + N) % N, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      choose(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      choose(N - 1, true);
    }
  };

  return (
    <section id="stack" className="section section--alt defer-render">
      <div className="wrap">
        <SectionHead
          index="02"
          kicker="Arsenal"
          plain="Tech stack"
          script="Pick your weapon"
          title="Tools I *build* with."
          lead="A working toolkit spanning frontend, backend, data and AI tooling, chosen for reliability first."
          aside={
            <p className="unlock">
              <span className="unlock__n">
                {totalTechnologies}
                <span>/{totalTechnologies}</span>
              </span>
              <span className="unlock__l">
                Weapons unlocked
                <br />
                <span className="text-subtle">across {N} categories</span>
              </span>
            </p>
          }
        />

        <div className="arsenal">
          <Reveal className="wheel-at" y={24}>
            <div className="wheel" role="tablist" aria-label="Stack categories" onKeyDown={onKeyDown}>
              <svg className="wheel__svg" viewBox="-200 -200 400 400" aria-hidden="true">
                <defs>
                  <radialGradient id="wheel-hot" cx="0" cy="0" r={R} gradientUnits="userSpaceOnUse">
                    <stop offset="0.5" stopColor="#FF2E88" />
                    <stop offset="0.8" stopColor="#FF6A3D" />
                    <stop offset="1" stopColor="#FFC24A" />
                  </radialGradient>
                </defs>
                <circle className="wheel__ring" r={R + 5} />
                {SLOTS.map((slot, i) => (
                  <path
                    key={slot.id}
                    d={slot.d}
                    className="wheel__slot"
                    data-on={i === sel}
                    style={{ "--dx": `${slot.dx}px`, "--dy": `${slot.dy}px` } as React.CSSProperties}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setSel(i)}
                    onClick={() => setSel(i)}
                  />
                ))}
                <circle className="wheel__hub" r={HUB - 9} />
              </svg>

              {stackGroups.map((g, i) => (
                <button
                  key={g.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`wheel-tab-${g.id}`}
                  aria-selected={i === sel}
                  aria-controls="loadout"
                  tabIndex={i === sel ? 0 : -1}
                  className="wheel__label"
                  data-on={i === sel}
                  style={{ left: `${SLOTS[i].left}%`, top: `${SLOTS[i].top}%` }}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setSel(i)}
                  onClick={() => setSel(i)}
                >
                  <GroupGlyph id={g.id} className="wheel__glyph" />
                  <span className="wheel__name">{g.label}</span>
                  <span className="wheel__count">{pad(g.items.length)}</span>
                </button>
              ))}

              <div className="wheel__center" aria-hidden="true">
                <span className="wheel__center-k">{meta.layer}</span>
                <span className="wheel__center-n">{group.items.length}</span>
                <span className="wheel__center-l">{group.label}</span>
              </div>
            </div>
          </Reveal>

          <div id="loadout" role="tabpanel" aria-labelledby={`wheel-tab-${group.id}`} className="loadout">
            <m.div
              key={group.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              <header className="loadout__head">
                <span className="loadout__icon">
                  <GroupGlyph id={group.id} className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="loadout__name">{group.label}</h3>
                  <p className="loadout__meta">
                    ./{group.id} <span>{meta.layer}</span> <span>{group.items.length} weapons</span>
                  </p>
                </div>
              </header>
              <p className="loadout__blurb">{meta.blurb}</p>
              <ul className="loadout__grid">
                {group.items.map((item, i) => (
                  <li key={item.name} className="gun" style={{ "--i": i } as React.CSSProperties}>
                    <span className="gun__slot">{pad(i + 1)}</span>
                    <TechIcon name={item.name} src={iconSrc(item.icon, "ai" in item ? item.ai : false)} />
                    <span className="gun__name">{item.name}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
