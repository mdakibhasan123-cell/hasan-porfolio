import { useEffect, useRef, useState } from "react";
import { SafeMedia } from "@/src/components/ui/SafeMedia";
import { gsap, ScrollTrigger, usePrefersReducedMotion } from "@/src/lib/motion";
import type { HeroFrame } from "@/src/types/portfolio";

interface DarkroomHelixProps {
  frames: readonly HeroFrame[];
  greeting: string;
  name: string;
}

/**
 * Refined Spatial Darkroom Helix Installation.
 * Preserves all 8 original vertical personal frames in an 8-plane GPU-composited
 * CSS 3D cylindrical arc driven by GSAP ScrollTrigger — zero 64-slice DOM bloat,
 * zero external CDN defaults, zero duplicate navigation.
 * Automatically renders a calm static 8-frame contact sheet under reduced motion.
 */
export function DarkroomHelix({ frames, greeting, name }: DarkroomHelixProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const lineTopRef = useRef<HTMLSpanElement>(null);
  const lineBottomRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const isVisibleRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  // Track viewport visibility so off-screen transform updates are skipped
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { rootMargin: "120px 0px 120px 0px" },
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!section || !stage || !ring) return;

    const count = frames.length;
    let lastActive = -1;

    const applyHelixPose = (progress: number) => {
      if (!isVisibleRef.current && progress > 0 && progress < 1) return;

      const width = stage.clientWidth || 1280;
      const isCompact = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const radius = isCompact ? Math.min(width * 0.44, 210) : isTablet ? 310 : 410;
      const verticalSpread = isCompact ? 170 : 210;
      const totalRotation = progress * 360 * 0.92; // Smooth nearly full cinematic turn

      // Opposite horizontal drift on typographic background lines
      const drift = isCompact ? 26 : 64;
      if (lineTopRef.current) {
        lineTopRef.current.style.transform = `translate3d(${(progress * drift - drift * 0.5).toFixed(2)}%, 0, 0)`;
      }
      if (lineBottomRef.current) {
        lineBottomRef.current.style.transform = `translate3d(${(-progress * drift + drift * 0.5).toFixed(2)}%, 0, 0)`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      // Position all 8 portrait planes along a gentle descending/ascending 3D helix
      let closestIdx = 0;
      let closestZ = -Infinity;

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const baseAngleDeg = (i / count) * 360;
        const angleDeg = baseAngleDeg - totalRotation;
        const angleRad = (angleDeg * Math.PI) / 180;

        const x = Math.sin(angleRad) * radius;
        const z = Math.cos(angleRad) * radius;
        // Subtle vertical helix sine rise across the scroll arc
        const helixOffset = ((i / (count - 1)) - 0.5) * 2;
        const y = (helixOffset * 0.55 + Math.sin(angleRad) * 0.14) * verticalSpread + (0.5 - progress) * 70;

        // Depth-weighted scale and opacity (front frames razor sharp, rear frames recede)
        const depthNorm = (z + radius) / (2 * radius); // 0 rear -> 1 front
        const scale = 0.62 + depthNorm * 0.42;
        const opacity = 0.24 + depthNorm * 0.76;

        card.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(angleDeg * 0.35).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(depthNorm * 100));

        if (z > closestZ) {
          closestZ = z;
          closestIdx = i;
        }
      }

      if (closestIdx !== lastActive) {
        lastActive = closestIdx;
        setActiveIndex(closestIdx);
      }
    };

    let helixTrigger: ScrollTrigger | undefined;
    const ctx = gsap.context(() => {
      // Seed initial rest pose cleanly before first scroll tick
      isVisibleRef.current = true;
      applyHelixPose(0);

      helixTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyHelixPose(self.progress),
      });
    }, section);

    const onResize = () => applyHelixPose(helixTrigger?.progress ?? 0);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [frames.length, reduced]);

  const activeFrame = frames[activeIndex] ?? frames[0];

  // Calm static 8-frame contact-sheet fallback for prefers-reduced-motion users
  if (reduced) {
    return (
      <section
        id="darkroom"
        data-surface="obsidian"
        aria-label="Spatial Darkroom — Personal photographic sequence"
        className="bg-[#141416] text-[#E8E1D6] py-[var(--space-section)] border-t border-[var(--rule)]"
      >
        <div className="editorial-container-wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--rule)]">
            <div className="space-y-3">
              <h2 className="font-display-editorial text-[var(--type-display)] leading-[0.98] text-[#E8E1D6]">
                {greeting} <em className="italic font-normal text-[#E8E1D6]/80">{name}</em>
              </h2>
            </div>
            <p className="font-index text-[0.75rem] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              Static contact sheet (reduced motion enabled)
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 pt-10">
            {frames.map((frame) => (
              <figure key={frame.src} className="group flex flex-col">
                <div className="aspect-[3/4] w-full overflow-hidden border border-[var(--rule)] bg-[#141416]">
                  <SafeMedia
                    src={frame.src}
                    alt={`${frame.title} — Md. Akib Hasan`}
                    fallbackLabel={frame.title}
                    loading="lazy"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-2 pt-3 border-b border-[var(--rule)] pb-2 font-index text-[var(--type-caption)] text-[var(--ink-muted)]">
                  <span className="truncate">{frame.title}</span>
                  <span className="shrink-0">{frame.index} / {String(frames.length).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="darkroom"
      ref={sectionRef}
      data-surface="obsidian"
      aria-label="Spatial Darkroom — Scroll-driven photographic helix"
      className="relative h-[220svh] md:h-[260svh] bg-[#141416] text-[#E8E1D6]"
    >
      {/* Sticky darkroom screening stage */}
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[var(--header-height)]"
      >
        {/* Center 3D Perspective Helix Stage */}
        <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden">
          {/* Split Editorial Display Lines Behind the Rotating Helix */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 select-none overflow-hidden"
          >
            <span
              ref={lineTopRef}
              className="font-display-editorial text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[0.9] tracking-[-0.03em] text-[#E8E1D6]/14 whitespace-nowrap will-change-transform"
            >
              {greeting}
            </span>
            <span
              ref={lineBottomRef}
              className="font-display-editorial italic text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[0.9] tracking-[-0.03em] text-[#E8E1D6]/14 whitespace-nowrap will-change-transform"
            >
              {name}
            </span>
          </div>

          {/* 8-Plane CSS 3D Cylindrical Helix Ring */}
          <div
            ref={ringRef}
            className="relative h-full w-full"
            style={{
              perspective: "1400px",
              transformStyle: "preserve-3d",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                transformStyle: "preserve-3d",
                transform: "rotateX(-6deg) rotateZ(-4deg)",
              }}
            >
              {frames.map((frame, i) => (
                <figure
                  key={frame.src}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    backfaceVisibility: "hidden",
                    willChange: "transform, opacity",
                  }}
                  className="w-[clamp(145px,18vw,240px)] bg-[#141416] border border-[#E8E1D6]/26 p-1.5"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#141416]">
                    <SafeMedia
                      src={frame.src}
                      alt={`${frame.title} — Md. Akib Hasan`}
                      fallbackLabel={frame.title}
                      loading="eager"
                      draggable={false}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-2 pt-1.5 px-0.5 font-index text-[var(--type-meta)] uppercase tracking-[0.06em] text-[#E8E1D6]/82">
                    <span className="truncate">{frame.title}</span>
                    <span className="shrink-0">{frame.index}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Darkroom Frame Scrubber & Progress Hairline */}
        <div className="relative z-20 border-t border-[var(--rule)] bg-[#141416]/90 backdrop-blur-xs">
          <div className="h-[2px] w-full bg-[#E8E1D6]/12 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#70263D] will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <div className="editorial-container-wide flex items-center justify-between gap-6 py-3.5">
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-index text-[0.75rem] text-[#E8E1D6] shrink-0">
                {activeFrame.index} / {String(frames.length).padStart(2, "0")}
              </span>
              <span className="font-display-editorial text-[1.05rem] text-[#E8E1D6] truncate">
                {activeFrame.title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
