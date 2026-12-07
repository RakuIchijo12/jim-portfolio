"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { contactEmail, navLinks, projects, resumeHref, socialLinks } from "@/app/lib/data";
import { lookFor } from "@/app/lib/project-looks";
import { createStore } from "@/app/lib/store";
import { toggleTheme } from "@/app/lib/theme";
import { hudStore, toggleHud } from "@/app/lib/game";
import { CHEATS } from "@/app/components/cheats";
import { usePageTransition } from "@/app/components/motion/page-transition";
import { scrollToTarget, useLenis } from "@/app/components/motion/smooth-scroll";
import { Blip, HudIcon, type BlipKind } from "@/app/components/ui/game-icons";
import {
  ArrowUpRightIcon,
  ChevronIcon,
  CopyIcon,
  DocumentIcon,
  MoonIcon,
  SearchIcon,
  SparkIcon,
} from "@/app/components/ui/icons";

const paletteStore = createStore(false);

export const openPalette = () => paletteStore.set(true);

/** "Ctrl K" everywhere except Apple keyboards, which get "⌘K". */
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const noopSubscribe = () => () => {};
const clientLabel = () => (isMac() ? "⌘K" : "Ctrl K");
const serverLabel = () => "Ctrl K";

export function useShortcutLabel() {
  return useSyncExternalStore(noopSubscribe, clientLabel, serverLabel);
}

type Command = {
  id: string;
  group: "Travel" | "Missions" | "Actions" | "Cheats" | "Contacts";
  label: string;
  hint?: string;
  keywords?: string;
  icon: React.ReactNode;
  run: () => void;
};

const ease = [0.16, 1, 0.3, 1] as const;

const BLIP_FOR: Record<string, BlipKind> = {
  "#home": "home",
  "#about": "profile",
  "#stack": "arsenal",
  "#projects": "missions",
  "#experience": "career",
  "#services": "contract",
  "#contact": "contact",
};

/**
 * Ctrl+K (or /) opens the interaction menu, the quick menu an open-world
 * game keeps a key away: travel to a section, start a mission, copy the
 * email, change the time of day, or enter a cheat. It is only rendered
 * while open, so it costs nothing the rest of the time.
 */
export default function CommandPalette() {
  const open = useSyncExternalStore(paletteStore.subscribe, paletteStore.get, () => false);
  const close = useCallback(() => paletteStore.set(false), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        paletteStore.set(!paletteStore.get());
      } else if (event.key === "/" && !typing && !paletteStore.get()) {
        event.preventDefault();
        paletteStore.set(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <AnimatePresence>{open && <Palette onClose={close} />}</AnimatePresence>;
}

function Palette({ onClose }: { onClose: () => void }) {
  const navigate = usePageTransition();
  const pathname = usePathname();
  const lenis = useLenis();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<Command[]>(() => {
    const goSection = (href: string) => () => {
      onClose();
      if (pathname === "/") window.setTimeout(() => scrollToTarget(href === "#home" ? 0 : href), 60);
      else navigate(`/${href}`, navLinks.find((l) => l.href === href)?.label);
    };
    const openUrl = (url: string) => () => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      ...navLinks.map<Command>((link) => ({
        id: `nav-${link.href}`,
        group: "Travel",
        label: link.label,
        hint: link.plain,
        keywords: link.href,
        icon: <Blip kind={BLIP_FOR[link.href] ?? "home"} className="h-3.5 w-3.5" />,
        run: goSection(link.href),
      })),
      ...projects.map<Command>((project, i) => ({
        id: `project-${project.id}`,
        group: "Missions",
        label: project.name,
        hint: `Mission ${String(i + 1).padStart(2, "0")}`,
        keywords: `${project.category} ${lookFor(project.id).codename} ${project.technologies.join(" ")}`,
        icon: <Blip kind="missions" className="h-3.5 w-3.5" />,
        run: () => {
          onClose();
          navigate(`/projects/${project.id}`, project.name);
        },
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: contactEmail,
        keywords: "mail contact",
        icon: <CopyIcon className="h-4 w-4" />,
        run: () => {
          navigator.clipboard?.writeText(contactEmail).then(
            () => setToast("Email copied"),
            () => setToast(contactEmail),
          );
        },
      },
      {
        id: "theme",
        group: "Actions",
        label: "Change time of day",
        hint: "Day / Night",
        keywords: "theme light dark appearance mode",
        icon: <MoonIcon className="h-4 w-4" />,
        run: () => {
          onClose();
          window.setTimeout(() => toggleTheme(), 80);
        },
      },
      {
        id: "hud",
        group: "Actions",
        label: hudStore.get() ? "Turn the HUD off" : "Turn the HUD on",
        hint: "Minimap, cash and tips",
        keywords: "hud minimap overlay hide show distraction reading clean focus",
        icon: <HudIcon className="h-4 w-4" />,
        run: () => {
          onClose();
          window.setTimeout(toggleHud, 80);
        },
      },
      {
        id: "resume",
        group: "Actions",
        label: "Open résumé",
        hint: "PDF",
        keywords: "cv resume download",
        icon: <DocumentIcon className="h-4 w-4" />,
        run: openUrl(resumeHref),
      },
      ...CHEATS.map<Command>((cheat) => ({
        id: `cheat-${cheat.code}`,
        group: "Cheats",
        label: cheat.code,
        hint: cheat.effect,
        keywords: "cheat code secret",
        icon: <SparkIcon className="h-4 w-4" />,
        run: () => {
          onClose();
          window.setTimeout(cheat.run, 120);
        },
      })),
      ...socialLinks
        .filter((link) => link.icon !== "mail")
        .map<Command>((link) => ({
          id: `link-${link.label}`,
          group: "Contacts",
          label: link.label,
          hint: link.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
          icon: <ArrowUpRightIcon className="h-4 w-4" />,
          run: openUrl(link.href),
        })),
    ];
  }, [navigate, onClose, pathname]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""} ${c.group}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const current = Math.min(active, Math.max(results.length - 1, 0));

  // Hold the page still and return focus where it was when the menu closes.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    lenis?.stop();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      lenis?.start();
      document.body.style.overflow = overflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, [lenis]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Keep the highlighted row in view.
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${current}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [current]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current + 1) % Math.max(results.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current - 1 + results.length) % Math.max(results.length, 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      results[current]?.run();
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "Tab") {
      // Focus stays in the field; the list is driven by the arrows.
      event.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <m.div
      className="imenu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onKeyDown={onKeyDown}
    >
      <div aria-hidden="true" className="imenu__scrim" onClick={onClose} />
      <m.div
        role="dialog"
        aria-modal="true"
        aria-label="Interaction menu"
        className="imenu__box"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -16 }}
        transition={{ duration: 0.26, ease }}
      >
        <div className="imenu__banner" aria-hidden="true">
          <span className="imenu__script">Interaction</span>
          <span className="imenu__title">Menu</span>
        </div>
        <div className="imenu__sub">
          <span>Jimuel Rodado</span>
          <span aria-hidden="true">
            {results.length ? current + 1 : 0} / {results.length}
          </span>
        </div>

        <div className="imenu__search">
          <SearchIcon className="h-4 w-4 shrink-0" />
          <input
            ref={inputRef}
            className="imenu__input"
            placeholder="Search the menu"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="imenu-list"
            aria-activedescendant={results[current] ? `cmd-${results[current].id}` : undefined}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="kbd">Esc</kbd>
        </div>

        <ul ref={listRef} id="imenu-list" role="listbox" className="imenu__list" data-lenis-prevent>
          {results.length === 0 && <li className="imenu__empty">Nothing here. Try another word.</li>}
          {results.map((cmd, i) => {
            const heading = cmd.group !== lastGroup ? cmd.group : null;
            lastGroup = cmd.group;
            return (
              <li key={cmd.id} role="presentation">
                {heading && <p className="imenu__group">{heading}</p>}
                <button
                  type="button"
                  id={`cmd-${cmd.id}`}
                  role="option"
                  aria-selected={i === current}
                  data-index={i}
                  className="imenu__item"
                  tabIndex={-1}
                  onMouseMove={() => i !== current && setActive(i)}
                  onClick={() => cmd.run()}
                >
                  <span className="imenu__icon">{cmd.icon}</span>
                  <span className="imenu__label">{cmd.label}</span>
                  {cmd.hint && <span className="imenu__hint">{cmd.hint}</span>}
                  <ChevronIcon dir="right" className="imenu__go h-3.5 w-3.5" />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="imenu__foot">
          <span>
            <kbd className="kbd">↑</kbd>
            <kbd className="kbd">↓</kbd> Move
          </span>
          <span>
            <kbd className="kbd">↵</kbd> Select
          </span>
          <span aria-live="polite" className="imenu__toast">
            {toast}
          </span>
        </div>
      </m.div>
    </m.div>
  );
}
