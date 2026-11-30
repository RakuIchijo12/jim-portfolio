"use client";

import { useEffect, useState } from "react";
import { scrollToTarget } from "@/app/components/motion/smooth-scroll";
import { CheckIcon, ArrowUpRightIcon } from "@/app/components/ui/icons";

export type Chapter = { id: string; title: string };

/**
 * The mission checklist in the margin: each chapter ticks off once you
 * have passed it, and the one being read is lit. Sticky beside the text on
 * wide screens, hidden on phones where the chapters simply follow.
 */
export default function Contents({
  chapters,
  link,
  linkLabel,
}: {
  chapters: Chapter[];
  link: string;
  linkLabel: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = chapters.findIndex((c) => c.id === entry.target.id);
          if (i >= 0) setActive(i);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [chapters]);

  return (
    <div className="checklist">
      <p className="checklist__k">Objectives</p>
      <nav aria-label="Case study contents">
        <ol className="checklist__list">
          {chapters.map((chapter, i) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                className="checklist__link"
                data-done={i < active}
                aria-current={active === i ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToTarget(`#${chapter.id}`, { offset: -90 });
                }}
              >
                <span aria-hidden="true" className="checklist__box">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {chapter.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {link ? (
        <a href={link} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm checklist__cta">
          {linkLabel}
          <ArrowUpRightIcon />
        </a>
      ) : (
        <p className="checklist__private">Deployed internally for the client&apos;s staff.</p>
      )}
    </div>
  );
}
