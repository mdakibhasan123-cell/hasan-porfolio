import { useRef } from "react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { AboutConfig } from "@/src/types/portfolio";

interface AboutSectionProps {
  about: AboutConfig;
}

/** Asymmetric editorial About chapter preserving exact original biography and portrait. */
export function AboutSection({ about }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".about-reveal", {
      y: 26,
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
      id="about"
      ref={sectionRef}
      data-surface="limestone"
      aria-labelledby="about-heading"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-16">
          {/* Portrait Column (45%) */}
          <figure className="about-reveal lg:col-span-5 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <div className="aspect-[3/4] w-full max-w-[480px] lg:max-w-none overflow-hidden border border-[var(--rule-strong)] bg-[#141416]">
              <SafeMedia
                src={about.portrait.src}
                alt={about.portrait.alt}
                fallbackLabel={about.signatureName}
                loading="lazy"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </figure>

          {/* Editorial Biography Column (55%) */}
          <div className="lg:col-span-7 flex flex-col gap-8 lg:pt-2">
            <div className="about-reveal space-y-6">
              <SectionEyebrow number={about.sectionNumber}>
                {about.eyebrow}
              </SectionEyebrow>
              <h2
                id="about-heading"
                className="font-display-editorial text-[18.37px] leading-[0.98] text-[var(--ink)]"
              >
                {about.headingLine1}
                <br />
                <em className="italic font-normal text-[#70263D]">
                  {about.headingEmphasis}
                </em>
              </h2>
            </div>

            <div className="about-reveal border-t border-[var(--rule)] pt-8 space-y-6">
              <p className="font-display-editorial text-[var(--type-h2)] leading-[25.8px] text-[var(--ink)] max-w-[34ch]">
                {about.leadParagraph}
              </p>

              <div className="space-y-5 prose-measure">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === about.paragraphs.length - 1
                        ? "font-display-editorial italic text-[var(--type-lead)] leading-[1.45] text-[#70263D]"
                        : index === 0
                          ? "font-display text-[var(--type-body)] leading-[1.72] text-[var(--ink-muted)]"
                          : "text-[var(--type-body)] leading-[1.72] text-[var(--ink-muted)]"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Founder Signature */}
            <div className="about-reveal border-t border-[var(--rule-strong)] pt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <span className="font-display-editorial italic text-[clamp(1.65rem,2.4vw,2.15rem)] text-[var(--ink)]">
                {about.signatureName}
              </span>
              <span className="font-index text-[var(--type-meta)] uppercase tracking-[0.12em] text-[#70263D]">
                {about.signatureRole}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
