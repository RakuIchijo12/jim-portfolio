"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import {
  bannerStore,
  clearBanner,
  discover,
  dismissHelp,
  gameStore,
  helpStore,
  money,
  serverGame,
  showHelp,
} from "@/app/lib/game";
import type { Stop } from "@/app/lib/stops";
import { useIntroDone } from "@/app/components/motion/intro";
import { scrollToTarget } from "@/app/components/motion/smooth-scroll";
import { ease } from "@/app/components/ui/reveal";
import { Blip, Star } from "@/app/components/ui/game-icons";
import { CloseIcon } from "@/app/components/ui/icons";

const noHelp = () => null;

/**
 * Whether play has started: the HUD stays off over the title screen (the
 * top of a page) and comes on once the visitor scrolls into the content,
 * the way a game shows its HUD only after the title card.
 */
function useEngaged() {
  const { scrollY } = useScroll();
  const [engaged, setEngaged] = useState(false);
  const check = (y: number) => setEngaged(y > window.innerHeight * 0.45);
  useMotionValueEvent(scrollY, "change", check);
  useEffect(() => {
    // A reload can land mid-page before any scroll event fires.
    const id = requestAnimationFrame(() => check(window.scrollY));
    return () => cancelAnimationFrame(id);
  }, []);
  return engaged;
}

/** "*word*" is highlighted and "[Key]" is drawn as a key cap. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*|\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") ? (
          <b key={i} className="hl">
            {part.slice(1, -1)}
          </b>
        ) : part.startsWith("[") ? (
          <kbd key={i} className="kbd">
            {part.slice(1, -1)}
          </kbd>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/* ── Cash and wanted level, top right ─────────────────────────────────── */

export function HudStatus() {
  const game = useSyncExternalStore(gameStore.subscribe, gameStore.get, serverGame);
  const play = useIntroDone();
  const engaged = useEngaged();
  const cashRef = useRef<HTMLSpanElement>(null);
  const shown = useRef(game.cash);
  const [poppedOut, setPoppedOut] = useState(0);

  // Count the cash up to its new total, writing the text directly.
  useEffect(() => {
    const el = cashRef.current;
    if (!el) return;
    const from = shown.current;
    const to = game.cash;
    if (from === to) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 900, 1);
      const value = Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3)));
      el.textContent = money(value);
      shown.current = value;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = money(to);
      shown.current = to;
    };
  }, [game.cash]);

  // Each payout floats up for a moment, then goes.
  const pop = game.pop;
  useEffect(() => {
    if (!pop) return;
    const id = window.setTimeout(() => setPoppedOut(pop.id), 1700);
    return () => window.clearTimeout(id);
  }, [pop]);

  const popping = Boolean(pop && pop.id !== poppedOut);

  return (
    <div className="hud-status" data-on={play && (engaged || popping || game.wanted >= 5)} aria-hidden="true">
      <p className="hud-status__cash">
        <span ref={cashRef}>{money(game.cash)}</span>
      </p>
      <AnimatePresence>
        {pop && pop.id !== poppedOut && (
          <m.span
            key={pop.id}
            className="hud-status__pop"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
          >
            +{money(pop.amount)}
          </m.span>
        )}
      </AnimatePresence>
      <p className="hud-status__wanted" data-max={game.wanted >= 5}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} lit={i < game.wanted} className="hud-status__star" />
        ))}
      </p>
    </div>
  );
}

/* ── Help box, under the cash on wide screens ─────────────────────────── */

export function HelpBox() {
  const help = useSyncExternalStore(helpStore.subscribe, helpStore.get, noHelp);

  useEffect(() => {
    if (!help) return;
    const id = window.setTimeout(() => {
      if (helpStore.get()?.id === help.id) dismissHelp();
    }, 7000);
    return () => window.clearTimeout(id);
  }, [help]);

  return (
    <div className="helpbox" role="status" aria-live="polite">
      <AnimatePresence>
        {help && (
          <m.div
            key={help.id}
            className="helpbox__card"
            data-tone={help.tone}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.35, ease }}
          >
            <p className="helpbox__title">{help.title}</p>
            <p className="helpbox__body">
              <Rich text={help.body} />
            </p>
            <button type="button" className="helpbox__x" onClick={dismissHelp} aria-label="Dismiss">
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
            <span aria-hidden="true" className="helpbox__timer" />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── The big banner: "Mission passed" ─────────────────────────────────── */

export function Banner() {
  const banner = useSyncExternalStore(bannerStore.subscribe, bannerStore.get, noHelp);

  useEffect(() => {
    if (!banner) return;
    const id = window.setTimeout(() => {
      if (bannerStore.get()?.id === banner.id) clearBanner();
    }, 3400);
    return () => window.clearTimeout(id);
  }, [banner]);

  return (
    <AnimatePresence>
      {banner && (
        <m.div
          key={banner.id}
          className="passed"
          role="status"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <m.span
            aria-hidden="true"
            className="passed__band"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.5, ease }}
          />
          <m.p
            className="passed__title"
            initial={{ opacity: 0, scale: 1.35 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease, delay: 0.12 }}
          >
            {banner.title}
          </m.p>
          <m.p
            className="passed__sub"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.4 }}
          >
            {banner.sub}
          </m.p>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/* ── Minimap ──────────────────────────────────────────────────────────── */

type Pt = readonly [number, number];

const CELL = 48;
const WORLD_W = CELL * 11;
const WORLD_H = CELL * 17;
const VIEW_W = 208;
const VIEW_H = 132;
/* Where the player sits in the view: a little below centre, so more of
   the road ahead shows, the way a driving radar does. */
const ME_X = VIEW_W / 2;
const ME_Y = VIEW_H / 2 + 16;

/* Stops sit on street corners; the route runs across, then down. */
const WAY: Pt[] = [
  [96, 96],
  [240, 192],
  [144, 288],
  [336, 384],
  [192, 528],
  [384, 624],
  [288, 768],
];

const ROUTE = `M${WAY.map(([x, y], i) => (i === 0 ? `${x} ${y}` : `H${x}V${y}`)).join("")}`;

/* Davao Gulf runs down the east side, with Samal Island in it. */
const coastX = (y: number) => 452 + Math.sin(y / 95) * 16 + Math.sin(y / 37) * 5;

function city() {
  let blocks = "";
  let parks = "";
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let gx = 0; gx < WORLD_W / CELL; gx++) {
    for (let gy = 0; gy < WORLD_H / CELL; gy++) {
      const x = gx * CELL + 6;
      const y = gy * CELL + 6;
      const w = CELL - 12;
      if (x + w > coastX(y + w / 2) - 8) continue;
      const r = rand();
      if (r < 0.08) parks += `M${x} ${y}h${w}v${w}h-${w}Z`;
      else if (r < 0.5) blocks += `M${x} ${y}h${w}v${w}h-${w}Z`;
      else {
        // Split the block in two, so the grid does not look stamped.
        const h = Math.floor(w / 2) - 2;
        blocks += `M${x} ${y}h${w}v${h}h-${w}ZM${x} ${y + h + 4}h${w}v${w - h - 4}h-${w}Z`;
      }
    }
  }
  let sea = `M${WORLD_W} 0`;
  for (let y = 0; y <= WORLD_H; y += 24) sea += `L${Math.round(coastX(y))} ${y}`;
  sea += `L${WORLD_W} ${WORLD_H}Z`;
  return { blocks, parks, sea };
}

const CITY = city();

function World() {
  return (
    <svg className="radar__world" width={WORLD_W} height={WORLD_H} viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} aria-hidden="true">
      <rect className="radar__roads" width={WORLD_W} height={WORLD_H} />
      <path className="radar__blocks" d={CITY.blocks} />
      <path className="radar__parks" d={CITY.parks} />
      {/* Mt. Apo's foothills to the west */}
      <g className="radar__hills">
        <ellipse cx="-20" cy="470" rx="70" ry="120" />
        <ellipse cx="-20" cy="470" rx="46" ry="84" />
        <ellipse cx="-20" cy="470" rx="22" ry="44" />
      </g>
      <path className="radar__sea" d={CITY.sea} />
      <path className="radar__island" d="M500 250c18-8 30 12 27 40-3 34-17 62-32 58-15-4-14-34-11-56 2-20 5-36 16-42Z" />
      <path className="radar__route" d={ROUTE} />
    </svg>
  );
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function Radar({ stops, active }: { stops: Stop[]; active: string }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const meRef = useRef<HTMLSpanElement>(null);
  const gpsRef = useRef<SVGPathElement>(null);
  const hpRef = useRef<HTMLElement>(null);
  const blipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const radarRef = useRef<HTMLElement>(null);
  const idle = useRef(0);
  const tops = useRef<number[]>([]);
  const measuredAt = useRef(-Infinity);
  const heading = useRef(90);
  const { scrollY } = useScroll();
  const game = useSyncExternalStore(gameStore.subscribe, gameStore.get, serverGame);
  const way = WAY.slice(0, stops.length);
  const found = stops.filter((s) => s.reward && game.found.includes(s.id)).length;
  const findable = stops.filter((s) => s.reward).length || 1;

  const measure = () => {
    tops.current = stops.map((s, i) => {
      // The first stop starts with the page, at the reading line.
      if (i === 0) return window.innerHeight * 0.5;
      const el = document.getElementById(s.id);
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
    measuredAt.current = performance.now();
  };

  const update = (y: number) => {
    // Sections settle their real height after the warm-up; re-measure now
    // and then rather than on every frame.
    if (performance.now() - measuredAt.current > 900) measure();
    const t = tops.current;
    const line = y + window.innerHeight * 0.5;
    let i = 0;
    while (i < t.length - 1 && line >= t[i + 1]) i++;
    const a = way[i];
    const b = way[Math.min(i + 1, way.length - 1)];
    const f = i >= t.length - 1 ? 0 : clamp((line - t[i]) / Math.max(t[i + 1] - t[i], 1), 0, 1);

    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const across = Math.abs(dx);
    const d = f * (across + Math.abs(dy));
    let x: number;
    let z: number;
    if (d <= across && across > 0) {
      x = a[0] + Math.sign(dx) * d;
      z = a[1];
      heading.current = dx > 0 ? 90 : -90;
    } else {
      x = b[0];
      z = a[1] + Math.sign(dy) * (d - across);
      if (dy !== 0) heading.current = dy > 0 ? 180 : 0;
    }

    const ox = ME_X - x;
    const oy = ME_Y - z;
    if (mapRef.current) mapRef.current.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;
    if (meRef.current) meRef.current.style.transform = `rotate(${heading.current}deg)`;

    // GPS: from the player to the next stop, along the streets.
    const pts: Pt[] = d <= across && across > 0 ? [[x, z], [b[0], a[1]], b] : [[x, z], b];
    gpsRef.current?.setAttribute("d", `M${pts.map(([px, py]) => `${px + ox} ${py + oy}`).join("L")}`);

    // Blips stay on the rim when their stop is off the map.
    way.forEach(([wx, wy], k) => {
      const el = blipRefs.current[k];
      if (!el) return;
      const m = 10;
      const bx = wx + ox;
      const by = wy + oy;
      const cx = clamp(bx, m, VIEW_W - m);
      const cy = clamp(by, m, VIEW_H - m);
      el.style.transform = `translate(${cx}px, ${cy}px)`;
      el.dataset.edge = String(cx !== bx || cy !== by);
    });

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (hpRef.current) hpRef.current.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;

    // Up while moving, a ghost a moment after the visitor stops to read.
    const radar = radarRef.current;
    if (radar) {
      if (radar.dataset.moving !== "true") radar.dataset.moving = "true";
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => {
        radar.dataset.moving = "false";
      }, 1500);
    }
  };

  useMotionValueEvent(scrollY, "change", update);

  useEffect(() => {
    const refresh = () => {
      measure();
      update(window.scrollY);
    };
    refresh();
    const late = window.setTimeout(refresh, 1600);
    window.addEventListener("resize", refresh);
    const timer = idle;
    return () => {
      window.clearTimeout(late);
      window.clearTimeout(timer.current);
      window.removeEventListener("resize", refresh);
    };
    // measure and update only read refs and the stops, which never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav ref={radarRef} className="radar" aria-label="Minimap" data-moving="false">
      <div className="radar__view">
        <div ref={mapRef} className="radar__map">
          <World />
        </div>
        <svg className="radar__gps" width={VIEW_W} height={VIEW_H} aria-hidden="true">
          <path ref={gpsRef} />
        </svg>
        {stops.map((stop, k) => (
          <button
            key={stop.id}
            ref={(el) => {
              blipRefs.current[k] = el;
            }}
            type="button"
            className="radar__blip"
            data-kind={stop.blip}
            data-active={stop.id === active}
            aria-label={`Go to ${stop.label}`}
            title={stop.label}
            onClick={() => scrollToTarget(stop.id === "home" ? 0 : `#${stop.id}`)}
          >
            <Blip kind={stop.blip} className="h-2.5 w-2.5" />
          </button>
        ))}
        <span aria-hidden="true" className="radar__me-at" style={{ left: ME_X, top: ME_Y }}>
          <span ref={meRef} className="radar__me" />
        </span>
        <span aria-hidden="true" className="radar__north">N</span>
      </div>
      <div className="radar__bars" aria-hidden="true">
        <span className="radar__bar radar__bar--hp" title="Page progress">
          <i ref={hpRef} />
        </span>
        <span className="radar__bar radar__bar--ar" title="Sections discovered">
          <i style={{ transform: `scaleX(${found / findable})` }} />
        </span>
      </div>
    </nav>
  );
}

/* ── The page's HUD: minimap, objectives and payouts ──────────────────── */

/**
 * Follows the visitor through a page's stops. The first time each one holds
 * the middle of the screen, its objective shows along the bottom and, on
 * the home page, it pays out and adds a wanted star. Steps aside while the
 * footer is in view.
 */
export default function Hud({ stops, radar = false }: { stops: Stop[]; radar?: boolean }) {
  const play = useIntroDone();
  const engaged = useEngaged();
  const [active, setActive] = useState(stops[0]?.id ?? "");
  const [objective, setObjective] = useState<{ key: string; text: string } | null>(null);
  const [aside, setAside] = useState(false);
  const shown = useRef(new Set<string>());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    stops.forEach((stop) => {
      const el = document.getElementById(stop.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [stops]);

  useEffect(() => {
    const footer = document.querySelector(".footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setAside(entry.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!play) return;
    const stop = stops.find((s) => s.id === active);
    if (!stop) return;
    const id = window.setTimeout(() => {
      if (stop.objective && !shown.current.has(stop.id)) {
        shown.current.add(stop.id);
        setObjective({ key: stop.id, text: stop.objective });
      }
      if (stop.reward && discover(stop.id, stop.reward)) {
        if (gameStore.get().wanted >= 5 && discover("five-stars", 0, false)) {
          showHelp("Five stars", "Jimuel is now *wanted by recruiters*. Better make contact first.", "reward");
        } else if (stop.tip) {
          showHelp(stop.tip.title, stop.tip.body);
        }
      }
    }, 450);
    return () => window.clearTimeout(id);
  }, [active, play, stops]);

  useEffect(() => {
    if (!objective) return;
    const id = window.setTimeout(() => setObjective(null), 3800);
    return () => window.clearTimeout(id);
  }, [objective]);

  return (
    <div className="hud" data-on={play} data-aside={aside} data-engaged={engaged}>
      {radar && <Radar stops={stops} active={active} />}
      <div className="objective" aria-hidden="true">
        <AnimatePresence>
          {objective && (
            <m.p
              key={objective.key}
              className="objective__line"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.4, ease }}
            >
              <Rich text={objective.text} />
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
