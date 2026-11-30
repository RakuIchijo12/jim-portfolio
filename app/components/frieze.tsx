"use client";

import { useRef } from "react";
import { experience, projects, totalTechnologies } from "@/app/lib/data";
import { useOffscreenPause } from "@/app/components/ui/use-offscreen";

/* Real news only: every headline is a line from the work below. */
const current = experience.find((job) => job.current);

const HEADLINES = [
  current && `${current.role} on duty at ${current.company.replace(/\s*\(.*\)$/, "")}, building hospital systems`,
  "Marrea Estates ERP: eight modules shipped, processing 70% faster",
  "Velora Motors storefront goes live with a budget finder and a lead pipeline",
  "Obsentry tracks University of Mindanao vehicles in real time",
  "Eingress secures a company building, door by door",
  `Arsenal confirmed at ${totalTechnologies} tools across ${projects.length} shipped missions`,
  "Local engineer available for work. Replies within 24 hours",
].filter(Boolean) as string[];

/**
 * A news ticker between the hero and the profile, the kind that runs under
 * a game's TV broadcast. One transform loop, paused while off screen and on
 * hover; the list is doubled so the loop has no seam.
 */
export default function Frieze() {
  const ref = useRef<HTMLElement>(null);
  useOffscreenPause(ref);

  return (
    <section ref={ref} className="ticker" aria-label="Headlines">
      <p className="ticker__label">
        <span className="ticker__live">Live</span>
        <span className="ticker__station">Davao News 24</span>
      </p>
      <div className="ticker__track">
        <ul className="ticker__list">
          {[...HEADLINES, ...HEADLINES].map((line, i) => (
            <li key={i} className="ticker__item" aria-hidden={i >= HEADLINES.length ? "true" : undefined}>
              <span aria-hidden="true" className="ticker__star">
                &#9733;
              </span>
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
