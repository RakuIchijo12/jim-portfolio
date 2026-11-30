"use client";

import { AnimatePresence, m, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Mode = {
  kind: "hidden" | "idle" | "link" | "label" | "text";
  label?: string;
};

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

const INTERACTIVE = "[data-cursor], a, button, [role='button'], [role='tab'], label, input, textarea, select, summary";

function resolve(target: EventTarget | null): Mode {
  const el = target instanceof Element ? target.closest<HTMLElement>(INTERACTIVE) : null;
  if (!el) return { kind: "idle" };
  const tag = el.getAttribute("data-cursor");
  if (tag === "none") return { kind: "hidden" };
  if (tag) return { kind: "label", label: tag };
  if (el.matches("input, textarea, select")) return { kind: "text" };
  return { kind: "link" };
}

/* Size of the reticle around the hotspot, per mode. */
const SIZE = { hidden: 10, idle: 22, link: 38, label: 30, text: 10 } as const;

/* Over media the reticle carries a help prompt, like "[E] Start mission". */
const PROMPT: Record<string, { key: string; text: string }> = {
  play: { key: "E", text: "Start mission" },
  zoom: { key: "E", text: "Inspect" },
  open: { key: "E", text: "Open" },
  next: { key: "→", text: "Next mission" },
  prev: { key: "←", text: "Previous mission" },
};

/** Mouse-only follower. Touch devices and reduced motion never mount it. */
export default function Cursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false);
  return enabled ? <Follower /> : null;
}

function Follower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = { stiffness: 650, damping: 45, mass: 0.35 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const [mode, setMode] = useState<Mode>({ kind: "hidden" });
  const [pressed, setPressed] = useState(false);
  const key = useRef("hidden");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const apply = (next: Mode) => {
      const nextKey = next.kind + (next.label ?? "");
      if (nextKey === key.current) return;
      key.current = nextKey;
      setMode(next);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (key.current === "hidden") {
        // First sighting: appear under the pointer instead of flying in.
        sx.jump(event.clientX);
        sy.jump(event.clientY);
        apply(resolve(event.target));
      }
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const onOver = (event: PointerEvent) => {
      if (event.pointerType === "mouse") apply(resolve(event.target));
    };
    const onLeave = () => apply({ kind: "hidden" });
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y, sx, sy]);

  const isLabel = mode.kind === "label";
  const size = SIZE[mode.kind];
  /* A thin aiming reticle at rest; over a link it locks on (the ring opens
     into four brackets, hot pink); over media it tightens and a help prompt
     names the action; over text fields the I-beam takes over. */
  const shown = mode.kind === "idle" || mode.kind === "link" || isLabel;
  const verb = (mode.label ?? "").toLowerCase();
  const prompt = PROMPT[verb] ?? { key: "E", text: mode.label ?? "" };

  return (
    <m.div
      className="cursor"
      data-mode={mode.kind}
      style={{ x: sx, y: sy }}
      animate={{ scale: pressed ? 0.8 : 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      aria-hidden="true"
    >
      <m.div
        className="cursor__ring"
        initial={false}
        animate={{ width: size, height: size, opacity: shown ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.5 }}
      >
        <i />
        <i />
        <i />
        <i />
      </m.div>
      <span className="cursor__dot" />
      <AnimatePresence>
        {isLabel && (
          <m.span
            key={verb}
            className="cursor__tag"
            initial={{ opacity: 0, x: -6, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -4, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <kbd className="kbd cursor__key">{prompt.key}</kbd>
            {prompt.text}
          </m.span>
        )}
      </AnimatePresence>
    </m.div>
  );
}
