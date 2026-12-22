import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { CaseStudyMonograph } from "@/src/components/CaseStudyMonograph";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { ProjectsConfig } from "@/src/types/portfolio";

interface SelectedProjectsSectionProps {
  projects: ProjectsConfig;
}

/**
 * Asymmetric Editorial Selected Projects Exhibition.
 * - 3 photographed projects receive cinematic editorial plates.
 * - 3 unphotographed projects receive intentional typographic broadsheet plates.
 * - Clicking any project opens the fullscreen Spatial Darkroom CaseStudyMonograph.
 */
export function SelectedProjectsSection({ projects }: SelectedProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".project-reveal", {
      y: 26,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.08,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    });
  });

  const openProject = (index: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setActiveProject(index);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      data-surface="limestone"
      aria-labelledby="work-heading"
      className="bg-[var(--canvas)] text-[var(--ink)] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        {/* Heading Split */}
        <div className="project-reveal grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-12 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-7 space-y-5">
            <SectionEyebrow number={projects.sectionNumber}>
              {projects.eyebrow}
            </SectionEyebrow>
            <h2
              id="work-heading"
              className="font-display-editorial text-[var(--type-display)] leading-[0.98] text-[var(--ink)]"
            >
              {projects.headingLine1}
              <br />
              <em className="italic font-normal text-[#70263D]">
                {projects.headingEmphasis}
              </em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[var(--type-body)] leading-[1.65] text-[var(--ink-muted)] max-w-[50ch]">
            {projects.intro}
          </p>
        </div>

        {/* Asymmetric 12-Col Editorial Plates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--rule)]">
          {projects.items.map((project, index) => {
            // Alternate asymmetric column spans for authentic broadsheet pacing
            const spanClass =
              index === 0
                ? "md:col-span-7 md:border-r border-[var(--rule)]"
                : index === 1
                  ? "md:col-span-5"
                  : index === 2
                    ? "md:col-span-5 md:border-r border-[var(--rule)]"
                    : index === 3
                      ? "md:col-span-7"
                      : index === 4
                        ? "md:col-span-7 md:border-r border-[var(--rule)]"
                        : "md:col-span-5";

            const padClass =
              index % 2 === 0
                ? "py-9 md:py-11 md:pr-9"
                : "py-9 md:py-11 md:pl-9";

            const isLogo = project.image === "/assets/bugichugi-logo.png";

            return (
              <article
                key={project.title}
                className={`project-reveal ${spanClass} ${padClass} border-b border-[var(--rule)] flex flex-col justify-between gap-6`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-baseline justify-between gap-4 font-index text-[0.75rem] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                    <span>
                      {String(index + 1).padStart(2, "0")} / {project.category}
                    </span>
                    <span className="shrink-0">
                      {project.image ? "Plate" : "Type"}
                    </span>
                  </div>

                  {/* Clickable Plate Trigger (Image or Intentional Typographic Composition) */}
                  <button
                    type="button"
                    onClick={(e) => openProject(index, e.currentTarget)}
                    aria-label={`Open ${project.title} case study monograph`}
                    className="group w-full text-left cursor-pointer"
                  >
                    {project.image ? (
                      <div
                        className={`w-full overflow-hidden border border-[var(--rule-strong)] ${
                          isLogo
                            ? "aspect-[16/10] bg-[#FAF9F6] p-8 flex items-center justify-center"
                            : "aspect-[16/10] bg-[#141416]"
                        }`}
                      >
                        <SafeMedia
                          src={project.image}
                          alt={`${project.title} — selected project visual`}
                          fallbackLabel={project.title}
                          loading="lazy"
                          containerClassName="w-full h-full"
                          className={
                            isLogo
                              ? "w-full h-full object-contain transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                              : "w-full h-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                          }
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] w-full border border-[var(--rule-strong)] bg-[#141416] text-[#E8E1D6] p-7 md:p-9 flex flex-col justify-between transition-colors duration-200 group-hover:bg-[#70263D]">
                        <span className="font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                          Project Monograph · {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display-editorial text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.04] text-[#E8E1D6]">
                          {project.title}
                        </span>
                        <span className="font-index text-[0.75rem] uppercase tracking-[0.08em] text-[#E8E1D6]/78">
                          No photograph supplied · Editorial plate
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="space-y-3">
                    <h3 className="font-display-editorial text-[var(--type-h3)] leading-[1.1] text-[var(--ink)]">
                      {project.title}
                    </h3>
                    <p className="text-[var(--type-body)] leading-[1.65] text-[var(--ink-muted)] max-w-[56ch]">
                      {project.intro}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--rule)] flex items-center justify-between gap-4">
                  <span className="font-index text-[0.75rem] text-[var(--ink-muted)] truncate">
                    {project.experience}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => openProject(index, e.currentTarget)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-[0.875rem] font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 border-b border-[var(--rule-strong)] transition-colors duration-150 hover:text-[#70263D] hover:border-[#70263D] cursor-pointer"
                  >
                    <span>View monograph</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyMonograph
        projects={projects.items}
        activeIndex={activeProject}
        returnFocusRef={triggerRef}
        onClose={() => setActiveProject(null)}
        onSelectIndex={(idx) => setActiveProject(idx)}
      />
    </section>
  );
}
