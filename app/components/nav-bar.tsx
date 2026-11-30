"use client";

import { useEffect, useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks } from "@/app/lib/data";
import { openPhone } from "@/app/lib/game";
import ThemeToggle from "@/app/theme-toggle";
import LocalTime from "@/app/components/ui/local-time";
import { ease } from "@/app/components/ui/reveal";
import { LogoMark } from "@/app/components/ui/glyphs";
import { MenuListIcon, PhoneGlyph } from "@/app/components/ui/game-icons";
import { useIntroDone } from "@/app/components/motion/intro";
import { scrollToTarget } from "@/app/components/motion/smooth-scroll";
import { openPalette, useShortcutLabel } from "@/app/components/command-palette";

const sections = navLinks.filter((link) => link.href !== "#home");

/** Opens the interaction menu; shows its shortcut on wide screens. */
export function MenuButton({ className = "" }: { className?: string }) {
  const shortcut = useShortcutLabel();
  return (
    <button type="button" className={`menu-btn ${className}`} onClick={openPalette} aria-label="Open the interaction menu">
      <MenuListIcon className="h-3.5 w-3.5" />
      <span className="menu-btn__text">Menu</span>
      <kbd className="kbd">{shortcut}</kbd>
    </button>
  );
}

/** Opens the phone. */
export function PhoneButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={`icon-btn ${className}`} onClick={openPhone} aria-label="Open the phone menu" title="Phone">
      <PhoneGlyph className="h-4 w-4" />
    </button>
  );
}

/**
 * The bar along the top, laid out like a pause menu: the player on the
 * left, a tab per section in the middle (the current one lit), and the
 * clock, the menu, the time of day and the phone on the right.
 */
export default function NavBar() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("#home");
  const introDone = useIntroDone();
  const { scrollY } = useScroll();
  const lastY = useRef(0);

  /* Tuck away while reading down, come back the moment you scroll up. */
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = lastY.current;
    lastY.current = y;
    setSolid(y > 16);
    if (y < 140) setHidden(false);
    else if (y > previous + 6) setHidden(true);
    else if (y < previous - 6) setHidden(false);
  });

  /* The active section is whichever one crosses the middle of the screen. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav" data-solid={solid} data-hidden={hidden}>
      <m.div
        className="wrap nav__in"
        initial={{ y: -16, opacity: 0 }}
        animate={introDone ? { y: 0, opacity: 1 } : { y: -16, opacity: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.2 }}
      >
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            scrollToTarget(0);
          }}
          className="brand"
          aria-label="Jimuel Dave Rodado, back to top"
        >
          <LogoMark className="brand__mark" />
          <span className="brand__text" aria-hidden="true">
            <span className="brand__name">Jimuel Rodado</span>
            <span className="brand__role">Software Engineer</span>
          </span>
        </a>

        <nav aria-label="Sections" className="tabs">
          {sections.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollToTarget(link.href)}
              className="tab"
              aria-current={active === link.href ? "true" : undefined}
              title={link.plain}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <LocalTime className="nav__clock" prefix="" />
          <MenuButton className="hidden md:inline-flex" />
          <ThemeToggle />
          <PhoneButton />
          <button
            type="button"
            onClick={() => scrollToTarget("#contact")}
            className="btn btn--primary btn--sm hidden xl:inline-flex"
          >
            Hire me
          </button>
        </div>
      </m.div>
    </header>
  );
}
