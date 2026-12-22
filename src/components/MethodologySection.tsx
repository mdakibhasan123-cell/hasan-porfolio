import { useRef } from "react";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { MethodologyConfig } from "@/src/types/portfolio";

interface MethodologySectionProps {
  methodology: MethodologyConfig;
}

/**
 * Full-bleed Black Cherry (#70263D) Methodology Interlude.
 * HARD CONTRAST RULE: Strictly Limestone (#E8E1D6) ink (~7.95:1 AAA).
 */
export function MethodologySection({ methodology }: MethodologySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".method-reveal", {
      y: 24,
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
      id="methodology"
      ref={sectionRef}
      data-surface="cherry"
      aria-labelledby="methodology-heading"
      className="bg-[#70263D] text-[#E8E1D6] py-[var(--space-section)]"
    >
      <div className="editorial-container-wide">
        <div className="method-reveal space-y-5 pb-12 border-b border-[var(--rule-strong)]">
          <SectionEyebrow number={methodology.sectionNumber}>
            {methodology.eyebrow}
          </SectionEyebrow>
          <h2
            id="methodology-heading"
            className="font-display-editorial text-[var(--type-display)] leading-[0.98] text-[#E8E1D6] max-w-[18ch]"
          >
            {methodology.headingLine1}
            <br />
            <em className="italic font-normal text-[#E8E1D6]">
              {methodology.headingEmphasis}
            </em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[var(--rule)]">
          {methodology.steps.map((step, index) => (
            <article
              key={step.number}
              className={`method-reveal flex flex-col justify-between gap-10 py-9 lg:py-12 ${
                index < methodology.steps.length - 1
                  ? "border-b lg:border-b-0 lg:border-r border-[var(--rule)]"
                  : ""
              } ${
                index % 2 === 0 ? "sm:pr-8 sm:border-r lg:border-r" : "sm:pl-8"
              } ${index > 0 ? "lg:pl-8" : ""} ${
                index < 3 ? "lg:pr-8" : ""
              } ${index < 2 ? "sm:border-b lg:border-b-0" : ""}`}
            >
              <span className="font-display-editorial italic text-[clamp(3rem,5vw,4.5rem)] leading-none text-[#E8E1D6]/85">
                {step.number}
              </span>
              <div className="space-y-3">
                <h3 className="font-display-editorial text-[var(--type-h3)] leading-[1.1] text-[#E8E1D6]">
                  {step.title}
                </h3>
                <p className="text-[var(--type-body)] leading-[1.62] text-[#E8E1D6]/86">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
