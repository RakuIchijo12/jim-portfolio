import type { Metadata } from "next";
import NavBar            from "./components/nav-bar";
import HeroSection       from "./components/hero-section";
import Frieze            from "./components/frieze";
import AboutSection      from "./components/about-section";
import StackSection      from "./components/stack-section";
import ProjectsSection   from "./components/projects-section";
import ExperienceSection from "./components/experience-section";
import ServicesSection   from "./components/services-section";
import ContactSection    from "./components/contact-section";
import SiteFooter        from "./components/site-footer";
import Hud               from "./components/hud";
import { HOME_STOPS }    from "./lib/stops";
import { contracts, experience, siteUrl, socialLinks } from "./lib/data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const current = experience.find((job) => job.current);

/* Who this site is about, for search engines: the person, where he works,
   where he studied, and what he can be hired for. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jimuel Dave Rodado",
  jobTitle: "Software Engineer",
  description:
    "Software Engineer with a Computer Engineering background, building healthcare, ERP and operational systems.",
  url: siteUrl,
  image: `${siteUrl}/images/jim-studio-portrait-640.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Davao City", addressCountry: "PH" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Mindanao" },
  ...(current && { worksFor: { "@type": "Organization", name: current.company.replace(/\s*\(.*\)$/, "") } }),
  sameAs: socialLinks.filter((link) => link.icon !== "mail").map((link) => link.href),
  knowsAbout: [
    "Laravel",
    "FilamentPHP",
    "React",
    "Next.js",
    "TypeScript",
    "Angular",
    "NestJS",
    "PostgreSQL",
    "MySQL",
    ...contracts.map((contract) => contract.title),
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <NavBar />

      <main>
        <HeroSection />
        <Frieze />
        <AboutSection />
        <StackSection />
        <ProjectsSection />
        <ExperienceSection />
        <ServicesSection />
        <ContactSection />
      </main>

      <SiteFooter />
      <Hud stops={HOME_STOPS} radar />
    </>
  );
}
