"use client";

import Lenis from "lenis";
import { cancelFrame, frame } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createStore } from "@/app/lib/store";

const lenisStore = createStore<Lenis | null>(null);

export function useLenis() {
  return useSyncExternalStore(lenisStore.subscribe, lenisStore.get, () => null);
}

const expoOut = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * The scroll position that puts an element at the top of the page, under
 * the nav (the root's scroll padding) and its own scroll margin. It is read
 * from the window itself, so a scroll Lenis has not heard about yet (focus,
 * find in page) cannot throw the landing off.
 */
function topOf(target: string | HTMLElement) {
  const el =
    typeof target !== "string"
      ? target
      : target.startsWith("#")
        ? document.getElementById(target.slice(1))
        : document.querySelector<HTMLElement>(target);
  if (!el) return null;
  const margin = Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return el.getBoundingClientRect().top + window.scrollY - margin - padding;
}

/** Scroll to an element, selector or offset, eased by Lenis when it is running. */
export function scrollToTarget(
  target: string | number | HTMLElement,
  { offset = 0, immediate = false }: { offset?: number; immediate?: boolean } = {},
) {
  const at = typeof target === "number" ? target : topOf(target);
  if (at === null) return;
  const top = Math.max(0, at + offset);

  const lenis = lenisStore.get();
  if (lenis) {
    lenis.scrollTo(top, { immediate, duration: 1.6, easing: expoOut, force: true });
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: immediate || reduce ? "auto" : "smooth" });
}

/**
 * Inertial wheel scrolling. Lenis is ticked from Framer Motion's frame loop,
 * so the scroll position and every scroll-linked transform are written in the
 * same frame and parallax layers never shimmer against each other. Touch keeps
 * native scrolling, and reduced motion keeps the browser's own scroll.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, stopInertiaOnNavigate: true });
    const tick = (data: { timestamp: number }) => lenis.raf(data.timestamp);
    frame.update(tick, true);
    lenisStore.set(lenis);

    return () => {
      cancelFrame(tick);
      lenis.destroy();
      lenisStore.set(null);
    };
  }, []);

  // A new route has new content: remeasure, and start at the top unless the
  // URL points into the page.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const lenis = lenisStore.get();
    if (!lenis) return;
    lenis.resize();
    if (!window.location.hash) lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
