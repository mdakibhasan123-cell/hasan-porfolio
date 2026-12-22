import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { StudioConfig } from "@/src/types/portfolio";

interface StudioSectionProps {
  studio: StudioConfig;
}

/**
 * Bugichugi Studio Spotlight — Full-bleed Black Cherry (#70263D) Chapter.
 * HARD CONTRAST RULE: Strictly Limestone (#E8E1D6) ink across all surfaces (~7.95:1 AAA).
 */
export function StudioSection({ studio }: StudioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".studio-reveal", {
      y: 24,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.07,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 78%",
        once: true,
      },
    });
  });

  return (
    <section
      id="studio"
      ref={sectionRef}
      data-surface="cherry"
      aria-labelledby="studio-heading"
      className="bg-[#70263D] text-[#E8E1D6] py-[var(--space-section)]"
    >
      <div className="editorial-container-wide">
        {/* Top Asymmetric Split: Logo + Masthead / Agency Positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10 lg:gap-12 pb-14 lg:pb-16 border-b border-[var(--rule-strong)]">
          <div className="studio-reveal lg:col-span-6 flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-8">
            <div className="w-[108px] h-[108px] sm:w-[128px] sm:h-[128px] shrink-0 bg-[#FAF9F6] border border-[#E8E1D6]/35 p-2">
              <SafeMedia
                src={studio.logo.src}
                alt={studio.logo.alt}
                fallbackLabel={studio.name}
                loading="lazy"
                containerClassName="w-full h-full"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-4">
              <SectionEyebrow number={studio.sectionNumber}>
                {studio.eyebrow}
              </SectionEyebrow>
              <h2
                id="studio-heading"
                className="font-display-editorial text-[var(--type-brand)] leading-[0.96] text-[#E8E1D6]"
              >
                {studio.name}{" "}
                <em className="italic font-normal text-[#E8E1D6]">
                  {studio.nameEmphasis}
                </em>
              </h2>
            </div>
          </div>

          <div className="studio-reveal lg:col-span-6 space-y-6">
            <p className="font-display-editorial text-[clamp(1.4rem,2.3vw,1.95rem)] leading-[1.2] text-[#E8E1D6]">
              {studio.headline}
            </p>
            <p className="text-[var(--type-body)] leading-[1.68] text-[#E8E1D6]/86 max-w-[56ch]">
              {studio.description}
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <a
                href={studio.website.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-3 bg-[#E8E1D6] px-6 py-3 text-[0.875rem] font-semibold text-[#70263D] whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
              >
                <span>{studio.website.label}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <div className="flex items-center gap-6">
                {studio.socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#E8E1D6]/45 text-[0.875rem] font-medium text-[#E8E1D6] whitespace-nowrap transition-colors duration-150 hover:border-[#E8E1D6]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Architectural Services Ledger */}
        <div className="pt-2">
          {studio.services.map((service) => (
            <article
              key={service.number}
              className="studio-reveal grid grid-cols-1 md:grid-cols-12 items-baseline gap-3 md:gap-8 py-7 border-b border-[var(--rule)] transition-colors duration-150 hover:bg-[#E8E1D6]/8"
            >
              <span className="md:col-span-1 font-index text-[0.75rem] text-[#E8E1D6]/75">
                {service.number}
              </span>
              <h3 className="md:col-span-5 font-display-editorial text-[var(--type-card)] leading-[1.15] text-[#E8E1D6]">
                {service.title}
              </h3>
              <p className="md:col-span-5 text-[var(--type-body)] leading-[1.6] text-[#E8E1D6]/84">
                {service.description}
              </p>
              <span
                aria-hidden="true"
                className="hidden md:flex md:col-span-1 justify-end text-[#E8E1D6]/65"
              >
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
