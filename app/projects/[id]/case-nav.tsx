"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import ThemeToggle from "@/app/theme-toggle";
import { ease } from "@/app/components/ui/reveal";
import { LogoMark } from "@/app/components/ui/glyphs";
import { TransitionLink } from "@/app/components/motion/page-transition";
import { useIntroDone } from "@/app/components/motion/intro";
import { MenuButton, PhoneButton } from "@/app/components/nav-bar";
import { ArrowUpRightIcon } from "@/app/components/ui/icons";

/** The mission's bar: the logo, where you are on the map, and the live link. */
export default function CaseNav({
  name,
  mission,
  link,
  linkLabel,
}: {
  name: string;
  mission: string;
  link: string;
  linkLabel: string;
}) {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const play = useIntroDone();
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

  return (
    <header className="nav" data-solid={solid} data-hidden={hidden}>
      <m.div
        className="wrap nav__in"
        initial={{ y: -16, opacity: 0 }}
        animate={play ? { y: 0, opacity: 1 } : { y: -16, opacity: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
      >
        <TransitionLink href="/" label="Davao City" className="brand" aria-label="Jimuel Dave Rodado, back to the portfolio">
          <LogoMark className="brand__mark" />
        </TransitionLink>

        <nav aria-label="Breadcrumb" className="crumbs">
          <TransitionLink href="/#projects" label="Missions" className="crumbs__link">
            Missions
          </TransitionLink>
          <span aria-hidden="true" className="crumbs__sep">/</span>
          <span className="crumbs__n">{mission}</span>
          <span className="crumbs__here" aria-current="page">
            {name}
          </span>
        </nav>

        <div className="nav__actions">
          <MenuButton className="hidden md:inline-flex" />
          <ThemeToggle />
          <PhoneButton />
          {link && (
            <a href={link} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm hidden sm:inline-flex">
              {linkLabel}
              <ArrowUpRightIcon />
            </a>
          )}
        </div>
      </m.div>
    </header>
  );
}
