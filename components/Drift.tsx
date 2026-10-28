"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Slow scroll-linked drift for a photograph inside a clipped frame.
 * The child is oversized vertically so the drift never shows an edge.
 */
export function Drift({ children, amount = 10, className = "" }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { yPercent: -amount / 2 },
        {
          yPercent: amount / 2,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [amount]);

  return (
    <div ref={ref} className={`absolute inset-x-0 ${className}`} style={{ top: `-${amount}%`, bottom: `-${amount}%` }}>
      {children}
    </div>
  );
}
