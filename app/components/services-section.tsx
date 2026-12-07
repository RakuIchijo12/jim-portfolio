"use client";

import { m, type Variants } from "framer-motion";
import { contracts, experience, planSteps, projects, quickReplies, type ContractProof } from "@/app/lib/data";
import { lookFor, pad } from "@/app/lib/project-looks";
import { startDraft } from "@/app/lib/game";
import SectionHead from "@/app/components/ui/section-head";
import { ease, Reveal } from "@/app/components/ui/reveal";
import { TechList } from "@/app/components/ui/tech";
import { TransitionLink } from "@/app/components/motion/page-transition";
import { scrollToTarget } from "@/app/components/motion/smooth-scroll";
import { Blip, PlayIcon } from "@/app/components/ui/game-icons";
import { ArrowRightIcon, CheckIcon } from "@/app/components/ui/icons";

type Contract = (typeof contracts)[number];

const grid: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const newProject = quickReplies.find((reply) => reply.topic === "New project") ?? quickReplies[0];

/** Off to the phone, with the message already started. */
function take(contract: Contract) {
  startDraft(`${contract.codename}: ${contract.title}`, `Hi Jimuel! I'd like to talk about ${contract.ask}. Here's what we need: `);
  scrollToTarget("#contact");
}

const shortName = (name: string) => name.split(" ").slice(0, 2).join(" ");

/** "Southern Philippines Medical Center (SPMC)" -> "SPMC", "Jairosoft Inc." -> "Jairosoft". */
const shortCompany = (company: string) => company.match(/\(([^)]+)\)/)?.[1] ?? company.replace(/,?\s+Inc\.?$/, "");

/** One line of proof: a mission opens its case study, a role scrolls to the career route. */
function Proof({ proof }: { proof: ContractProof }) {
  if ("mission" in proof) {
    const i = projects.findIndex((p) => p.id === proof.mission);
    if (i < 0) return null;
    const project = projects[i];
    return (
      <li>
        <TransitionLink
          href={`/projects/${project.id}`}
          label={project.name}
          className="job__chip"
          style={{ "--chip": lookFor(project.id).accent } as React.CSSProperties}
          aria-label={`Mission ${pad(i + 1)}: open the ${project.name} case study`}
        >
          <PlayIcon className="h-2.5 w-2.5" />
          <span className="job__chip-k">Mission {pad(i + 1)}</span>
          {shortName(project.name)}
        </TransitionLink>
      </li>
    );
  }

  const job = experience.find((j) => j.company === proof.role);
  if (!job) return null;
  return (
    <li>
      <button
        type="button"
        className="job__chip"
        onClick={() => scrollToTarget("#experience")}
        aria-label={`${job.role} at ${job.company}: see it on the career route`}
      >
        <Blip kind="career" className="h-3 w-3" />
        <span className="job__chip-k">{job.current ? "Current role" : "Role"}</span>
        {shortCompany(job.company)}
      </button>
    </li>
  );
}

/* One line icon per contract, in the stack wheel's drawing style. */
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
} as const;

function JobGlyph({ id, className = "h-5 w-5" }: { id: Contract["id"]; className?: string }) {
  switch (id) {
    case "back-office":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <path d="M4 21V6l8-3 8 3v15M3 21h18M8 9h1.5M8 13h1.5M14.5 9H16M14.5 13H16M10.5 21v-4h3v4" />
        </svg>
      );
    case "code-blue":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <path d="M2.5 12.5h4l2-5 3.5 10 2.5-6.5 1.5 1.5h5.5" />
        </svg>
      );
    case "showroom":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <path d="M3.5 4h17l1 5a2.6 2.6 0 0 1-4.8 1.3A2.6 2.6 0 0 1 12 11a2.6 2.6 0 0 1-4.7-.7A2.6 2.6 0 0 1 2.5 9ZM4.5 11.5V20h15v-8.5M9.5 20v-5h5v5" />
        </svg>
      );
    case "wiretap":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <circle cx="12" cy="12" r="1.7" />
          <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
        </svg>
      );
    case "hot-wire":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5M10.5 10.5h3v3h-3Z" />
        </svg>
      );
    case "fixer":
      return (
        <svg aria-hidden="true" className={className} {...line}>
          <path d="M14.8 5.2a4.2 4.2 0 0 0 4.9 5.6l-8.9 8.9a2.2 2.2 0 1 1-3.1-3.1l8.9-8.9a4.2 4.2 0 0 0-1.8-2.5Z" />
          <path d="m15.6 3.4 3.2 3.2" />
        </svg>
      );
  }
}

function ContractCard({ contract, n }: { contract: Contract; n: number }) {
  return (
    <m.li className="job" variants={rise} style={{ "--job": contract.hue } as React.CSSProperties}>
      <div className="job__top">
        <span className="job__n">C-{pad(n)}</span>
        <span className="job__status">
          <span aria-hidden="true" className="job__dot" />
          Open
        </span>
        <span aria-hidden="true" className="job__glyph">
          <JobGlyph id={contract.id} />
        </span>
      </div>

      <p aria-hidden="true" className="job__code">
        {contract.codename}
      </p>
      <h3 className="job__title">{contract.title}</h3>
      <p className="job__pitch t-pretty">{contract.pitch}</p>

      <p className="job__k">You get</p>
      <ul className="job__gets">
        {contract.gets.map((item) => (
          <li key={item}>
            <span aria-hidden="true" className="job__tick">
              <CheckIcon className="h-3 w-3" />
            </span>
            <span className="t-pretty">{item}</span>
          </li>
        ))}
      </ul>

      <p className="job__k">Proven on</p>
      <ul className="job__proof">
        {contract.proof.map((proof) => (
          <Proof key={"mission" in proof ? proof.mission : proof.role} proof={proof} />
        ))}
      </ul>

      <div className="job__foot">
        <TechList items={contract.stack} size="sm" className="job__stack" />
        <button
          type="button"
          className="job__take"
          onClick={() => take(contract)}
          aria-label={`Take the ${contract.title} contract: start a message to Jimuel`}
        >
          Take the contract
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </m.li>
  );
}

/**
 * How a job runs, as a heist board: four cards pinned in a row and joined
 * by a string, the last one the finale. The cards hang a little crooked and
 * straighten when pointed at; nothing here moves on its own.
 */
function PlanBoard() {
  return (
    <Reveal className="plan-at" y={30} amount={0.2}>
      <div className="plan">
        <div className="plan__head">
          <div>
            <p className="plan__k">Heist board</p>
            <h3 className="plan__title">
              How a contract <span className="t-em">runs</span>
            </h3>
          </div>
          <p className="plan__note t-pretty">
            The same four steps for a new build or a rescue, so you always know what comes next.
          </p>
        </div>

        <ol className="plan__steps">
          {planSteps.map((step, i) => (
            <li key={step.label} className="plan__step" data-finale={i === planSteps.length - 1}>
              <span aria-hidden="true" className="plan__pin" />
              <div className="plan__paper">
                <p className="plan__tag">
                  <span>{step.tag}</span>
                  <span aria-hidden="true" className="plan__no">
                    {pad(i + 1)}
                  </span>
                </p>
                <p className="plan__label">{step.label}</p>
                <p className="plan__plain">{step.plain}</p>
                <p className="plan__copy t-pretty">{step.copy}</p>
                <p className="plan__get">
                  <span>You get</span>
                  {step.get}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="plan__foot">
          <p className="plan__cta-copy">
            Setup 01 starts with a message. <span>Replies within 24 hours.</span>
          </p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              startDraft(newProject.topic, newProject.body);
              scrollToTarget("#contact");
            }}
          >
            <PlayIcon />
            Start the job
          </button>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * What a client can hire for, as a board of open contracts: each one says
 * what you get and points at the mission or role that proves it, and
 * taking one starts the message on the phone below.
 */
export default function ServicesSection() {
  return (
    <section id="services" className="section jobs-section defer-render">
      <div className="wrap">
        <SectionHead
          index="05"
          kicker="Contracts"
          plain="Services"
          script="Open for hire"
          title="What I can *build for you.*"
          lead="Six kinds of jobs I take on, each one backed by a mission or a role you can check. Take a contract and your message is already half written."
          aside={
            <p className="unlock">
              <span className="unlock__n">{pad(contracts.length)}</span>
              <span className="unlock__l">
                Contracts open
                <br />
                <span className="text-subtle">projects, roles and rescues</span>
              </span>
            </p>
          }
        />

        <m.ul
          className="jobs"
          variants={grid}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.05 }}
        >
          {contracts.map((contract, i) => (
            <ContractCard key={contract.id} contract={contract} n={i + 1} />
          ))}
        </m.ul>

        <PlanBoard />
      </div>
    </section>
  );
}
