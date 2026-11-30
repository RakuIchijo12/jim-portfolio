"use client";

import { useState } from "react";
import { m, type Variants } from "framer-motion";
import { aboutBio, aboutCards, experience, labNotes } from "@/app/lib/data";
import SectionHead from "@/app/components/ui/section-head";
import { ease, Reveal } from "@/app/components/ui/reveal";
import { LogoMark } from "@/app/components/ui/glyphs";
import { PinIcon } from "@/app/components/ui/game-icons";

const TURF = ["Healthcare", "ERP", "CRM", "HR & Payroll", "Dashboards", "IoT"];
const crew = experience.find((job) => job.current)?.company.match(/\(([^)]+)\)/)?.[1] ?? "Davao";

type Look = "duty" | "off";

const LOOKS: Record<Look, { src: string; width: number; height: number; alt: string; caption: string }> = {
  duty: {
    src: "/images/jim-studio-portrait-640.webp",
    width: 640,
    height: 960,
    alt: "Studio portrait of Jimuel Dave Rodado in a brown polo against an olive backdrop",
    caption: "On duty / Studio",
  },
  off: {
    src: "/images/jim-cafe-portrait-optimized.webp",
    width: 768,
    height: 1154,
    alt: "Jimuel Dave Rodado smiling with his arms crossed at a garden cafe in Davao City",
    caption: "Off duty / Garden cafe, Davao City",
  },
};

/**
 * The player card: the photo whole at its own 2:3, with a character switch
 * between the studio portrait and the off-duty one. Both are real photos;
 * the switch only cross-fades between them.
 */
function PlayerCard() {
  const [look, setLook] = useState<Look>("off");
  const [switches, setSwitches] = useState(0);
  const switchTo = (next: Look) => {
    if (next === look) return;
    setLook(next);
    setSwitches((n) => n + 1);
  };

  return (
    <Reveal className="pcard-at" y={28}>
      <figure className="pcard">
        <div className="pcard__top">
          <LogoMark className="pcard__mark" />
          <span className="pcard__who">
            <span className="pcard__name">Jimuel Rodado</span>
            <span className="pcard__crew">
              Crew <b>[{crew}]</b>
            </span>
          </span>
          <span className="pcard__p1">P1</span>
        </div>

        <div className="pcard__photo" data-look={look}>
          {(Object.keys(LOOKS) as Look[]).map((key) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={key}
              src={LOOKS[key].src}
              width={LOOKS[key].width}
              height={LOOKS[key].height}
              alt={LOOKS[key].alt}
              className="pcard__img"
              data-on={look === key}
              aria-hidden={look === key ? undefined : true}
              loading="lazy"
              decoding="async"
            />
          ))}
          {switches > 0 && <span key={switches} aria-hidden="true" className="pcard__flash" />}
        </div>

        <div className="pcard__switch" role="group" aria-label="Switch character">
          <button type="button" aria-pressed={look === "duty"} onClick={() => switchTo("duty")}>
            On duty
          </button>
          <button type="button" aria-pressed={look === "off"} onClick={() => switchTo("off")}>
            Off duty
          </button>
        </div>

        <figcaption className="pcard__cap">
          <PinIcon className="h-3 w-3" />
          {LOOKS[look].caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}

const bars: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const fill = (value: number): Variants => ({
  hidden: { scaleX: 0 },
  shown: { scaleX: value / 100, transition: { duration: 1.3, ease } },
});

/* Skill bars, segmented the way a game's stats screen draws them. */
function Skills() {
  return (
    <div className="panel skills">
      <p className="panel__k">Skills</p>
      <m.ul className="skills__list" variants={bars} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.5 }}>
        {labNotes.map((note) => (
          <li key={note.label} className="skill">
            <span className="skill__name">{note.label}</span>
            <span className="skill__bar">
              <m.span className="skill__fill" variants={fill(note.value)} />
              <span aria-hidden="true" className="skill__ticks" />
            </span>
            <span className="skill__n">{note.display}</span>
          </li>
        ))}
        <li className="skill skill--special">
          <span className="skill__name">
            Special ability
            <b>AI-assisted development</b>
          </span>
          <span className="skill__bar">
            <m.span className="skill__fill" variants={fill(100)} />
            <span aria-hidden="true" className="skill__shine" />
          </span>
          <span className="skill__note t-pretty">
            Claude, OpenAI and Codex in the daily workflow: reviews, refactors and faster delivery.
          </span>
        </li>
      </m.ul>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="section defer-render">
      <div className="wrap">
        <SectionHead
          index="01"
          kicker="Profile"
          plain="About"
          script="Meet the player"
          title="Built for systems that *can't fail.*"
          lead="A software engineer trained as a computer engineer: comfortable from the database schema up to the interface, and down to the hardware when a project needs it."
        />

        <div className="profile">
          <PlayerCard />

          <div className="profile__main">
            <Reveal y={24}>
              <div className="panel bio">
                <p className="panel__k">Character bio</p>
                {aboutBio.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="bio__p t-pretty">
                    {paragraph}
                  </p>
                ))}
                <ul className="turf" aria-label="Domains">
                  {TURF.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <m.ul className="intel" variants={bars} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
              {aboutCards.map((card) => (
                <m.li key={card.title} className="intel__card" variants={rise}>
                  <p className="intel__k">{card.title}</p>
                  <p className="intel__v">{card.value}</p>
                  <p className="intel__copy t-pretty">{card.copy}</p>
                </m.li>
              ))}
            </m.ul>

            <Reveal y={24} delay={0.1}>
              <Skills />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
