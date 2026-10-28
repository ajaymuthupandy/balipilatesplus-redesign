"use client";

import { useSyncExternalStore } from "react";
import { baliNow } from "@/lib/schedule";

type Now = ReturnType<typeof baliNow>;

// One shared clock for every component that shows Bali time. Ticks every 20 seconds.
let current: Now | null = null;
const listeners = new Set<() => void>();
let timer: number | undefined;

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (timer === undefined) {
    current = baliNow();
    timer = window.setInterval(() => {
      const next = baliNow();
      if (!current || next.time !== current.time) {
        current = next;
        listeners.forEach((l) => l());
      }
    }, 20_000);
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size && timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
}

/** Bali date and time, or null during the prerender and the first client paint. */
export function useBaliNow(): Now | null {
  return useSyncExternalStore(
    subscribe,
    () => current ?? (current = baliNow()),
    () => null,
  );
}
