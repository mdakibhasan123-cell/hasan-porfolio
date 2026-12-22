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
              className="font-display-editorial text-[18.37px] leading-[0.98] text-[var(--ink)]"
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
              className="cap-reveal group grid grid-cols-12 items-start md:items-baseline gap-4 py-8 md:py-10 transition-colors duration-150 hover:bg-[#70263D] hover:px-4"
            >
              <span className="col-span-2 md:col-span-1 font-index text-[0.8125rem] text-[#70263D] group-hover:text-[#E8E1D6]">
                {cluster.number}
              </span>
              <span className="col-span-10 md:col-span-6 font-display-editorial text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.08] text-[var(--ink)] group-hover:text-[#E8E1D6]">
                {cluster.label}
              </span>
              <ul className="col-span-10 col-start-3 md:col-span-5 md:col-start-8 flex flex-wrap gap-x-5 gap-y-2 pt-1 md:pt-0 text-[var(--type-caption)] leading-[1.5] text-[var(--ink-muted)] group-hover:text-[#E8E1D6]/88">
                {cluster.items.map((item) => (
                  <li key={item} className="inline-flex items-baseline gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 bg-[#70263D] group-hover:bg-[#E8E1D6]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
