"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { navLinks, resumeHref, socialLinks } from "@/app/lib/data";
import { closePhone, hudStore, phoneStore, toggleHud } from "@/app/lib/game";
import { toggleTheme } from "@/app/lib/theme";
import { openPalette } from "@/app/components/command-palette";
import { usePageTransition } from "@/app/components/motion/page-transition";
import { scrollToTarget, useLenis } from "@/app/components/motion/smooth-scroll";
import LocalTime from "@/app/components/ui/local-time";
import { Palm } from "@/app/components/ui/scene";
import { BatteryIcon, Blip, HudIcon, MenuListIcon, SignalIcon, type BlipKind } from "@/app/components/ui/game-icons";
import { DocumentIcon, MoonIcon, SocialIcon } from "@/app/components/ui/icons";

type App = {
  id: string;
  label: string;
  /** The tile's gradient, top to bottom. */
  tone: [string, string];
  icon: React.ReactNode;
  run: () => void;
};

const TONES: Record<string, [string, string]> = {
  "#home": ["#FFB347", "#FF6A3D"],
  "#about": ["#FF6BB0", "#D4106F"],
  "#stack": ["#FF9A4D", "#E2461B"],
  "#projects": ["#FFD86B", "#F29A0B"],
  "#experience": ["#7DB2FF", "#3B5BDB"],
  "#services": ["#6FDCFF", "#1C7ED6"],
  "#contact": ["#C29BFF", "#6E3BE8"],
};

const BLIPS: Record<string, BlipKind> = {
  "#home": "home",
  "#about": "profile",
  "#stack": "arsenal",
  "#projects": "missions",
  "#experience": "career",
  "#services": "contract",
  "#contact": "contact",
};

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The phone: the site's menu, as an in-game smartphone. It slides up from
 * the bottom (from the right-hand corner on wide screens) with a clock, an
 * app per section and the socials in the dock.
 */
export default function PhoneMenu() {
  const open = useSyncExternalStore(phoneStore.subscribe, phoneStore.get, () => false);
  return <AnimatePresence>{open && <Phone />}</AnimatePresence>;
}

function Phone() {
  const pathname = usePathname();
  const navigate = usePageTransition();
  const lenis = useLenis();
  const firstApp = useRef<HTMLButtonElement>(null);
  const hudOn = useSyncExternalStore(hudStore.subscribe, hudStore.get, () => true);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    lenis?.stop();
    firstApp.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePhone();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [lenis]);

  const go = (href: string, label: string) => () => {
    closePhone();
    if (pathname === "/") window.setTimeout(() => scrollToTarget(href === "#home" ? 0 : href), 380);
    else navigate(`/${href}`, label);
  };

  const apps: App[] = [
    ...navLinks.map<App>((link) => ({
      id: link.href,
      label: link.label,
      tone: TONES[link.href] ?? ["#FFB347", "#FF6A3D"],
      icon: <Blip kind={BLIPS[link.href] ?? "home"} className="h-6 w-6" />,
      run: go(link.href, link.label),
    })),
    {
      id: "resume",
      label: "Résumé",
      tone: ["#FF8A8A", "#E0294B"],
      icon: <DocumentIcon className="h-6 w-6" />,
      run: () => {
        closePhone();
        window.open(resumeHref, "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "menu",
      label: "Menu",
      tone: ["#3A2452", "#170A24"],
      icon: <MenuListIcon className="h-6 w-6" />,
      run: () => {
        closePhone();
        window.setTimeout(openPalette, 260);
      },
    },
    {
      id: "time",
      label: "Day/Night",
      tone: ["#2C3A85", "#5B2C8F"],
      icon: <MoonIcon className="h-6 w-6" />,
      run: () => {
        closePhone();
        window.setTimeout(() => toggleTheme(), 300);
      },
    },
    {
      id: "hud",
      label: hudOn ? "HUD off" : "HUD on",
      tone: ["#4A3A66", "#1E1233"],
      icon: <HudIcon className="h-6 w-6" />,
      run: () => {
        closePhone();
        window.setTimeout(toggleHud, 300);
      },
    },
  ];

  return (
    <m.div
      className="phone-sheet"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
      transition={{ duration: 0.25 }}
    >
      <div aria-hidden="true" className="phone-sheet__scrim" onClick={closePhone} />
      <m.div
        role="dialog"
        aria-modal="true"
        aria-label="Phone menu"
        className="phone"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        exit={{ y: "105%" }}
        transition={{ duration: 0.55, ease }}
        data-lenis-prevent
      >
        <div className="phone__screen">
          <div aria-hidden="true" className="phone__wall">
            <Palm className="phone__palm" />
          </div>

          <div className="phone__status" aria-hidden="true">
            <LocalTime prefix="" zone={false} className="phone__time" />
            <span className="phone__island" />
            <span className="phone__icons">
              <SignalIcon />
              <BatteryIcon />
            </span>
          </div>

          <div className="phone__clock" aria-hidden="true">
            <LocalTime prefix="" zone={false} className="phone__big" />
            <span className="phone__place">Davao City, Philippines</span>
          </div>

          <nav aria-label="Sections and actions" className="phone__apps">
            {apps.map((app, i) => (
              <m.button
                key={app.id}
                ref={i === 0 ? firstApp : undefined}
                type="button"
                className="app"
                onClick={app.run}
                style={{ "--app-a": app.tone[0], "--app-b": app.tone[1] } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease, delay: 0.18 + i * 0.03 }}
              >
                <span className="app__icon">{app.icon}</span>
                <span className="app__name">{app.label}</span>
              </m.button>
            ))}
          </nav>

          <div className="phone__dock">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.icon === "mail" ? undefined : "_blank"}
                rel={link.icon === "mail" ? undefined : "noreferrer"}
                className="phone__dock-app"
                aria-label={link.label}
                title={link.label}
              >
                <SocialIcon icon={link.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>

          <button type="button" className="phone__home" onClick={closePhone} aria-label="Close the phone" />
        </div>
      </m.div>
    </m.div>
  );
}
