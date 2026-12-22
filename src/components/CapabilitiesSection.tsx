import { useRef } from "react";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { CapabilitiesConfig } from "@/src/types/portfolio";

interface CapabilitiesSectionProps {
  capabilities: CapabilitiesConfig;
}

/**
 * Editorial Capabilities Index presenting ONLY the five verified Capability Clusters.
 * Zero tools lists, zero proficiency ratings, zero scores.
 */
export function CapabilitiesSection({ capabilities }: CapabilitiesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".cap-reveal", {
      y: 22,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.07,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    });
  });

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      data-surface="limestone"
      aria-labelledby="capabilities-heading"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        <div className="cap-reveal grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-12 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-7 space-y-5">
            <SectionEyebrow number={capabilities.sectionNumber}>
              {capabilities.eyebrow}
            </SectionEyebrow>
            <h2
              id="capabilities-heading"
              className="font-display-editorial text-[var(--type-display)] leading-[0.98] text-[var(--ink)]"
            >
              {capabilities.headingLine1}
              <br />
              <em className="italic font-normal text-[#70263D]">
                {capabilities.headingEmphasis}
              </em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[var(--type-body)] leading-[1.65] text-[var(--ink-muted)] max-w-[46ch]">
            {capabilities.intro}
          </p>
        </div>

        {/* Five Verified Capability Clusters — Sculptural Hairline Ledger */}
        <ol className="divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
          {capabilities.clusters.map((cluster) => (
            <li
              key={cluster.number}
              className="cap-reveal group grid grid-cols-12 items-baseline gap-4 py-7 md:py-9 transition-colors duration-150 hover:bg-[#70263D] hover:px-4"
            >
              <span className="col-span-2 md:col-span-1 font-index text-[0.8125rem] text-[#70263D] group-hover:text-[#E8E1D6]">
                {cluster.number}
              </span>
              <span className="col-span-10 md:col-span-9 font-display-editorial text-[clamp(1.6rem,3.4vw,2.75rem)] leading-[1.08] text-[var(--ink)] group-hover:text-[#E8E1D6]">
                {cluster.label}
              </span>
              <span className="hidden md:block md:col-span-2 text-right font-index text-[0.75rem] uppercase tracking-[0.1em] text-[var(--ink-muted)] group-hover:text-[#E8E1D6]/85">
                Discipline
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
