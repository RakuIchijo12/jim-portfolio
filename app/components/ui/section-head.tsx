"use client";

import { m } from "framer-motion";
import { RevealWords, ease } from "@/app/components/ui/reveal";

/**
 * The tag that opens a section, like a tab in a pause menu: the number, the
 * game's name for the place and the plain word for it, and a rule that
 * draws out to the edge.
 */
export function SectionTag({
  index,
  kicker,
  plain,
  end,
  className = "",
}: {
  index: string;
  kicker: string;
  plain?: string;
  end?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`stag ${className}`}>
      <span className="stag__n">{index}</span>
      <span className="stag__k">{kicker}</span>
      {plain && <span className="stag__plain">{plain}</span>}
      <m.span
        aria-hidden="true"
        className="stag__rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.1, ease }}
      />
      {end && <span className="stag__end">{end}</span>}
    </div>
  );
}

/**
 * Tag, a neon script line, a huge squeezed title whose words rise in, a
 * lead and an aside. *word* in the title is filled with the sunset.
 */
export default function SectionHead({
  index,
  kicker,
  plain,
  script,
  title,
  lead,
  aside,
  end,
}: {
  index: string;
  kicker: string;
  plain?: string;
  script?: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
  end?: React.ReactNode;
}) {
  return (
    <header className="shead">
      <SectionTag index={index} kicker={kicker} plain={plain} end={end} />
      <div className="shead__row">
        <div className="shead__main">
          {script && (
            <m.p
              aria-hidden="true"
              className="shead__script"
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.9, ease, delay: 0.35 }}
            >
              {script}
            </m.p>
          )}
          <h2 className="shead__title t-balance">
            <RevealWords text={title} />
          </h2>
          {lead && (
            <m.p
              className="shead__lead t-pretty"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease, delay: 0.15 }}
            >
              {lead}
            </m.p>
          )}
        </div>
        {aside && (
          <m.div
            className="shead__aside"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
          >
            {aside}
          </m.div>
        )}
      </div>
    </header>
  );
}
