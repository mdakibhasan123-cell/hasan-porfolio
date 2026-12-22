import { useRef } from "react";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { ExperienceConfig } from "@/src/types/portfolio";

interface ExperienceSectionProps {
  experience: ExperienceConfig;
}

/** Editorial chronology presenting all 3 original roles, exact dates and responsibilities. */
export function ExperienceSection({ experience }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".exp-reveal", {
      y: 22,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.08,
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
      id="experience"
      ref={sectionRef}
      data-surface="limestone"
      aria-labelledby="experience-heading"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-16">
          {/* Sticky Editorial Heading Column */}
          <div className="exp-reveal lg:col-span-4 lg:sticky lg:top-[calc(var(--header-height)+2.5rem)] space-y-6">
            <SectionEyebrow number={experience.sectionNumber}>
              {experience.eyebrow}
            </SectionEyebrow>
            <h2
              id="experience-heading"
              className="font-display-editorial text-[var(--type-display-compact)] leading-[0.98] text-[var(--ink)]"
            >
              {experience.headingLine1}
              <br />
              <em className="italic font-normal text-[#70263D]">
                {experience.headingEmphasis}
              </em>
            </h2>
            <p className="text-[var(--type-body)] leading-[1.68] text-[var(--ink-muted)] max-w-[38ch]">
              {experience.intro}
            </p>
          </div>

          {/* Right Architectural Chronology Ledger */}
          <div className="lg:col-span-8 border-t border-[var(--rule-strong)]">
            {experience.items.map((entry) => (
              <article
                key={`${entry.organization}-${entry.dateRange}`}
                className="exp-reveal grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 py-9 md:py-11 border-b border-[var(--rule)]"
              >
                <div className="md:col-span-4 flex flex-col gap-2">
                  <span className="font-index text-[0.75rem] uppercase tracking-[0.1em] text-[#70263D] font-medium">
                    {entry.dateRange}
                  </span>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-display-editorial text-[var(--type-h3)] leading-[1.1] text-[var(--ink)]">
                      {entry.role}
                    </h3>
                    <p className="text-[0.9375rem] font-semibold text-[var(--ink-muted)]">
                      {entry.organization}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-2 prose-measure">
                    {entry.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-[var(--type-body)] leading-[1.65] text-[var(--ink-muted)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.72em] h-[1px] w-3 bg-[#70263D] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
