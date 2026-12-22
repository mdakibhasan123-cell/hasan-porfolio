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
 * Bugichugi Studio & Bugichugi POS Spotlight — Full-bleed Black Cherry (#70263D) Chapter.
 * HARD CONTRAST RULE: Strictly Limestone (#E8E1D6) ink across all surfaces (~7.95:1 AAA).
 * Gives equal visual importance to both Bugichugi Studio (agency) and Bugichugi POS (product).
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
        {/* Chapter Header */}
        <div className="studio-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[var(--rule-strong)]">
          <SectionEyebrow number={studio.sectionNumber}>
            {studio.eyebrow}
          </SectionEyebrow>
          <p className="text-[var(--type-caption)] text-[#E8E1D6]/85 max-w-[46ch] md:text-right">
            {studio.pos.relationshipNote}
          </p>
        </div>

        {/* Equal-Importance Editorial Pair: Bugichugi Studio & Bugichugi POS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-[var(--rule-strong)]">
          {/* Bugichugi Studio (Creative Agency) */}
          <article className="studio-reveal flex flex-col justify-between gap-10 py-12 lg:py-16 lg:pr-12 border-b lg:border-b-0 lg:border-r border-[var(--rule)]">
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] shrink-0 bg-[#FAF9F6] border border-[#E8E1D6]/35 p-2">
                  <SafeMedia
                    src={studio.logo.src}
                    alt={studio.logo.alt}
                    fallbackLabel={studio.name}
                    loading="lazy"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-2.5">
                  <p className="font-index text-[var(--type-meta)] uppercase tracking-[0.14em] text-[#E8E1D6]/80">
                    {studio.divisionNote}
                  </p>
                  <h2
                    id="studio-heading"
                    className="font-display-editorial text-[var(--type-brand)] leading-[0.98] text-[#E8E1D6]"
                  >
                    {studio.name}{" "}
                    <em className="italic font-normal text-[#E8E1D6]">
                      {studio.nameEmphasis}
                    </em>
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                <p className="font-display-editorial text-[clamp(1.3rem,1.9vw,1.65rem)] leading-[1.28] text-[#E8E1D6]">
                  {studio.headline}
                </p>
                <p className="text-[var(--type-body)] leading-[1.7] text-[#E8E1D6]/88 max-w-[54ch]">
                  {studio.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2">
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
          </article>

          {/* Bugichugi POS (Product within Bugichugi Studio) — Equal Visual Hierarchy */}
          <article className="studio-reveal flex flex-col justify-between gap-10 py-12 lg:py-16 lg:pl-12">
            <div className="space-y-8">
              <div className="space-y-2.5">
                <p className="font-index text-[var(--type-meta)] uppercase tracking-[0.14em] text-[#E8E1D6]/80">
                  {studio.pos.eyebrow}
                </p>
                <h2 className="font-display-editorial text-[var(--type-brand)] leading-[0.98] text-[#E8E1D6]">
                  {studio.pos.name}{" "}
                  <em className="italic font-normal text-[#E8E1D6]">
                    {studio.pos.nameEmphasis}
                  </em>
                </h2>
              </div>

              <div className="aspect-[16/9] w-full overflow-hidden border border-[#E8E1D6]/35 bg-[#141416]">
                <SafeMedia
                  src={studio.pos.image.src}
                  alt={studio.pos.image.alt}
                  fallbackLabel={`${studio.pos.name} ${studio.pos.nameEmphasis}`}
                  loading="lazy"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-3">
                <p className="font-display-editorial text-[clamp(1.3rem,1.9vw,1.65rem)] leading-[1.28] text-[#E8E1D6]">
                  {studio.pos.headline}
                </p>
                <p className="text-[var(--type-body)] leading-[1.7] text-[#E8E1D6]/88 max-w-[54ch]">
                  {studio.pos.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2">
              <a
                href={studio.pos.website.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-3 bg-[#E8E1D6] px-6 py-3 text-[0.875rem] font-semibold text-[#70263D] whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
              >
                <span>{studio.pos.website.label}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Hairline Architectural Services Ledger */}
        <div className="pt-4">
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
