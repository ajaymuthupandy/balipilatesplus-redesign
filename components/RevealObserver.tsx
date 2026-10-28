"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-line], [data-hero-img]";

/** One observer for the whole page: adds `is-in` the first time an element enters the viewport. */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observe = () => document.querySelectorAll(SELECTOR).forEach((el) => !el.classList.contains("is-in") && io.observe(el));
    observe();

    // Sections that render client-side content later (schedule, letters) add new targets.
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
