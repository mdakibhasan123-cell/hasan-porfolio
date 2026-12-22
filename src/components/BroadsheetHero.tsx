import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { HeroConfig, IdentityConfig } from "@/src/types/portfolio";

interface BroadsheetHeroProps {
  identity: IdentityConfig;
  hero: HeroConfig;
  onNavigate: (id: string, label: string) => void;
}

/**
 * Monumental Tactile Broadsheet Hero.
 * Asymmetric editorial masthead on warm Limestone (#E8E1D6) with Obsidian ink,
 * architectural 1px rules, restrained Black Cherry (#70263D) focal accents,
 * and immediate zero-latency visibility for the portrait and identity statement.
 */
export function BroadsheetHero({
  identity,
  hero,
  onNavigate,
}: BroadsheetHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(heroRef, () => {
    // Immediate entrance choreography (never hides content from initial paint)
    gsap.from(".hero-mast-line", {
      yPercent: 18,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.08,
      clearProps: "transform,opacity",
    });

    gsap.from(".hero-meta-reveal", {
      y: 12,
      opacity: 0.01,
      duration: MOTION.durationBase,
      ease: MOTION.easeSettle,
      stagger: 0.06,
      delay: 0.14,
      clearProps: "transform,opacity",
    });

    gsap.from(".hero-plate-frame", {
      opacity: 0.01,
      y: 14,
      duration: MOTION.durationCurtain,
      ease: MOTION.easeEditorial,
      clearProps: "opacity,transform",
    });
  });

  const [firstName, ...restName] = identity.wordmark.split(" ");
  const lastName = restName.join(" ");

  return (
    <section
      id="home"
      ref={heroRef}
      data-surface="limestone"
      aria-label={`${identity.fullName} — ${identity.role}`}
      className="relative min-h-[100svh] bg-[var(--canvas)] text-[var(--ink)] pt-[var(--header-height)] flex flex-col justify-between"
    >
      {/* Main Broadsheet Masthead + Asymmetric Editorial Grid */}
      <div className="editorial-container-wide flex-1 flex flex-col justify-between py-5 md:py-7 lg:py-5">
        {/* Monumental Asymmetric Two-Line Masthead */}
        <div className="relative mb-5 md:mb-6 lg:mb-5">
          <h1 className="font-display-editorial font-medium uppercase leading-[var(--leading-masthead)] tracking-[-0.035em] text-[var(--ink)] select-none">
            <span className="hero-mast-line block text-[var(--type-masthead)]">
              {firstName}
            </span>
            <span className="hero-mast-line block pl-[10%] sm:pl-[18%] lg:pl-[22%] text-[var(--type-masthead)] italic font-normal text-[#70263D]">
              {lastName}
            </span>
          </h1>
        </div>

        {/* Lower Split: Compact mobile poster ordering, asymmetric desktop editorial balance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-7 lg:gap-0 border-t border-[var(--rule-strong)]">
          {/* Portrait Plate — full uncropped original photograph framed on Limestone */}
          <figure className="order-1 lg:order-2 lg:col-span-5 lg:border-l border-[var(--rule)] pt-5 lg:pt-6 lg:pl-8 xl:pl-12 flex flex-col justify-between gap-2.5">
            <div className="hero-plate-frame relative w-full max-w-[360px] mx-auto lg:max-w-none lg:mx-0 lg:w-full h-auto aspect-[1084/1451] lg:aspect-auto lg:h-[min(52svh,480px)] bg-[#E8E1D6] border border-[var(--rule-strong)] p-2 sm:p-2.5 lg:p-3 flex items-center justify-center">
              <SafeMedia
                src={hero.portrait.src}
                alt={hero.portrait.alt}
                fallbackLabel={identity.fullName}
                fetchPriority="high"
                loading="eager"
                containerClassName="w-full h-full flex items-center justify-center bg-[#E8E1D6]"
                className="hero-plate-img w-full h-full object-contain object-center"
              />
            </div>
          </figure>

          {/* Left Editorial Statement, Positioning & Actions */}
          <div className="order-2 lg:order-1 lg:col-span-7 pt-1 lg:pt-6 lg:pr-10 xl:pr-16 flex flex-col justify-between gap-6 lg:gap-8">
            <div className="hero-meta-reveal space-y-5 lg:space-y-6">
              <p className="font-display-editorial text-[clamp(1.65rem,3vw,2.65rem)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)] max-w-[20ch]">
                Building Brands.{" "}
                <em className="italic font-normal text-[#70263D]">
                  Creating Experiences.
                </em>{" "}
                Driving Growth.
              </p>

              <p className="text-[var(--type-lead)] leading-[1.58] text-[var(--ink-muted)] max-w-[48ch]">
                {hero.lead}
              </p>
            </div>

            {/* Editorial Action Bar — zero rounded pills, crisp architectural edges */}
            <div className="hero-meta-reveal flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 pt-6 border-t border-[var(--rule)]">
              <a
                href={hero.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("work", "Work");
                }}
                className="inline-flex min-h-[48px] items-center justify-center sm:justify-between gap-4 bg-[#141416] px-6 py-3.5 text-[0.875rem] font-semibold tracking-[0.02em] text-[#E8E1D6] whitespace-nowrap transition-colors duration-150 hover:bg-[#70263D] hover:text-[#E8E1D6]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact", "Contact");
                }}
                className="group inline-flex min-h-[44px] items-center gap-2 self-start sm:self-center text-[0.9375rem] font-medium text-[var(--ink)] border-b border-[var(--rule-strong)] pb-1 whitespace-nowrap transition-colors duration-150 hover:border-[#70263D] hover:text-[#70263D]"
              >
                <span>{hero.secondaryCta.label}</span>
                <ArrowDownRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
