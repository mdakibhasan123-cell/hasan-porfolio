import { useEffect, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Shared easing curves synchronized with CSS --ease-editorial tokens. */
export const MOTION = {
  easeEditorial: "power4.out",
  easeSettle: "power3.out",
  durationFast: 0.22,
  durationBase: 0.55,
  durationEditorial: 0.9,
  durationCurtain: 1.05,
} as const;

export function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Reactive hook tracking prefers-reduced-motion without stale listeners. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => getPrefersReducedMotion());

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Scoped GSAP context lifecycle hook.
 * Guarantees automatic tween & ScrollTrigger cleanup on unmount and
 * skips all motion automatically when prefers-reduced-motion is active.
 */
export function useBroadsheetMotion(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void,
  deps: readonly unknown[] = [],
): boolean {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || reduced) return;

    const ctx = gsap.context((self) => {
      setup(self);
    }, scope);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);

  return reduced;
}

export { gsap, ScrollTrigger };
