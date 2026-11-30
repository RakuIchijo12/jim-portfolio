"use client";

import { lookFor } from "@/app/lib/project-looks";
import { TransitionLink } from "@/app/components/motion/page-transition";
import { ArrowLeftIcon, ArrowRightIcon } from "@/app/components/ui/icons";

type Sibling = { id: string; name: string; category: string; n: number };

function Card({ sibling, dir }: { sibling: Sibling; dir: "prev" | "next" }) {
  const look = lookFor(sibling.id);
  return (
    <TransitionLink
      href={`/projects/${sibling.id}`}
      label={sibling.name}
      className="pager__card"
      data-dir={dir}
      data-cursor={dir === "next" ? "Next" : "Prev"}
      style={{ "--proj": look.accent } as React.CSSProperties}
      aria-label={`${dir === "next" ? "Next" : "Previous"} mission: ${sibling.name}`}
    >
      {look.thumb && (
        <span aria-hidden="true" className="pager__bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={look.thumb} alt="" loading="lazy" decoding="async" />
        </span>
      )}
      <span className="pager__k">
        {dir === "prev" && <ArrowLeftIcon className="h-3.5 w-3.5" />}
        {dir === "next" ? "Next mission" : "Previous mission"}
        {dir === "next" && <ArrowRightIcon className="h-3.5 w-3.5" />}
      </span>
      <span className="pager__name">{sibling.name}</span>
      <span className="pager__code">{look.codename}</span>
      <span className="pager__cat">
        <span aria-hidden="true" className="pager__dot" />
        Mission {String(sibling.n).padStart(2, "0")} / {sibling.category}
      </span>
    </TransitionLink>
  );
}

/** The page ends on the neighbouring missions, one on each side. */
export default function NextCover({ prev, next }: { prev: Sibling | null; next: Sibling | null }) {
  if (!prev && !next) return null;
  return (
    <section aria-label="More missions" className="pager defer-render">
      <div className="wrap pager__grid">
        {prev && <Card sibling={prev} dir="prev" />}
        {next && <Card sibling={next} dir="next" />}
      </div>
    </section>
  );
}
