import { useCallback, useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/src/components/SiteHeader";
import { IndexOverlay } from "@/src/components/IndexOverlay";
import { CinematicHero } from "@/src/components/CinematicHero";
import { DarkroomHelix } from "@/src/components/DarkroomHelix";
import { AboutSection } from "@/src/components/AboutSection";
import { StudioSection } from "@/src/components/StudioSection";
import { VenturesSection } from "@/src/components/VenturesSection";
import { SelectedProjectsSection } from "@/src/components/SelectedProjectsSection";
import { FieldworkArchiveSection } from "@/src/components/FieldworkArchiveSection";
import { ExperienceSection } from "@/src/components/ExperienceSection";
import { MethodologySection } from "@/src/components/MethodologySection";
import { CapabilitiesSection } from "@/src/components/CapabilitiesSection";
import { InsightsSection } from "@/src/components/InsightsSection";
import { CredentialsSection } from "@/src/components/CredentialsSection";
import { ContactSection } from "@/src/components/ContactSection";
import { portfolioConfig } from "@/src/data/portfolio.config";
import type { SurfacePolarity } from "@/src/types/portfolio";

export default function App() {
  const [indexOpen, setIndexOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeSurface, setActiveSurface] = useState<SurfacePolarity>("obsidian");
  const indexButtonRef = useRef<HTMLButtonElement>(null);

  // Header scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the active section directly under the fixed header (accurate for tall pinned sections)
  useEffect(() => {
    let rafId = 0;

    const updateActiveFromScroll = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section[id][data-surface]"),
      );
      if (sections.length === 0) return;

      const probeY = 96;
      let current = sections[0];
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = section;
          break;
        }
        if (rect.top <= probeY) {
          current = section;
        }
      }

      setActiveSection(current.id === "darkroom" ? "home" : current.id);
      const surface = current.dataset.surface as SurfacePolarity | undefined;
      if (surface === "limestone" || surface === "obsidian" || surface === "cherry") {
        setActiveSurface(surface);
      }
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveFromScroll();
      });
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  }, []);

  return (
    <div className="min-h-[100svh] bg-[var(--canvas)] text-[var(--ink)]">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader
        wordmark={portfolioConfig.identity.wordmark}
        links={portfolioConfig.headerPrimaryLinks}
        activeSection={activeSection}
        activeSurface={activeSurface}
        scrolled={scrolled}
        indexOpen={indexOpen}
        indexButtonRef={indexButtonRef}
        onNavigate={handleNavigate}
        onOpenIndex={() => setIndexOpen((prev) => !prev)}
      />

      <main id="main">
        <CinematicHero onNavigate={handleNavigate} />

        <DarkroomHelix
          frames={portfolioConfig.hero.helixFrames}
          greeting={portfolioConfig.hero.greeting}
          name={portfolioConfig.hero.name}
        />

        <AboutSection about={portfolioConfig.about} />

        <StudioSection studio={portfolioConfig.studio} />

        <VenturesSection ventures={portfolioConfig.ventures} />

        <SelectedProjectsSection projects={portfolioConfig.projects} />

        <FieldworkArchiveSection fieldwork={portfolioConfig.fieldwork} />

        <ExperienceSection experience={portfolioConfig.experience} />

        <MethodologySection methodology={portfolioConfig.methodology} />

        <CapabilitiesSection capabilities={portfolioConfig.capabilities} />

        <InsightsSection insights={portfolioConfig.insights} />

        <CredentialsSection credentials={portfolioConfig.credentials} />

        <ContactSection
          contact={portfolioConfig.contact}
          identity={portfolioConfig.identity}
        />
      </main>

      <IndexOverlay
        open={indexOpen}
        items={portfolioConfig.navigation}
        activeSection={activeSection}
        identity={portfolioConfig.identity}
        contact={portfolioConfig.contact}
        returnFocusRef={indexButtonRef}
        onClose={() => setIndexOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
