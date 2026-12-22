import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, List, X } from "lucide-react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { FieldworkCategory, FieldworkConfig } from "@/src/types/portfolio";

interface FieldworkArchiveSectionProps {
  fieldwork: FieldworkConfig;
}

type ArchiveView = "plates" | "ledger";

/**
 * Spatial Darkroom Fieldwork Archive (Obsidian #141416).
 * Preserves all 12 original photographs, exact captions, and 3 categories.
 * Provides interactive filtering, Plates / Ledger dual view with desktop hover preview,
 * and a native accessible <dialog> fullscreen lightbox with keyboard traversal.
 */
export function FieldworkArchiveSection({ fieldwork }: FieldworkArchiveSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const [filter, setFilter] = useState<FieldworkCategory>("all");
  const [view, setView] = useState<ArchiveView>("plates");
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
  const previewPhoto =
    hoveredIndex !== null ? fieldwork.items[hoveredIndex] : visiblePhotos[0] ?? null;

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
              className="font-display-editorial text-[var(--type-display)] leading-[0.98] text-[#E8E1D6]"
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

        {/* Filter & View Mode Toolbar */}
        <div className="archive-reveal flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 border-b border-[var(--rule)]">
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

          {/* Dual View Toggle: Plates | Ledger */}
          <div
            role="group"
            aria-label="Archive display view"
            className="inline-flex self-start md:self-auto border border-[var(--rule-strong)]"
          >
            <button
              type="button"
              onClick={() => setView("plates")}
              aria-pressed={view === "plates"}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 py-2 font-index text-[0.75rem] uppercase tracking-[0.08em] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                view === "plates"
                  ? "bg-[#E8E1D6] text-[#141416]"
                  : "text-[#E8E1D6]/80 hover:text-[#E8E1D6]"
              }`}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>Plates</span>
            </button>
            <button
              type="button"
              onClick={() => setView("ledger")}
              aria-pressed={view === "ledger"}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 py-2 font-index text-[0.75rem] uppercase tracking-[0.08em] border-l border-[var(--rule-strong)] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                view === "ledger"
                  ? "bg-[#E8E1D6] text-[#141416]"
                  : "text-[#E8E1D6]/80 hover:text-[#E8E1D6]"
              }`}
            >
              <List size={14} aria-hidden="true" />
              <span>Ledger</span>
            </button>
          </div>
        </div>

        {/* PLATES VIEW */}
        {view === "plates" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 pt-10">
            {visiblePhotos.map((item) => (
              <figure key={item.src} className="group flex flex-col">
                <button
                  type="button"
                  onClick={(e) => openLightbox(item.originalIndex, e.currentTarget)}
                  aria-label={`Open ${item.title} photograph`}
                  className="text-left flex flex-col w-full cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--rule)] bg-[#141416] transition-colors duration-200 group-hover:border-[#E8E1D6]/60">
                    <SafeMedia
                      src={item.src}
                      alt={`${item.title} — ${item.description}`}
                      fallbackLabel={item.title}
                      loading="lazy"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="flex flex-col gap-1.5 pt-4 pb-4 border-b border-[var(--rule)]">
                    <div className="flex items-center justify-between gap-3 font-index text-[0.75rem] uppercase tracking-[0.08em] text-[#E8E1D6]/70">
                      <span className="truncate">
                        {String(item.originalIndex + 1).padStart(2, "0")} · {item.label}
                      </span>
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <h3 className="font-display-editorial text-[var(--type-card)] leading-[1.16] text-[#E8E1D6]">
                      {item.title}
                    </h3>
                    <p className="text-[var(--type-caption)] leading-[1.58] text-[#E8E1D6]/78">
                      {item.description}
                    </p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        ) : (
          /* LEDGER VIEW (Brutalist ruled index with desktop sticky preview) */
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 pt-4">
            <div className="lg:col-span-8 divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
              {visiblePhotos.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onMouseEnter={() => setHoveredIndex(item.originalIndex)}
                  onFocus={() => setHoveredIndex(item.originalIndex)}
                  onClick={(e) => openLightbox(item.originalIndex, e.currentTarget)}
                  aria-label={`Open ${item.title} photograph`}
                  className="group w-full grid grid-cols-12 items-baseline gap-4 py-5 px-2 text-left transition-colors duration-150 hover:bg-[#70263D] cursor-pointer"
                >
                  <span className="col-span-2 sm:col-span-1 font-index text-[0.75rem] text-[#E8E1D6]/70 group-hover:text-[#E8E1D6]">
                    {String(item.originalIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="col-span-8 sm:col-span-7 space-y-1">
                    <span className="block font-display-editorial text-[1.35rem] leading-tight text-[#E8E1D6]">
                      {item.title}
                    </span>
                    <span className="block text-[0.875rem] text-[#E8E1D6]/72 group-hover:text-[#E8E1D6]/90">
                      {item.description}
                    </span>
                  </div>
                  <span className="hidden sm:block sm:col-span-3 font-index text-[var(--type-meta)] uppercase tracking-[0.08em] text-[#E8E1D6]/68 group-hover:text-[#E8E1D6] truncate text-right">
                    {item.label}
                  </span>
                  <span className="col-span-2 sm:col-span-1 flex justify-end text-[#E8E1D6]/70 group-hover:text-[#E8E1D6]">
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>

            {/* Sticky Preview Plate (Desktop) */}
            {previewPhoto && (
              <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-[calc(var(--header-height)+2rem)] flex-col gap-3 pt-4">
                <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--rule-strong)] bg-[#141416]">
                  <SafeMedia
                    src={previewPhoto.src}
                    alt={previewPhoto.title}
                    fallbackLabel={previewPhoto.title}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] pb-2.5">
                  <span className="font-display-editorial text-[1.2rem] text-[#E8E1D6] truncate">
                    {previewPhoto.title}
                  </span>
                  <span className="font-index text-[0.75rem] text-[#E8E1D6]/70 shrink-0">
                    {previewPhoto.label}
                  </span>
                </div>
              </aside>
            )}
          </div>
        )}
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
