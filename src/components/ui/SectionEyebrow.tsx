interface SectionEyebrowProps {
  number: string;
  children: string;
  className?: string;
}

/** Quiet editorial chapter marker using unboxed IBM Plex Mono + 1px hairline rule. */
export function SectionEyebrow({ number, children, className = "" }: SectionEyebrowProps) {
  return (
    <div
      className={`flex items-center gap-3 font-index text-[var(--type-meta)] uppercase tracking-[0.12em] text-[var(--ink-muted)] ${className}`}
    >
      <span className="text-[var(--accent)] font-medium">{number}</span>
      <span aria-hidden="true" className="h-[1px] w-7 bg-[var(--rule-strong)] shrink-0" />
      <span>{children}</span>
    </div>
  );
}
