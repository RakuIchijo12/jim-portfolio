"use client";

import { navLinks, resumeHref, socialLinks } from "@/app/lib/data";
import CurrentYear from "@/app/current-year";
import LocalTime from "@/app/components/ui/local-time";
import { LogoMark } from "@/app/components/ui/glyphs";
import { Palm, Skyline } from "@/app/components/ui/scene";
import { CHEATS } from "@/app/components/cheats";
import { scrollToTarget } from "@/app/components/motion/smooth-scroll";
import { TransitionLink } from "@/app/components/motion/page-transition";
import { useShortcutLabel } from "@/app/components/command-palette";
import { ArrowUpIcon, ArrowUpRightIcon } from "@/app/components/ui/icons";

const sections = navLinks.filter((link) => link.href !== "#home");

/**
 * The end of the map: the skyline and two palms against the last light,
 * the links, the cheat sheet, and a control-hint bar along the very bottom
 * like the one under a game's pause menu.
 */
export default function SiteFooter() {
  const shortcut = useShortcutLabel();

  return (
    <footer className="footer defer-render">
      <div aria-hidden="true" className="footer__sky">
        <span className="footer__sun" />
        <Skyline className="footer__skyline" />
        <Palm className="footer__palm footer__palm--l" />
        <Palm className="footer__palm footer__palm--r" />
      </div>

      <div className="footer__body">
        <div className="wrap">
          <div className="footer__grid">
            <div className="footer__brand">
              <LogoMark className="footer__mark" />
              <p className="footer__pitch t-balance">
                Ready for the <span className="t-em">next mission?</span>
              </p>
              {/* Into the home page: they scroll there, and from a case
                  study they play the route card first. */}
              <TransitionLink href="/#contact" label="Contact" className="btn btn--primary">
                <span aria-hidden="true" className="btn__dot" />
                Start a conversation
              </TransitionLink>
            </div>

            <nav aria-label="Footer" className="footer__col">
              <p className="footer__k">Fast travel</p>
              <ul>
                {sections.map((link) => (
                  <li key={link.href}>
                    <TransitionLink href={`/${link.href}`} label={link.label} className="footer__link">
                      {link.label}
                      {link.plain !== link.label && <span className="footer__plain">{link.plain}</span>}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer__col">
              <p className="footer__k">Contacts</p>
              <ul>
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.icon === "mail" ? undefined : "_blank"}
                      rel={link.icon === "mail" ? undefined : "noreferrer"}
                      className="footer__link"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={resumeHref} target="_blank" rel="noreferrer" className="footer__link">
                    Résumé
                    <ArrowUpRightIcon className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <p className="footer__k">Cheat codes</p>
              <ul className="cheats">
                {CHEATS.map((cheat) => (
                  <li key={cheat.code}>
                    <code className="cheats__code">{cheat.code}</code>
                    <span className="cheats__fx">{cheat.effect}</span>
                  </li>
                ))}
              </ul>
              <p className="cheats__how">Type one anywhere on the page.</p>
            </div>
          </div>
        </div>

        <div className="hints">
          <div className="wrap hints__in">
            <span className="hints__item">
              <kbd className="kbd">{shortcut}</kbd> Menu
            </span>
            <span className="hints__item hidden sm:inline-flex">
              <kbd className="kbd">/</kbd> Search
            </span>
            <span className="hints__item hidden md:inline-flex">
              <kbd className="kbd">Esc</kbd> Close
            </span>
            <span className="hints__item hidden lg:inline-flex">
              <LocalTime prefix="Davao" />
            </span>
            <span className="hints__item hints__push">
              &copy; <CurrentYear /> Jimuel Dave Rodado
            </span>
            <button type="button" onClick={() => scrollToTarget(0)} className="hints__item hints__top">
              <kbd className="kbd">
                <ArrowUpIcon className="h-3 w-3" />
              </kbd>
              <span className="hidden sm:inline">Back to top</span>
              <span className="sr-only sm:hidden">Back to top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
