"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { heroStats, projects, resumeHref } from "@/app/lib/data";
import { lookFor, pad } from "@/app/lib/project-looks";
import { useIntroDone } from "@/app/components/motion/intro";
import { scrollToTarget } from "@/app/components/motion/smooth-scroll";
import { TransitionLink } from "@/app/components/motion/page-transition";
import LocalTime from "@/app/components/ui/local-time";
import CountUp from "@/app/components/ui/count-up";
import Lockup from "@/app/components/ui/lockup";
import { Mountains, Palm, Skyline } from "@/app/components/ui/scene";
import { PlayIcon } from "@/app/components/ui/game-icons";
import { useOffscreenPause } from "@/app/components/ui/use-offscreen";
import { ArrowDownIcon, DocumentIcon } from "@/app/components/ui/icons";

const STATS = [
  ...heroStats.slice(0, 2),
  { n: projects.length, suffix: "", label: "Missions shipped" },
  ...heroStats.slice(2),
];

/* Three missions on the cover, picked for how well they read small. */
const COVER = ["velora-motors", "obsentry", "marrea-erp"]
  .map((id) => ({ project: projects.find((p) => p.id === id), n: projects.findIndex((p) => p.id === id) + 1 }))
  .filter((x): x is { project: (typeof projects)[number]; n: number } => Boolean(x.project));

/** Entrance delay for one element, in seconds after the loading screen lifts. */
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * The title screen. A Davao sunset (sky, sun, Mt. Apo, the skyline, the
 * gulf and two palms) drifts apart in layers as the page scrolls; over it
 * sit the title lockup and a cover-art collage: the real portrait beside
 * three mission stills, each a way into its case study.
 */
export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const play = useIntroDone();
  useOffscreenPause(ref);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const cityY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const palmY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section id="home" ref={ref} className="hero" data-play={play}>
      <div aria-hidden="true" className="scene">
        <div className="scene__sky" />
        <div className="scene__stars" />
        <m.div className="scene__layer scene__sun-at" style={{ y: sunY }}>
          <span className="scene__sun" />
        </m.div>
        <div className="scene__clouds">
          <i />
          <i />
          <i />
        </div>
        <m.div className="scene__layer scene__far" style={{ y: farY }}>
          <Mountains />
        </m.div>
        <m.div className="scene__layer scene__city" style={{ y: cityY }}>
          <Skyline />
        </m.div>
        <div className="scene__sea">
          <span className="scene__glint" />
        </div>
        <m.div className="scene__layer scene__palms" style={{ y: palmY }}>
          <Palm className="scene__palm scene__palm--l" />
          <Palm className="scene__palm scene__palm--r" />
        </m.div>
        <div className="scene__fade" />
      </div>

      <div className="wrap hero__wrap">
        <div className="hero__copy">
          <p className="hero__status in" style={d(0.05)}>
            <span className="hero__pill">
              <span aria-hidden="true" className="pulse-dot" />
              Available for work
            </span>
            <span className="hero__where">Davao City, PH</span>
            <LocalTime className="hero__time hidden sm:inline" prefix="" />
          </p>

          <Lockup as="h1" size="hero" className="in" style={d(0.14)} />

          <p className="hero__lead t-pretty in" style={d(0.38)}>
            I build the systems hospitals and operations teams run on every day: management
            platforms, business software, and applications where downtime is never an option.
          </p>

          <div className="hero__ctas in" style={d(0.48)}>
            <button type="button" className="btn btn--primary" onClick={() => scrollToTarget("#projects")}>
              <PlayIcon />
              Play the missions
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => scrollToTarget("#contact")}>
              <span aria-hidden="true" className="btn__dot" />
              Contact
            </button>
            <a href={resumeHref} target="_blank" rel="noreferrer" className="btn btn--ghost">
              <DocumentIcon className="h-4 w-4" />
              Résumé
            </a>
          </div>
        </div>

        <div className="hero__cover-at in" style={d(0.26)}>
          <div className="cover">
            <figure className="tile tile--player">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/jim-studio-portrait-1024.webp"
                srcSet="/images/jim-studio-portrait-640.webp 640w, /images/jim-studio-portrait-1024.webp 1024w"
                sizes="(min-width: 1024px) 19rem, 46vw"
                width={1024}
                height={1536}
                alt="Studio portrait of Jimuel Dave Rodado in a brown polo against an olive backdrop"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="tile__tag">
                <b>Jimuel</b>
                <i>Player 1</i>
              </figcaption>
            </figure>

            {COVER.map(({ project, n }) => (
              <TransitionLink
                key={project.id}
                href={`/projects/${project.id}`}
                label={project.name}
                className="tile tile--shot"
                data-cursor="Play"
                aria-label={`Start mission ${pad(n)}: ${project.name}`}
                style={{ "--proj": lookFor(project.id).accent } as React.CSSProperties}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lookFor(project.id).thumb} alt="" width={1200} height={600} decoding="async" />
                <span aria-hidden="true" className="tile__tag">
                  <b>{project.name.split(" ").slice(0, 2).join(" ")}</b>
                  <i>Mission {pad(n)}</i>
                </span>
              </TransitionLink>
            ))}
          </div>

          <p aria-hidden="true" className="neon-sign">
            <span>Davao City</span>
          </p>
        </div>
      </div>

      <div className="wrap">
        <div className="hero__foot in" style={d(0.6)}>
          <dl className="hero__stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="m-0">
                  <CountUp value={stat.n} suffix={stat.suffix} className="hero__stat-n" />
                  <span aria-hidden="true" className="hero__stat-l">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className="hero__scroll"
            onClick={() => scrollToTarget("#about")}
            aria-label="Scroll to the profile"
          >
            <span>Scroll to start</span>
            <ArrowDownIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
