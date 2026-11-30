"use client";

import { m } from "framer-motion";
import { projects } from "@/app/lib/data";
import { lookFor, pad } from "@/app/lib/project-looks";
import { TransitionLink } from "@/app/components/motion/page-transition";
import SectionHead from "@/app/components/ui/section-head";
import { TechList } from "@/app/components/ui/tech";
import { ease } from "@/app/components/ui/reveal";
import { PinIcon, PlayIcon } from "@/app/components/ui/game-icons";
import { ArrowUpRightIcon, CheckIcon } from "@/app/components/ui/icons";

type Project = (typeof projects)[number];

/** Source to screen, as a route of waypoints joined by the GPS line. */
export function Flow({ id, compact = false }: { id: string; compact?: boolean }) {
  const flow = lookFor(id).flow;
  if (!flow.length) return null;
  return (
    <ol className="flow" data-compact={compact} aria-label="Data flow">
      {flow.map((node, i) => (
        <li key={node.label} className="flow__node" style={{ "--i": i } as React.CSSProperties}>
          <span className="flow__pin" aria-hidden="true">
            {i === 0 ? "A" : i === flow.length - 1 ? "B" : pad(i + 1)}
          </span>
          <span className="flow__box">
            <span className="flow__layer">{node.layer}</span>
            <span className="flow__label">{node.label}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Mission({ project, index }: { project: Project; index: number }) {
  const look = lookFor(project.id);
  const live = Boolean(project.link) && project.linkLabel !== "GitHub";
  const screens = project.images.length;

  return (
    <m.article
      className="mission"
      data-flip={index % 2 === 1}
      style={{ "--proj": look.accent } as React.CSSProperties}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease }}
      aria-labelledby={`mission-${project.id}`}
    >
      <TransitionLink
        href={`/projects/${project.id}`}
        label={project.name}
        className="mission__media"
        data-cursor="Play"
        aria-label={`Start mission ${pad(index + 1)}: open the ${project.name} case study`}
      >
        <span className="mission__shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={look.thumb} alt="" width={1200} height={600} loading="lazy" decoding="async" />
        </span>
        <span aria-hidden="true" className="mission__card">
          <span className="mission__card-k">Mission {pad(index + 1)}</span>
          <span className="mission__card-v">{look.codename}</span>
        </span>
        <span aria-hidden="true" className="mission__status" data-live={live}>
          <span className="mission__dot" />
          {live ? "Live" : "Source"}
        </span>
        <span aria-hidden="true" className="mission__play">
          <PlayIcon className="h-4 w-4" />
        </span>
      </TransitionLink>

      <div className="mission__info">
        <p className="mission__meta">
          <span className="mission__n">{pad(index + 1)}</span>
          <span className="mission__cat">{project.category}</span>
          <span className="mission__where">
            <PinIcon className="h-3 w-3" />
            {look.location}
          </span>
        </p>
        <h3 id={`mission-${project.id}`} className="mission__name t-balance">
          {project.name}
        </h3>
        <p aria-hidden="true" className="mission__code">
          {look.codename}
        </p>
        <p className="mission__tagline t-pretty">{project.tagline}</p>

        <ul className="mission__goals" aria-label="Objectives">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature}>
              <span aria-hidden="true" className="mission__tick">
                <CheckIcon className="h-3 w-3" />
              </span>
              <span className="t-pretty">{feature}</span>
            </li>
          ))}
        </ul>

        <dl className="mission__pay">
          <div>
            <dt>Features</dt>
            <dd>{pad(project.features.length)}</dd>
          </div>
          <div>
            <dt>Screens</dt>
            <dd>{pad(screens)}</dd>
          </div>
          <div>
            <dt>Tech</dt>
            <dd>{pad(project.technologies.length)}</dd>
          </div>
        </dl>

        <TechList items={project.technologies.slice(0, 6)} size="sm" className="mission__tech" />

        <div className="mission__actions">
          <TransitionLink href={`/projects/${project.id}`} label={project.name} className="btn btn--primary btn--sm">
            <PlayIcon className="h-3 w-3" />
            Start mission
          </TransitionLink>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
              {project.linkLabel}
              <ArrowUpRightIcon />
            </a>
          )}
        </div>
      </div>
    </m.article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section defer-render">
      <div className="wrap">
        <SectionHead
          index="03"
          kicker="Missions"
          plain="Projects"
          script="Selected projects"
          title="Pick your next *mission.*"
          lead="IoT systems, real-time dashboards and full-stack platforms, shipped for real users. Every mission opens a full case study."
          aside={
            <p className="unlock">
              <span className="unlock__n">{pad(projects.length)}</span>
              <span className="unlock__l">
                Missions available
                <br />
                <span className="text-subtle">all passed, all playable</span>
              </span>
            </p>
          }
        />

        <div className="missions">
          {projects.map((project, i) => (
            <Mission key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="missions__more">
          <p>Side jobs, experiments and source code live on GitHub.</p>
          <a href="https://github.com/RakuIchijo12" target="_blank" rel="noreferrer" className="btn btn--ghost">
            github.com/RakuIchijo12
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
