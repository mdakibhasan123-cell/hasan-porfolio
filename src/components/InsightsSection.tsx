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
      aria-label="Thought Leadership"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          <div className="insight-reveal lg:col-span-5 space-y-6">
            <SectionEyebrow number={insights.sectionNumber}>
              {insights.eyebrow}
            </SectionEyebrow>
          </div>

          <div className="insight-reveal lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[var(--rule)] pt-8 lg:pt-0 lg:pl-12 space-y-6 prose-measure">
            <p className="font-display-editorial italic text-[18.37px] leading-[1.24] text-[var(--ink)]">
              {insights.lead}
            </p>
            <div className="space-y-5">
              {insights.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[var(--type-body)] leading-[1.72] text-[var(--ink-muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
