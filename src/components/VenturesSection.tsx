import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { VenturesConfig } from "@/src/types/portfolio";

interface VenturesSectionProps {
  ventures: VenturesConfig;
}

/**
 * Editorial Venture Ecosystem Spread.
 * Shows verified structural relationship:
 *   Bugichugi Studio (Creative Agency)
 *   Bugichugi POS (a product within Bugichugi Studio).
 */
export function VenturesSection({ ventures }: VenturesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".venture-reveal", {
      y: 26,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.1,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 78%",
        once: true,
      },
    });
  });

  const [studioVenture, posProduct] = ventures.items;

  return (
    <section
      id="ventures"
      ref={sectionRef}
      data-surface="limestone"
      aria-labelledby="ventures-heading"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        {/* Heading Row */}
        <div className="venture-reveal grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-12 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-7 space-y-5">
            <SectionEyebrow number={ventures.sectionNumber}>
              {ventures.eyebrow}
            </SectionEyebrow>
            <h2
              id="ventures-heading"
              className="font-display-editorial text-[var(--type-display)] leading-[0.98] text-[var(--ink)]"
            >
              {ventures.headingLine1}
              <br />
              <em className="italic font-normal text-[#70263D]">
                {ventures.headingEmphasis}
              </em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[var(--type-lead)] leading-[1.55] text-[var(--ink-muted)] max-w-[44ch]">
            {ventures.intro}
          </p>
        </div>

        {/* Connected Ecosystem Layout (Zero generic SaaS cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-[var(--rule)]">
          {/* 01 — Bugichugi Studio (Creative Agency) */}
          {studioVenture && (
            <article className="venture-reveal lg:col-span-5 flex flex-col justify-between gap-8 py-10 lg:py-12 lg:pr-10 lg:border-r border-b lg:border-b-0 border-[var(--rule)]">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4 font-index text-[0.75rem] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  <span>{studioVenture.divisionLabel}</span>
                  <span className="text-[#70263D]">{studioVenture.statusLabel}</span>
                </div>

                <div className="aspect-[16/10] w-full border border-[var(--rule)] bg-[#FAF9F6] flex items-center justify-center p-6">
                  <SafeMedia
                    src={studioVenture.image.src}
                    alt={studioVenture.image.alt}
                    fallbackLabel={`${studioVenture.title} ${studioVenture.titleEmphasis}`}
                    loading="lazy"
                    containerClassName="w-full h-full max-w-[240px]"
                    className="w-full h-full object-contain"
                  />
                </div>

                <h3 className="font-display-editorial text-[var(--type-brand)] leading-[0.98] text-[var(--ink)]">
                  {studioVenture.title}{" "}
                  <em className="italic font-normal text-[#70263D]">
                    {studioVenture.titleEmphasis}
                  </em>
                </h3>

                <p className="text-[var(--type-body)] leading-[1.68] text-[var(--ink-muted)] max-w-[44ch]">
                  {studioVenture.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--rule)] flex items-center justify-between gap-4">
                <a
                  href={studioVenture.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-[var(--ink)] border-b border-[var(--rule-strong)] transition-colors duration-150 hover:text-[#70263D] hover:border-[#70263D]"
                >
                  <span>{studioVenture.link.label}</span>
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <span className="font-index text-[0.75rem] text-[var(--ink-muted)]">
                  Creative Agency
                </span>
              </div>
            </article>
          )}

          {/* 02 — Bugichugi POS (Product within Bugichugi Studio) */}
          {posProduct && (
            <article className="venture-reveal lg:col-span-7 flex flex-col justify-between gap-8 py-10 lg:py-12 lg:pl-12">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 font-index text-[0.75rem] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  <span>{posProduct.divisionLabel}</span>
                  <span className="text-[#70263D]">{posProduct.statusLabel}</span>
                </div>

                {/* Ecosystem Relation Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-6">
                  <div className="md:col-span-5 space-y-4">
                    <h3 className="font-display-editorial text-[var(--type-brand)] leading-[0.98] text-[var(--ink)]">
                      {posProduct.title}{" "}
                      <em className="italic font-normal text-[#70263D]">
                        {posProduct.titleEmphasis}
                      </em>
                    </h3>
                    <p className="text-[var(--type-body)] leading-[1.68] text-[var(--ink-muted)]">
                      {posProduct.description}
                    </p>
                  </div>

                  {/* Original Bugichugi POS Product Plate */}
                  <div className="md:col-span-7 border-t md:border-t-0 md:border-l border-[var(--rule)] pt-5 md:pt-0 md:pl-6 space-y-3">
                    <div className="flex items-center justify-between font-index text-[var(--type-meta)] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      <span>Product within Bugichugi Studio</span>
                      <span>Bugichugi POS</span>
                    </div>
                    <div className="aspect-[16/9] w-full overflow-hidden border border-[var(--rule-strong)] bg-[#141416]">
                      <SafeMedia
                        src={posProduct.image.src}
                        alt={posProduct.image.alt}
                        fallbackLabel="Bugichugi POS"
                        loading="lazy"
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--rule)] flex items-center justify-between gap-4">
                <a
                  href={posProduct.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-[var(--ink)] border-b border-[var(--rule-strong)] transition-colors duration-150 hover:text-[#70263D] hover:border-[#70263D]"
                >
                  <span>{posProduct.link.label}</span>
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <span className="font-index text-[0.75rem] text-[var(--ink-muted)]">
                  Product · Bugichugi Studio
                </span>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
