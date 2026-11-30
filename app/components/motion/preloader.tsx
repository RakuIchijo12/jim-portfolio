"use client";

import { m } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { introStore } from "./intro";
import { useLenis } from "./smooth-scroll";
import { projects, totalTechnologies } from "@/app/lib/data";
import Lockup from "@/app/components/ui/lockup";
import { Mountains, Palm, Skyline } from "@/app/components/ui/scene";

/* Real tips, the way a loading screen passes the time. */
const TIPS = [
  `${projects.length} missions are ready to play. Each one opens a full case study.`,
  "Press Ctrl K (or /) at any time to open the interaction menu.",
  `The arsenal holds ${totalTechnologies} tools, from Laravel to Claude.`,
  "Jimuel replies to every message within 24 hours.",
];

const lift = [0.76, 0, 0.24, 1] as const;
const LOAD_MS = 1500;

const noop = () => () => {};
const seenOnClient = () => document.documentElement.classList.contains("intro-seen");

/**
 * First visit of the session, as a game's loading screen: the title card
 * over a Davao sunset, a tip along the bottom and a spinner in the corner.
 * It pushes in toward the camera as it fades, onto the hero. The boot
 * script in the layout hides it before hydration when it already played
 * this session, or when the visitor asks for reduced motion.
 */
export default function Preloader() {
  const seen = useSyncExternalStore(noop, seenOnClient, () => false);
  const [phase, setPhase] = useState<"load" | "exit" | "done">("load");
  const [tip, setTip] = useState(0);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    // Read the class, not `seen`: during hydration `seen` still holds the
    // server value, and acting on it would lock the page under a hidden intro.
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) {
      introStore.set(true);
      return;
    }

    root.classList.add("is-intro");

    let loaded = false;
    let fontsReady = false;
    let raf = 0;
    const start = performance.now();

    const tryExit = () => {
      if (!loaded || !fontsReady) return;
      setPhase("exit");
      introStore.set(true);
    };

    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      fontsReady = true;
      tryExit();
    });
    const failsafe = window.setTimeout(() => {
      fontsReady = true;
      tryExit();
    }, 2600);
    const nextTip = window.setTimeout(() => setTip(1), LOAD_MS * 0.55);

    const tick = (now: number) => {
      const t = Math.min((now - start) / LOAD_MS, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      if (pctRef.current) pctRef.current.textContent = `${Math.round(eased * 100)}%`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`;
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        loaded = true;
        tryExit();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(failsafe);
      window.clearTimeout(nextTip);
      root.classList.remove("is-intro");
    };
  }, []);

  // Hold the page still while the loading screen owns it.
  useEffect(() => {
    if (!lenis || phase === "done") return;
    if (document.documentElement.classList.contains("intro-seen")) return;
    lenis.stop();
  }, [lenis, phase]);

  const finish = () => {
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      /* private mode: the loading screen simply plays again next time */
    }
    const root = document.documentElement;
    root.classList.remove("is-intro");
    root.classList.add("intro-seen");
    lenis?.start();
    setPhase("done");
  };

  if (seen || phase === "done") return null;

  const exiting = phase === "exit";

  return (
    <m.div
      className="load"
      aria-hidden="true"
      initial={false}
      animate={exiting ? { opacity: 0, scale: 1.08 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: lift, delay: exiting ? 0.1 : 0 }}
      onAnimationComplete={exiting ? finish : undefined}
    >
      <div className="load__sky" />
      <div className="load__sun" />
      <Mountains className="load__mountains" />
      <Skyline className="load__skyline" />
      <div className="load__sea" />
      <Palm className="load__palm load__palm--l" />
      <Palm className="load__palm load__palm--r" />

      <div className="load__card">
        <Lockup size="load" />
      </div>

      <div className="load__foot">
        <p className="load__tip">
          <span className="load__tip-k">Tip</span>
          <span key={tip} className="load__tip-t">
            {TIPS[tip]}
          </span>
        </p>
        <p className="load__status">
          <span className="spinner-ring" />
          <span>
            Loading <span ref={pctRef}>0%</span>
          </span>
        </p>
      </div>
      <span className="load__bar">
        <span ref={barRef} />
      </span>
    </m.div>
  );
}
