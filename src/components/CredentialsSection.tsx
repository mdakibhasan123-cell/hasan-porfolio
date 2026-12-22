import { useRef } from "react";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { CredentialsConfig } from "@/src/types/portfolio";

interface CredentialsSectionProps {
  credentials: CredentialsConfig;
}

/** Editorial ledger preserving exact degree, three certifications, and two languages. */
export function CredentialsSection({ credentials }: CredentialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".cred-reveal", {
      y: 20,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.06,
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
      id="credentials"
      ref={sectionRef}
      data-surface="limestone"
      aria-labelledby="credentials-heading"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-16">
          <div className="cred-reveal lg:col-span-5 space-y-5">
            <SectionEyebrow number={credentials.sectionNumber}>
              {credentials.eyebrow}
            </SectionEyebrow>
            <h2
              id="credentials-heading"
              className="font-display-editorial text-[var(--type-display-compact)] leading-[0.98] text-[var(--ink)]"
            >
              {credentials.headingLine1}
              <br />
              <em className="italic font-normal text-[#70263D]">
                {credentials.headingEmphasis}
              </em>
            </h2>
            <p className="text-[var(--type-body)] leading-[1.68] text-[var(--ink-muted)] max-w-[40ch]">
              {credentials.intro}
            </p>
          </div>

          <dl className="lg:col-span-7 border-t border-[var(--rule-strong)]">
            {credentials.credentials.map((item, idx) => (
              <div
                key={item.title}
                className="cred-reveal grid grid-cols-1 sm:grid-cols-12 items-baseline gap-2 sm:gap-6 py-6 border-b border-[var(--rule)]"
              >
                <span className="sm:col-span-1 font-index text-[0.75rem] text-[#70263D]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <dt className="sm:col-span-7 font-display-editorial text-[clamp(1.2rem,1.7vw,1.45rem)] leading-[1.28] text-[var(--ink)]">
                  {item.title}
                </dt>
                <dd className="sm:col-span-4 text-[0.9rem] leading-[1.55] text-[var(--ink-muted)] sm:text-right">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
