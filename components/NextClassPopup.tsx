"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { NextClass } from "@/components/NextClass";

const CLOSED_KEY = "dy-next-class-closed";

/**
 * The next-class card as a pop-up in the corner of the hero. It springs in once the
 * photographs have risen, steps aside while the visitor reads further down, and stays
 * closed for the rest of the visit once dismissed.
 */
export function NextClassPopup() {
  const [ready, setReady] = useState(false);
  const [onHero, setOnHero] = useState(true);
  const [closed, setClosed] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => {
      let wasClosed = false;
      try {
        wasClosed = sessionStorage.getItem(CLOSED_KEY) === "1";
      } catch {}
      setClosed(wasClosed);
      setReady(true);
    }, 1800);

    const hero = document.getElementById("home");
    const io = new IntersectionObserver(([e]) => setOnHero(e.intersectionRatio > 0.45), { threshold: [0, 0.45, 1] });
    if (hero) io.observe(hero);

    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, []);

  function close() {
    setClosed(true);
    try {
      sessionStorage.setItem(CLOSED_KEY, "1");
    } catch {}
  }

  return (
    <AnimatePresence>
      {ready && onHero && !closed && (
        <motion.aside
          aria-label="Next class"
          className="fixed bottom-[clamp(20px,3.4vw,48px)] right-[var(--gutter)] z-40 hidden w-[min(360px,26vw)] min-w-[300px] origin-bottom-right lg:block"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96, transition: { duration: 0.28, ease: [0.76, 0, 0.24, 1] } }}
          transition={reduce ? { duration: 0.2 } : { type: "spring", stiffness: 230, damping: 22, mass: 0.9 }}
        >
          <div className="rounded-[var(--radius-card)] shadow-[0_28px_70px_-24px_rgba(24,34,31,0.75)]">
            <NextClass />
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close next class"
            className="absolute -right-3 -top-3 grid size-9 place-items-center rounded-full bg-ink text-paper shadow-[0_8px_20px_-8px_rgba(24,34,31,0.8)] transition-transform duration-300 ease-[var(--ease-out)] hover:rotate-90 active:scale-95"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
