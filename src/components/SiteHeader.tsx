import type { RefObject } from "react";
import type { NavItem, SurfacePolarity } from "@/src/types/portfolio";

interface SiteHeaderProps {
  wordmark: string;
  links: readonly NavItem[];
  activeSection: string;
  activeSurface: SurfacePolarity;
  scrolled: boolean;
  indexOpen: boolean;
  indexButtonRef: RefObject<HTMLButtonElement | null>;
  onNavigate: (id: string, label: string) => void;
  onOpenIndex: () => void;
}

/**
 * Strict 3-zone top bar contract:
 * [Single-line Brand Wordmark] — [5 Single-line Nav Links] — [Index Action]
 * Adapts polarity smoothly to the active exhibition room beneath it.
 */
export function SiteHeader({
  wordmark,
  links,
  activeSection,
  activeSurface,
  scrolled,
  indexOpen,
  indexButtonRef,
  onNavigate,
  onOpenIndex,
}: SiteHeaderProps) {
  const surfaceBgClass =
    activeSurface === "obsidian"
      ? scrolled
        ? "bg-[#141416]/94"
        : "bg-[#141416]"
      : activeSurface === "cherry"
        ? scrolled
          ? "bg-[#70263D]/94"
          : "bg-[#70263D]"
        : scrolled
          ? "bg-[#E8E1D6]/94"
          : "bg-[#E8E1D6]";

  return (
    <header
      data-surface={activeSurface}
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-colors duration-200 ${surfaceBgClass} ${
        scrolled ? "backdrop-blur-sm border-b border-[var(--rule-strong)]" : "border-b border-[var(--rule)]"
      }`}
    >
      <div className="editorial-container-wide flex h-full items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark — zero attached subtitles or badges */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home", wordmark);
          }}
          className="font-display-editorial text-[1.0625rem] font-semibold tracking-[0.06em] text-[var(--ink)] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-75"
        >
          {wordmark}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {links.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id, item.label);
                }}
                aria-current={isActive ? "location" : undefined}
                className={`group relative py-1 text-[var(--type-nav)] font-medium tracking-[0.015em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1px] origin-left transition-transform duration-200 ease-[var(--ease-editorial)] ${
                    isActive
                      ? "scale-x-100 bg-[var(--accent)]"
                      : "scale-x-0 bg-[var(--ink)] group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action opening the fullscreen Broadsheet Index */}
        <button
          ref={indexButtonRef}
          type="button"
          onClick={onOpenIndex}
          aria-expanded={indexOpen}
          aria-controls="fullscreen-index"
          aria-label={indexOpen ? "Close portfolio index" : "Open portfolio index"}
          className="inline-flex min-h-[40px] lg:min-h-[38px] items-center gap-2.5 border border-[var(--rule-strong)] px-4 py-2 font-index text-[var(--type-nav)] uppercase tracking-[0.09em] text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
        >
          <span>{indexOpen ? "Close" : "Index"}</span>
        </button>
      </div>
    </header>
  );
}
