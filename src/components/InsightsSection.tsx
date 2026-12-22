import { useRef } from "react";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { InsightsConfig } from "@/src/types/portfolio";

interface InsightsSectionProps {
  insights: InsightsConfig;
}

/** Quiet Monolithic Monograph band preserving the exact In Development status. */
export function InsightsSection({ insights }: InsightsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".insight-reveal", {
      y: 20,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.08,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 82%",
        once: true,
      },
    });
  });

  return (
    <section
      id="insights"
      ref={sectionRef}
      data-surface="limestone"
      aria-labelledby="insights-heading"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          <div className="insight-reveal lg:col-span-5 space-y-5">
            <SectionEyebrow number={insights.sectionNumber}>
              {insights.eyebrow}
            </SectionEyebrow>
            <h2
              id="insights-heading"
              className="font-display-editorial text-[var(--type-display)] leading-[0.98] text-[var(--ink)]"
            >
              {insights.headingLine1}
              <br />
              <em className="italic font-normal text-[#70263D]">
                {insights.headingEmphasis}
              </em>
            </h2>
          </div>

          <div className="insight-reveal lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[var(--rule)] pt-8 lg:pt-0 lg:pl-12 space-y-6 prose-measure">
            <p className="font-display-editorial text-[clamp(1.3rem,2vw,1.65rem)] leading-[1.38] text-[var(--ink)]">
              {insights.lead}
            </p>
            <p className="text-[var(--type-body)] leading-[1.7] text-[var(--ink-muted)]">
              {insights.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
