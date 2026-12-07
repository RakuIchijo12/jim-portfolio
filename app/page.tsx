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

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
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
