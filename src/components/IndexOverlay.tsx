import { useEffect, useRef, type RefObject } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { gsap, MOTION, usePrefersReducedMotion } from "@/src/lib/motion";
import type { ContactConfig, IdentityConfig, NavItem } from "@/src/types/portfolio";

interface IndexOverlayProps {
  open: boolean;
  items: readonly NavItem[];
  activeSection: string;
  identity: IdentityConfig;
  contact: ContactConfig;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: (id: string, label: string) => void;
}

/**
 * Fullscreen Editorial Broadsheet Index Overlay.
 * Obsidian ground with Limestone ink and Black Cherry active markers.
 * Provides full keyboard focus trapping, ESC dismissal, and focus restoration.
 */
export function IndexOverlay({
  open,
  items,
  activeSection,
  identity,
  contact,
  returnFocusRef,
  onClose,
  onNavigate,
}: IndexOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const reduced = usePrefersReducedMotion();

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

    // Move focus immediately to the Close button for screen-reader & keyboard users
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    // GSAP entrance choreography (transform & opacity only)
    let ctx: gsap.Context | undefined;
    if (overlayRef.current && !reduced) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".index-reveal",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION.durationBase,
            ease: MOTION.easeEditorial,
            stagger: 0.03,
            clearProps: "transform",
          },
        );
      }, overlayRef);
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      // Simple focus trap inside overlay
      if (event.key === "Tab" && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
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
      ctx?.revert();
    };
  }, [open, onClose, reduced, returnFocusRef]);

  if (!open) return null;

  return (
    <div
      id="fullscreen-index"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio section index"
      data-surface="obsidian"
      className="fixed inset-0 z-[70] flex flex-col bg-[#141416] text-[#E8E1D6] overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="shrink-0 h-[var(--header-height)] border-b border-[var(--rule-strong)]">
        <div className="editorial-container-wide flex h-full items-center justify-between gap-8">
          <span className="font-display-editorial text-[1.0625rem] font-semibold tracking-[0.06em] whitespace-nowrap">
            {identity.wordmark}
          </span>
          <span className="hidden md:inline font-index text-[0.75rem] uppercase tracking-[0.12em] text-[var(--ink-muted)] whitespace-nowrap">
            Contents · {String(items.length).padStart(2, "0")} Sections
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close portfolio index"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[var(--rule-strong)] px-4 py-2 font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D] hover:text-[#E8E1D6] whitespace-nowrap cursor-pointer"
          >
            <span>Close</span>
            <X size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Editorial Directory */}
      <div className="editorial-container-wide flex flex-1 flex-col justify-between gap-12 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Numbered Section Ledger */}
          <nav
            aria-label="Complete portfolio directory"
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-[var(--rule)]"
          >
            {items.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id, item.label);
                    onClose();
                  }}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`index-reveal group flex min-h-[68px] md:min-h-[82px] items-baseline justify-between gap-4 border-b border-[var(--rule)] px-2 sm:px-4 py-4 md:py-5 transition-colors duration-150 hover:bg-[#70263D] hover:border-[#70263D] ${
                    isCurrent ? "bg-[#70263D]/35 border-b-[#70263D]" : ""
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-index text-[0.75rem] text-[#E8E1D6]/70 group-hover:text-[#E8E1D6] shrink-0">
                      {item.index}
                    </span>
                    <span className="font-display-editorial text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.05] text-[#E8E1D6] truncate">
                      {item.label}
                    </span>
                  </div>
                  <span className="font-index text-[0.6875rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75 group-hover:text-[#E8E1D6] shrink-0">
                    {isCurrent ? "Current" : "↗"}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right Direct Contact Column */}
          <aside className="index-reveal lg:col-span-4 lg:pl-8 lg:border-l border-[var(--rule)] flex flex-col gap-8">
            <div className="space-y-3">
              <p className="font-index text-[0.75rem] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Direct Inquiries
              </p>
              <p className="font-display-editorial text-[1.75rem] leading-[1.15] text-[#E8E1D6]">
                {identity.tagline}
              </p>
              <p className="text-[0.9375rem] leading-relaxed text-[var(--ink-muted)]">
                {identity.role} · {identity.location}
              </p>
            </div>

            <div className="flex flex-col border-t border-[var(--rule)]">
              <a
                href={`mailto:${contact.primaryEmail}`}
                className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[var(--rule)] py-3 text-[0.9375rem] text-[#E8E1D6] transition-colors duration-150 hover:text-[#E8E1D6] hover:bg-[#70263D] hover:px-3"
              >
                <span className="truncate">{contact.primaryEmail}</span>
                <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${contact.studioEmail}`}
                className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[var(--rule)] py-3 text-[0.9375rem] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] hover:px-3"
              >
                <span className="truncate">{contact.studioEmail}</span>
                <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
              </a>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[var(--rule)] py-3 text-[0.9375rem] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] hover:px-3"
              >
                <span>{contact.whatsappLabel}</span>
                <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
              </a>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[var(--rule)] py-3 text-[0.9375rem] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] hover:px-3"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        {/* Colophon Bar */}
        <div className="index-reveal flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-5 font-index text-[0.75rem] text-[var(--ink-muted)]">
          <span>{identity.fullName} · {identity.location}</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
