import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { FieldworkCategory, FieldworkConfig } from "@/src/types/portfolio";

interface FieldworkArchiveSectionProps {
  fieldwork: FieldworkConfig;
}

/**
 * Spatial Darkroom Real Experience Archive (Obsidian #141416) — Ledger Only.
 * Preserves all 12 original photographs, exact captions, and 3 categories.
 * Renders dominant, uncropped (object-contain) photography alongside the hairline
 * ledger on desktop and full-width uncropped previews on mobile/tablet, plus
 * a native accessible <dialog> fullscreen lightbox with keyboard traversal.
 */
export function FieldworkArchiveSection({ fieldwork }: FieldworkArchiveSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const [filter, setFilter] = useState<FieldworkCategory>("all");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const total = fieldwork.items.length;

  const visiblePhotos = useMemo(
    () =>
      fieldwork.items
        .map((item, index) => ({ ...item, originalIndex: index }))
        .filter((item) => filter === "all" || item.category === filter),
    [fieldwork.items, filter],
  );

  // Reset hover preview when filter changes so sticky preview always matches active category
  useEffect(() => {
    setHoveredIndex(null);
  }, [filter]);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".archive-reveal", {
      y: 22,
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

  // Open / close native modal <dialog> with focus management
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeImage === null) {
      if (dialog.open) dialog.close();
      triggerRef.current?.focus();
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
      window.setTimeout(() => closeButtonRef.current?.focus(), 20);
    }
  }, [activeImage]);

  // Arrow-key navigation inside the lightbox (native <dialog> handles Escape)
  useEffect(() => {
    if (activeImage === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveImage((prev) => (prev === null ? null : (prev + 1) % total));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveImage((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeImage, total]);

  const openLightbox = (originalIndex: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setActiveImage(originalIndex);
  };

  const activePhoto = activeImage !== null ? fieldwork.items[activeImage] : null;
  const previewItem =
    hoveredIndex !== null && visiblePhotos.some((p) => p.originalIndex === hoveredIndex)
      ? visiblePhotos.find((p) => p.originalIndex === hoveredIndex) ?? visiblePhotos[0]
      : visiblePhotos[0] ?? null;

  return (
    <section
      id="fieldwork"
      ref={sectionRef}
      data-surface="obsidian"
      aria-labelledby="fieldwork-heading"
      className="bg-[#141416] text-[#E8E1D6] py-[var(--space-section)] border-t border-[var(--rule)]"
    >
      <div className="editorial-container-wide">
        {/* Heading Split */}
        <div className="archive-reveal grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-10 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-7 space-y-5">
            <SectionEyebrow number={fieldwork.sectionNumber}>
              {fieldwork.eyebrow}
            </SectionEyebrow>
            <h2
              id="fieldwork-heading"
              className="font-display-editorial text-[18.37px] leading-[0.98] text-[#E8E1D6]"
            >
              {fieldwork.headingLine1}
              <br />
              <em className="italic font-normal text-[#E8E1D6]/85">
                {fieldwork.headingEmphasis}
              </em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[var(--type-body)] leading-[1.65] text-[var(--ink-muted)] max-w-[48ch]">
            {fieldwork.intro}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="archive-reveal flex flex-wrap items-center gap-2 py-6 border-b border-[var(--rule)]">
          <div
            role="group"
            aria-label="Filter fieldwork photographs"
            className="flex flex-wrap items-center gap-2"
          >
            {fieldwork.filters.map((option) => {
              const active = filter === option.id;
              const count =
                option.id === "all"
                  ? total
                  : fieldwork.items.filter((i) => i.category === option.id).length;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 font-index text-[0.75rem] uppercase tracking-[0.06em] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    active
                      ? "border-[#70263D] bg-[#70263D] text-[#E8E1D6]"
                      : "border-[var(--rule)] text-[#E8E1D6]/78 hover:border-[#E8E1D6]/60 hover:text-[#E8E1D6]"
                  }`}
                >
                  <span>{option.label}</span>
                  <span className="opacity-75">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* LEDGER VIEW — Dominant Full-View Photography (object-contain) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12 pt-6">
          {/* Ruled Index Ledger */}
          <div className="lg:col-span-6 divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
            {visiblePhotos.map((item) => {
              const isPreviewed = previewItem?.originalIndex === item.originalIndex;
              return (
                <button
                  key={item.src}
                  type="button"
                  onMouseEnter={() => setHoveredIndex(item.originalIndex)}
                  onFocus={() => setHoveredIndex(item.originalIndex)}
                  onClick={(e) => openLightbox(item.originalIndex, e.currentTarget)}
                  aria-label={`Open ${item.title} photograph`}
                  className={`group w-full flex flex-col gap-4 py-6 px-2.5 text-left transition-colors duration-150 hover:bg-[#70263D] cursor-pointer ${
                    isPreviewed ? "lg:bg-[#70263D]/30" : ""
                  }`}
                >
                  {/* Full-view uncropped photograph visible inline on mobile & tablet */}
                  <div className="lg:hidden w-full border border-[var(--rule)] bg-[#0E0E10] p-2">
                    <div className="flex items-center justify-center h-[280px] sm:h-[360px] w-full">
                      <SafeMedia
                        src={item.src}
                        alt={`${item.title} — ${item.description}`}
                        fallbackLabel={item.title}
                        loading="lazy"
                        containerClassName="w-full h-full flex items-center justify-center"
                        className="max-h-full max-w-full w-auto h-auto object-contain"
                      />
                    </div>
                  </div>

                  <div className="w-full grid grid-cols-12 items-baseline gap-3">
                    <span className="col-span-2 sm:col-span-1 font-index text-[0.75rem] text-[#E8E1D6]/70 group-hover:text-[#E8E1D6]">
                      {String(item.originalIndex + 1).padStart(2, "0")}
                    </span>
                    <div className="col-span-9 sm:col-span-10 space-y-1.5">
                      <span className="block font-display-editorial text-[clamp(1.25rem,1.8vw,1.5rem)] leading-tight text-[#E8E1D6]">
                        {item.title}
                      </span>
                      <span className="block text-[0.875rem] leading-[1.58] text-[#E8E1D6]/76 group-hover:text-[#E8E1D6]/92">
                        {item.description}
                      </span>
                      <span className="block pt-1 font-index text-[var(--type-meta)] uppercase tracking-[0.08em] text-[#E8E1D6]/62 group-hover:text-[#E8E1D6]/85">
                        {item.label}
                      </span>
                    </div>
                    <span className="col-span-1 flex justify-end text-[#E8E1D6]/70 group-hover:text-[#E8E1D6]">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dominant Sticky Preview Plate (Desktop) — Full Uncropped Image */}
          {previewItem && (
            <aside className="hidden lg:flex lg:col-span-6 lg:sticky lg:top-[calc(var(--header-height)+2rem)] flex-col gap-4 pt-2">
              <button
                type="button"
                onClick={(e) => openLightbox(previewItem.originalIndex, e.currentTarget)}
                aria-label={`Inspect ${previewItem.title} in fullscreen viewer`}
                className="group flex w-full items-center justify-center border border-[var(--rule-strong)] bg-[#0E0E10] p-4 min-h-[420px] h-[58svh] max-h-[620px] transition-colors duration-200 hover:border-[#E8E1D6]/70 cursor-pointer"
              >
                <SafeMedia
                  src={previewItem.src}
                  alt={`${previewItem.title} — ${previewItem.description}`}
                  fallbackLabel={previewItem.title}
                  containerClassName="w-full h-full flex items-center justify-center"
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              </button>
              <div className="space-y-1.5 border-b border-[var(--rule)] pb-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display-editorial text-[1.4rem] leading-snug text-[#E8E1D6]">
                    {previewItem.title}
                  </span>
                  <span className="font-index text-[0.75rem] uppercase tracking-[0.08em] text-[#E8E1D6]/72 shrink-0">
                    {String(previewItem.originalIndex + 1).padStart(2, "0")} · {previewItem.label}
                  </span>
                </div>
                <p className="text-[0.875rem] leading-[1.6] text-[#E8E1D6]/76">
                  {previewItem.description}
                </p>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Native Accessible Fullscreen Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveImage(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveImage(null);
        }}
        aria-label="Fieldwork photograph viewer"
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-[#141416]/96 p-0 text-[#E8E1D6] backdrop:bg-[#141416]/92"
      >
        {activePhoto && activeImage !== null && (
          <div className="flex h-full flex-col justify-between">
            {/* Top Bar */}
            <div className="shrink-0 h-[var(--header-height)] border-b border-[var(--rule-strong)]">
              <div className="editorial-container-wide flex h-full items-center justify-between gap-6">
                <span className="font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/80">
                  {String(activeImage + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} ·{" "}
                  {activePhoto.label}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveImage(null)}
                  aria-label="Close photograph viewer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[var(--rule-strong)] px-4 py-2 font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D] cursor-pointer"
                >
                  <span>Close</span>
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Image + Caption Stage */}
            <div className="editorial-container-wide flex-1 min-h-0 flex flex-col justify-center py-6 md:py-8">
              <figure className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10 min-h-0">
                <div className="lg:col-span-8 flex items-center justify-center max-h-[60svh] lg:max-h-[68svh] overflow-hidden border border-[var(--rule-strong)] bg-[#141416]">
                  <img
                    src={activePhoto.src}
                    alt={`${activePhoto.title} — ${activePhoto.description}`}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="max-h-[60svh] lg:max-h-[68svh] w-auto object-contain"
                  />
                </div>
                <figcaption className="lg:col-span-4 space-y-4">
                  <p className="font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                    {activePhoto.label}
                  </p>
                  <h3 className="font-display-editorial text-[var(--type-h2)] leading-[1.06] text-[#E8E1D6]">
                    {activePhoto.title}
                  </h3>
                  <p className="text-[var(--type-body)] leading-[1.68] text-[#E8E1D6]/85">
                    {activePhoto.description}
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Prev / Next Controls */}
            <div className="shrink-0 grid grid-cols-2 border-t border-[var(--rule-strong)]">
              <button
                type="button"
                onClick={() =>
                  setActiveImage((prev) => (prev === null ? null : (prev - 1 + total) % total))
                }
                aria-label="Previous photograph"
                className="flex min-h-[58px] items-center justify-start gap-3 px-6 md:px-10 font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6] border-r border-[var(--rule)] transition-colors duration-150 hover:bg-[#70263D] cursor-pointer"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveImage((prev) => (prev === null ? null : (prev + 1) % total))
                }
                aria-label="Next photograph"
                className="flex min-h-[58px] items-center justify-end gap-3 px-6 md:px-10 font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
