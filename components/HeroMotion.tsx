"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * The hero photograph's frame. As the hero scrolls away the full-bleed picture
 * closes into a rounded window and sinks slower than the page; on desktop the
 * picture also drifts a few pixels with the pointer.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = frame.current;
    const l = layer.current;
    if (!f || !l) return;
    const section = f.closest("section");
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: section, start: "top top", end: "bottom top", scrub: true };
      gsap.fromTo(
        f,
        { clipPath: "inset(0% 0% 0% 0% round 0px)" },
        { clipPath: "inset(7% 3.5% 0% 3.5% round 32px)", ease: "none", scrollTrigger: st },
      );
      gsap.to(l, { yPercent: 12, ease: "none", scrollTrigger: st });
      const content = section?.querySelector("[data-hero-content]");
      if (content)
        gsap.to(content, {
          opacity: 0,
          y: -60,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "60% top", scrub: true },
        });
    });

    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const toX = gsap.quickTo(l, "x", { duration: 1.6, ease: "power3.out" });
      const toY = gsap.quickTo(l, "y", { duration: 1.6, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        toX((e.clientX / window.innerWidth - 0.5) * -18);
        toY((e.clientY / window.innerHeight - 0.5) * -12);
      };
      section?.addEventListener("pointermove", onMove);
      return () => section?.removeEventListener("pointermove", onMove);
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={frame} className="absolute inset-0 overflow-hidden bg-forest">
      <div ref={layer} className="absolute -inset-x-[2%] -top-[3%] bottom-[-12%]">
        {children}
      </div>
    </div>
  );
}
