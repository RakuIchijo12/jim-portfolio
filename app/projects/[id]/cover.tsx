"use client";

import type { ProjectLook } from "@/app/lib/project-looks";
import { pad } from "@/app/lib/project-looks";
import { startMissionDraft } from "@/app/lib/game";
import { TransitionLink } from "@/app/components/motion/page-transition";
import CountUp from "@/app/components/ui/count-up";
import { PinIcon } from "@/app/components/ui/game-icons";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@/app/components/ui/icons";

export type Fact = { k: string; n?: number; text?: string };

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * The case study opens as a mission briefing, not like the home hero: the
 * mission number, the name in sunset lettering, its codename in neon, the
 * intel counters, and the lead screen across the full width.
 */
export default function Cover({
  name,
  tagline,
  category,
  plate,
  total,
  link,
  linkLabel,
  look,
  facts,
  lead,
  play,
}: {
  name: string;
  tagline: string;
  category: string;
  plate: number;
  total: number;
  link: string;
  linkLabel: string;
  look: ProjectLook;
  facts: Fact[];
  lead: { src: string; alt: string } | null;
  play: boolean;
}) {
  const live = Boolean(link) && linkLabel !== "GitHub";

  return (
    <section id="cs-cover" className="brief" data-play={play} style={{ "--proj": look.accent } as React.CSSProperties}>
      <div aria-hidden="true" className="brief__bg">
        <span className="brief__sun" />
      </div>
      <div className="wrap">
        <div className="brief__top in" style={d(0.05)}>
          <TransitionLink href="/#projects" label="Missions" className="brief__back">
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            All missions
          </TransitionLink>
          <span className="brief__plate">
            Mission {pad(plate)} <span>of {pad(total)}</span>
          </span>
        </div>

        <div className="brief__grid">
          <div>
            <p className="brief__kicker in" style={d(0.1)}>
              <span className="brief__dot" aria-hidden="true" />
              Mission {pad(plate)} / {category}
              <span className="brief__badge">{live ? "Live" : "Source"}</span>
            </p>
            <h1 className="brief__name in" style={d(0.16)}>
              <span aria-hidden="true" className="brief__shade">
                {name}
              </span>
              <span className="brief__fill">{name}</span>
            </h1>
            <p aria-hidden="true" className="brief__code in" style={d(0.3)}>
              {look.codename}
            </p>
            <p className="brief__tagline t-pretty in" style={d(0.34)}>
              {tagline}
            </p>
            <div className="brief__actions in" style={d(0.4)}>
              {link && (
                <a href={link} target="_blank" rel="noreferrer" className="btn btn--primary">
                  {linkLabel}
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}
              <TransitionLink
                href="/#contact"
                label="Contact"
                className="btn btn--ghost"
                onClick={() => startMissionDraft(name)}
              >
                <span aria-hidden="true" className="btn__dot" />
                Discuss a project like this
              </TransitionLink>
            </div>
          </div>

          <div className="brief__intel in" style={d(0.3)}>
            <p className="brief__intel-k">
              <PinIcon className="h-3.5 w-3.5" />
              {look.location}
            </p>
            <dl className="brief__facts">
              {facts.map((fact) => (
                <div key={fact.k} className="brief__fact">
                  <dt>{fact.k}</dt>
                  <dd>{fact.n !== undefined ? <CountUp value={fact.n} /> : fact.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {lead && (
          <div className="brief__shot in" style={d(0.46)}>
            <span className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lead.src} alt={lead.alt} decoding="async" fetchPriority="high" />
              <span aria-hidden="true" className="frame__rec">
                <span className="frame__dot" /> REC / {look.codename}
              </span>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
