"use client";

import { useRef, useState } from "react";
import { m, useScroll, useSpring, type Variants } from "framer-motion";
import { experience } from "@/app/lib/data";
import SectionHead from "@/app/components/ui/section-head";
import { TechList } from "@/app/components/ui/tech";
import { ease } from "@/app/components/ui/reveal";
import { Blip, PinIcon } from "@/app/components/ui/game-icons";

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const entry: Variants = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

/** "Full-time · On-site" -> ["Full-time", "On-site"]. */
const parts = (type: string) => type.split("·").map((s) => s.trim());

/**
 * The career as a GPS route down the page: a road with the route drawn on
 * it as you scroll, a stop per role (newest first, "you are here" on the
 * current one), and the start flag at the degree. Each stop opens into its
 * mission log: what the role added, and the stack it ran on.
 */
export default function ExperienceSection() {
  const [open, setOpen] = useState<number | null>(0);
  const routeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: routeRef, offset: ["start 75%", "end 55%"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experience" className="section section--map defer-render">
      <div aria-hidden="true" className="streets" />
      <div className="wrap relative">
        <SectionHead
          index="04"
          kicker="Career"
          plain="Experience"
          script="The road so far"
          title="Software that serves *real institutions.*"
          lead="Healthcare systems, ERP platforms, APIs and workflows built for reliability."
          aside={
            <p className="unlock">
              <span className="unlock__n">{String(experience.length).padStart(2, "0")}</span>
              <span className="unlock__l">
                Stops on the route
                <br />
                <span className="text-subtle">from internship to hospital systems</span>
              </span>
            </p>
          }
        />

        <div ref={routeRef} className="route-at">
        <span aria-hidden="true" className="route__road">
          <m.span className="route__gps" style={{ scaleY: drawn }} />
        </span>
        <m.ol
          className="route"
          variants={list}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.1 }}
        >
          {experience.map((job, i) => {
            const isOpen = open === i;
            const panelId = `stop-panel-${i}`;
            return (
              <m.li
                key={`${job.company}-${job.period}`}
                className="stop"
                data-open={isOpen}
                data-current={job.current}
                variants={entry}
              >
                <span aria-hidden="true" className="stop__blip">
                  {job.current ? <span className="stop__me" /> : <Blip kind="career" className="h-3.5 w-3.5" />}
                </span>
                <h3 className="m-0">
                  <button
                    type="button"
                    className="stop__head"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="stop__line1">
                      {job.current && <span className="stop__here">You are here</span>}
                      <span className="stop__when">{job.period}</span>
                    </span>
                    <span className="stop__role">{job.role}</span>
                    <span className="stop__company">{job.company}</span>
                    <span className="stop__tags">
                      {parts(job.type).map((p) => (
                        <span key={p}>{p}</span>
                      ))}
                      <span>
                        <PinIcon className="h-3 w-3" />
                        {job.location.replace(", Philippines", "")}
                      </span>
                    </span>
                    <span aria-hidden="true" className="stop__toggle">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>

                <div id={panelId} className="stop__panel" inert={!isOpen}>
                  <div className="stop__panel-in">
                    <div className="stop__box">
                      <p className="stop__log-head">
                        <span>Mission log</span>
                        <span className="stop__stat">
                          <b>+{job.points.length}</b> contributions
                        </span>
                      </p>
                      <ul className="stop__points">
                        {job.points.map((point) => (
                          <li key={point.slice(0, 32)} className="t-pretty">
                            {point}
                          </li>
                        ))}
                      </ul>
                      {job.stack.length > 0 && <TechList items={job.stack} size="sm" className="stop__stack" />}
                    </div>
                  </div>
                </div>
              </m.li>
            );
          })}

          <li className="route__start">
            <span aria-hidden="true" className="route__flag">
              <Blip kind="missions" className="h-3.5 w-3.5" />
            </span>
            <span>
              <b>Start</b> / BS Computer Engineering, University of Mindanao
            </span>
          </li>
        </m.ol>
        </div>
      </div>
    </section>
  );
}
