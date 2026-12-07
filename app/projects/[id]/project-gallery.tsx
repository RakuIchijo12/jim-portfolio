"use client";

import { useEffect, useMemo, useRef } from "react";
import { m, useInView, type Variants } from "framer-motion";
import type { projects } from "@/app/lib/data";
import { lookFor, pad } from "@/app/lib/project-looks";
import { discover, showHelp, startMissionDraft } from "@/app/lib/game";
import { missionStops } from "@/app/lib/stops";
import { useIntroDone } from "@/app/components/motion/intro";
import { TransitionLink } from "@/app/components/motion/page-transition";
import { ease, Reveal } from "@/app/components/ui/reveal";
import { TechList } from "@/app/components/ui/tech";
import { Blip, type BlipKind } from "@/app/components/ui/game-icons";
import { ArrowRightIcon, CheckIcon } from "@/app/components/ui/icons";
import { Flow } from "@/app/components/projects-section";
import Hud from "@/app/components/hud";
import CaseNav from "./case-nav";
import Cover, { type Fact } from "./cover";
import Contents, { type Chapter } from "./contents";
import Screens from "./screens";
import NextCover from "./next-cover";

type Project = (typeof projects)[number];
export type Sibling = {
  id: string;
  name: string;
  category: string;
  n: number;
};

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/** A chapter opens with its blip, its title and a rule. */
function DocHead({ n, title, blip }: { n: number; title: string; blip: BlipKind }) {
  return (
    <header className="doc__head">
      <span aria-hidden="true" className="doc__blip">
        <Blip kind={blip} className="h-3.5 w-3.5" />
      </span>
      <h2 className="doc__title">{title}</h2>
      <span aria-hidden="true" className="doc__n">
        {pad(n)}
      </span>
      <m.span
        aria-hidden="true"
        className="doc__rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.1, ease }}
      />
    </header>
  );
}

/**
 * The end of the mission: "Mission passed" with the stats, and a payout
 * the first time a visitor reaches it this session.
 */
function Finale({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reached = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!reached) return;
    if (discover(`mission-${project.id}`, 25000, false)) {
      showHelp("Mission passed", `*${project.name}* complete. Respect +`, "reward");
    }
  }, [reached, project.id, project.name]);

  return (
    <div ref={ref} className="finale" data-on={reached}>
      <p className="finale__k">Mission {pad(index)}</p>
      <p className="finale__title">
        <span aria-hidden="true" className="finale__shade">
          Mission passed
        </span>
        <span className="finale__fill">Mission passed</span>
      </p>
      <p className="finale__name">{project.name}</p>
      <dl className="finale__stats">
        <div>
          <dt>Objectives</dt>
          <dd>
            {project.features.length}/{project.features.length}
          </dd>
        </div>
        <div>
          <dt>Screens</dt>
          <dd>{project.images.length}</dd>
        </div>
        <div>
          <dt>Loadout</dt>
          <dd>{project.technologies.length}</dd>
        </div>
        <div>
          <dt>Respect</dt>
          <dd>+</dd>
        </div>
      </dl>
      <div className="finale__actions">
        <TransitionLink
          href="/#contact"
          label="Contact"
          className="btn btn--primary"
          onClick={() => startMissionDraft(project.name)}
        >
          Discuss a project like this
          <ArrowRightIcon className="h-4 w-4" />
        </TransitionLink>
        <TransitionLink href="/#projects" label="Missions" className="btn btn--ghost">
          Back to missions
        </TransitionLink>
      </div>
    </div>
  );
}

export default function ProjectView({
  project,
  index,
  total,
  prev,
  next,
}: {
  project: Project;
  index: number;
  total: number;
  prev: Sibling | null;
  next: Sibling | null;
}) {
  const play = useIntroDone();
  const look = lookFor(project.id);
  const shots = project.images;
  const count = shots.length;
  const hasRoute = look.flow.length > 0;
  const stops = useMemo(() => missionStops(hasRoute), [hasRoute]);

  const chapters: Chapter[] = stops.filter((s) => s.id !== "cs-cover").map((s) => ({ id: s.id, title: s.label }));
  const n = (id: string) => chapters.findIndex((c) => c.id === id) + 1;

  const facts: Fact[] = [
    { k: "Technologies", n: project.technologies.length },
    { k: "Objectives", n: project.features.length },
    { k: "Screens", n: count },
    { k: "Route stages", n: look.flow.length || 1 },
  ];

  return (
    <>
      <CaseNav name={project.name} mission={`Mission ${pad(index)}`} link={project.link} linkLabel={project.linkLabel} />

      <main className="cs" style={{ "--proj": look.accent } as React.CSSProperties}>
        <Cover
          name={project.name}
          tagline={project.tagline}
          category={project.category}
          plate={index}
          total={total}
          link={project.link}
          linkLabel={project.linkLabel}
          look={look}
          facts={facts}
          lead={shots.find((shot) => !/logo/i.test(shot.alt)) ?? shots[0] ?? null}
          play={play}
        />

        <div className="wrap docs">
          <aside className="docs__rail">
            <Contents chapters={chapters} link={project.link} linkLabel={project.linkLabel} />
          </aside>

          <div className="docs__main">
            <section id="cs-overview" className="doc">
              <DocHead n={n("cs-overview")} title="Intel" blip="intel" />
              <Reveal y={20}>
                <p className="doc__lead t-pretty">{project.overview}</p>
              </Reveal>
              <div className="doc__cols">
                {project.details.map((detail, i) => (
                  <Reveal key={detail.slice(0, 24)} delay={i * 0.08} y={20}>
                    <p className="doc__p t-pretty">{detail}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            {hasRoute && (
              <section id="cs-architecture" className="doc">
                <DocHead n={n("cs-architecture")} title="The route" blip="route" />
                <p className="doc__note">Source to screen, in the order the data travels: from A to B.</p>
                <Reveal y={20}>
                  <Flow id={project.id} />
                </Reveal>
              </section>
            )}

            <section id="cs-screens" className="doc defer-render">
              <DocHead n={n("cs-screens")} title="Surveillance" blip="intel" />
              <Screens shots={shots} />
            </section>

            <section id="cs-features" className="doc defer-render">
              <DocHead n={n("cs-features")} title="Objectives" blip="goal" />
              <m.ul
                className="checks"
                variants={list}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.15 }}
              >
                {project.features.map((feature) => (
                  <m.li key={feature} variants={item} className="checks__item">
                    <span aria-hidden="true" className="checks__box">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span className="t-pretty">{feature}</span>
                  </m.li>
                ))}
              </m.ul>
            </section>

            <section id="cs-stack" className="doc defer-render">
              <DocHead n={n("cs-stack")} title="Loadout" blip="loadout" />
              <TechList items={project.technologies} className="doc__stack" />
              <Finale project={project} index={index} />
            </section>
          </div>
        </div>

        <NextCover prev={prev} next={next} />
      </main>
      <Hud stops={stops} />
    </>
  );
}
