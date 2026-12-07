"use client";

import { useState } from "react";
import { m, type Variants } from "framer-motion";
import { contactEmail, contactPhone, socialLinks } from "@/app/lib/data";
import DeferredContactForm from "@/app/deferred-contact-form";
import SectionHead from "@/app/components/ui/section-head";
import { ease, Reveal } from "@/app/components/ui/reveal";
import LocalTime from "@/app/components/ui/local-time";
import { PinIcon } from "@/app/components/ui/game-icons";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, PhoneIcon, SocialIcon } from "@/app/components/ui/icons";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="icon-btn icon-btn--sm"
      aria-label={copied ? "Email copied" : "Copy email address"}
      onClick={() => {
        navigator.clipboard?.writeText(contactEmail).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        });
      }}
    >
      {copied ? <CheckIcon className="h-4 w-4 text-accent" /> : <CopyIcon className="h-4 w-4" />}
    </button>
  );
}

const rows: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const row: Variants = {
  hidden: { opacity: 0, x: -14 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

const TONES: Record<string, [string, string]> = {
  linkedin: ["#5AA8FF", "#2D6BD8"],
  github: ["#5B4A73", "#2A1C3B"],
  facebook: ["#7A8CFF", "#4453D6"],
};

export default function ContactSection() {
  const socials = socialLinks.filter((link) => link.icon !== "mail");

  return (
    <section id="contact" className="section contact defer-render">
      <div aria-hidden="true" className="contact__glow" />
      <div className="wrap relative">
        <SectionHead
          index="06"
          kicker="Contact"
          plain="Hire me"
          script="Let's talk"
          title="Got a *job* for me?"
          lead="Hiring for a role, planning a system, or keeping an old one alive? Send a text and I will answer with a clear next step."
          end={
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="pulse-dot" />
              <span className="hidden sm:inline">Usually replies within 24 hours</span>
              <span className="sm:hidden">Replies in 24h</span>
            </span>
          }
        />

        <div className="contact__grid">
          <div className="contacts">
            <p className="panel__k">Contacts</p>
            <m.ul className="contacts__list" variants={rows} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
              <m.li className="crow" variants={row} style={{ "--a": "#FF6BB0", "--b": "#D4106F" } as React.CSSProperties}>
                <span aria-hidden="true" className="crow__avatar">
                  <SocialIcon icon="mail" className="h-4 w-4" />
                </span>
                <span className="crow__who">
                  <span className="crow__k">Email</span>
                  <a href={`mailto:${contactEmail}`} className="crow__v u-link">
                    {contactEmail}
                  </a>
                </span>
                <CopyEmail />
              </m.li>
              <m.li className="crow" variants={row} style={{ "--a": "#FFB347", "--b": "#F2702A" } as React.CSSProperties}>
                <span aria-hidden="true" className="crow__avatar">
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <span className="crow__who">
                  <span className="crow__k">Phone</span>
                  <a href={`tel:${contactPhone.replace(/\s/g, "")}`} className="crow__v u-link">
                    {contactPhone}
                  </a>
                </span>
              </m.li>
              {socials.map((link) => (
                <m.li
                  key={link.label}
                  className="crow"
                  variants={row}
                  style={{ "--a": TONES[link.icon]?.[0] ?? "#9B7BFF", "--b": TONES[link.icon]?.[1] ?? "#6E3BE8" } as React.CSSProperties}
                >
                  <span aria-hidden="true" className="crow__avatar">
                    <SocialIcon icon={link.icon} className="h-4 w-4" />
                  </span>
                  <span className="crow__who">
                    <span className="crow__k">{link.label}</span>
                    <a href={link.href} target="_blank" rel="noreferrer" className="crow__v u-link">
                      {link.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </a>
                  </span>
                  <ArrowUpRightIcon className="crow__go h-3.5 w-3.5" />
                </m.li>
              ))}
            </m.ul>

            <Reveal delay={0.2} y={16}>
              <p className="contacts__base">
                <PinIcon className="h-3.5 w-3.5" />
                <span>
                  Davao City, Philippines
                  <LocalTime className="contacts__time" prefix="Local time" />
                </span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={30}>
            <DeferredContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
