"use client";

import { useRef, type ReactNode } from "react";

/**
 * Lets a call to action lean a few pixels toward a fine pointer.
 * The pull is capped so the target never drifts from under the cursor.
 */
export function Magnetic({ children, strength = 0.22, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  const canMove = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onMove(e: React.PointerEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el || !canMove()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    const cap = 8;
    el.style.transform = `translate3d(${Math.max(-cap, Math.min(cap, x))}px, ${Math.max(-cap, Math.min(cap, y))}px, 0)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-flex transition-transform duration-300 ease-[var(--ease-out)] ${className}`}
    >
      {children}
    </span>
  );
}
