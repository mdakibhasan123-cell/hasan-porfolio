import { useEffect, useRef, type RefObject } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { gsap, MOTION, usePrefersReducedMotion } from "@/src/lib/motion";
import type { ProjectItem } from "@/src/types/portfolio";

interface CaseStudyMonographProps {
  projects: readonly ProjectItem[];
  activeIndex: number | null;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

/**
 * Fullscreen Spatial Darkroom Case Study Monograph Viewer.
 * Obsidian ground, Limestone ink, Black Cherry accents.
 * Supports ArrowLeft / ArrowRight / Escape, focus trapping, and focus restoration.
 */
export function CaseStudyMonograph({
  projects,
  activeIndex,
  returnFocusRef,
  onClose,
  onSelectIndex,
}: CaseStudyMonographProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const reduced = usePrefersReducedMotion();

  const open = activeIndex !== null;
  const project = activeIndex !== null ? projects[activeIndex] : null;
  const total = projects.length;

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        returnFocusRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 25);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight" && activeIndex !== null) {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % total);
        return;
      }
      if (event.key === "ArrowLeft" && activeIndex !== null) {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + total) % total);
        return;
      }
      if (event.key === "Tab" && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, activeIndex, total, onClose, onSelectIndex, returnFocusRef]);

  useEffect(() => {
    if (!open || reduced || !modalRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".monograph-enter",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION.durationBase,
          ease: MOTION.easeEditorial,
          stagger: 0.04,
          clearProps: "transform",
        },
      );
    }, modalRef);
    return () => ctx.revert();
  }, [open, activeIndex, reduced]);

  if (!open || !project || activeIndex === null) return null;

  const isLogoVisual = project.image === "/assets/bugichugi-logo.png";
  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      data-surface="obsidian"
      className="fixed inset-0 z-[80] flex flex-col bg-[#141416] text-[#E8E1D6] overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="shrink-0 h-[var(--header-height)] border-b border-[var(--rule-strong)]">
        <div className="editorial-container-wide flex h-full items-center justify-between gap-6">
          <div className="flex items-center gap-3 font-index text-[0.75rem] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            <span className="text-[#E8E1D6]">
              {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline truncate">Case Study Monograph</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study monograph"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[var(--rule-strong)] px-4 py-2 font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6] whitespace-nowrap transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D] cursor-pointer"
          >
            <span>Close</span>
            <X size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Case Study Stage */}
      <div className="editorial-container-wide flex-1 flex flex-col justify-between gap-12 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          {/* Visual / Typographic Plate */}
          <div className="monograph-enter lg:col-span-6">
            {project.image ? (
              <div
                className={`aspect-[4/3] w-full overflow-hidden border border-[var(--rule-strong)] ${
                  isLogoVisual ? "bg-[#FAF9F6] p-10 flex items-center justify-center" : "bg-[#141416]"
                }`}
              >
                <SafeMedia
                  src={project.image}
                  alt={`${project.title} — selected project visual`}
                  fallbackLabel={project.title}
                  containerClassName="w-full h-full"
                  className={
                    isLogoVisual
                      ? "w-full h-full object-contain"
                      : "w-full h-full object-cover"
                  }
                />
              </div>
            ) : (
              <div className="aspect-[4/3] w-full border border-[var(--rule-strong)] bg-[#70263D] text-[#E8E1D6] p-8 md:p-12 flex flex-col justify-between">
                <div className="flex items-center justify-between font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/80">
                  <span>Plate {String(activeIndex + 1).padStart(2, "0")}</span>
                  <span>Typographic Overview</span>
                </div>
                <p className="font-display-editorial text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] text-[#E8E1D6]">
                  {project.title}
                </p>
                <span className="font-index text-[0.75rem] uppercase tracking-[0.1em] text-[#E8E1D6]/80">
                  {project.category}
                </span>
              </div>
            )}
          </div>

          {/* Verified Monograph Details */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="monograph-enter space-y-4">
              <p className="font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                {project.category}
              </p>
              <h2
                id="monograph-title"
                className="font-display-editorial text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[0.98] text-[#E8E1D6]"
              >
                {project.title}
              </h2>
            </div>

            <p className="monograph-enter text-[var(--type-lead)] leading-[1.6] text-[#E8E1D6]/88 border-t border-[var(--rule)] pt-6">
              {project.intro}
            </p>

            <dl className="monograph-enter grid grid-cols-1 border-t border-[var(--rule)]">
              <div className="py-5 border-b border-[var(--rule)] space-y-1.5">
                <dt className="font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/68">
                  Verified Contribution
                </dt>
                <dd className="text-[var(--type-body)] leading-[1.65] text-[#E8E1D6]">
                  {project.role}
                </dd>
              </div>
              <div className="py-5 border-b border-[var(--rule)] space-y-1.5">
                <dt className="font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/68">
                  Related Experience
                </dt>
                <dd className="text-[var(--type-body)] leading-[1.65] text-[#E8E1D6]">
                  {project.experience}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Previous / Next Monograph Traversal */}
        <div className="monograph-enter grid grid-cols-2 border-t border-[var(--rule-strong)]">
          <button
            type="button"
            onClick={() => onSelectIndex(prevIdx)}
            className="group flex flex-col items-start gap-1.5 py-6 pr-4 text-left border-r border-[var(--rule)] transition-colors duration-150 hover:bg-[#70263D] hover:px-4 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-index text-[0.75rem] uppercase tracking-[0.1em] text-[#E8E1D6]/75 group-hover:text-[#E8E1D6]">
              <ArrowLeft size={14} aria-hidden="true" />
              Previous
            </span>
            <span className="font-display-editorial text-[clamp(1.05rem,1.9vw,1.5rem)] leading-tight text-[#E8E1D6] line-clamp-1">
              {projects[prevIdx].title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectIndex(nextIdx)}
            className="group flex flex-col items-end gap-1.5 py-6 pl-4 text-right transition-colors duration-150 hover:bg-[#70263D] hover:px-4 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-index text-[0.75rem] uppercase tracking-[0.1em] text-[#E8E1D6]/75 group-hover:text-[#E8E1D6]">
              Next
              <ArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="font-display-editorial text-[clamp(1.05rem,1.9vw,1.5rem)] leading-tight text-[#E8E1D6] line-clamp-1">
              {projects[nextIdx].title}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
