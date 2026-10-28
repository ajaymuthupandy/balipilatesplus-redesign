"use client";

import { useBaliNow } from "@/hooks/useBaliNow";

/** Bali time, and whether the studio is open right now by its published hours. */
export function BaliClock() {
  const now = useBaliNow();
  if (!now) return <span className="text-muted">WITA, UTC+8</span>;

  const wd = new Date(`${now.date}T00:00:00Z`).getUTCDay();
  const open =
    (wd >= 1 && wd <= 5 && now.minutes >= 570 && now.minutes < 720) || (wd === 6 && now.minutes >= 510 && now.minutes < 660);

  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden="true" className={`size-2 rounded-full ${open ? "bg-sage-deep" : "bg-ink/30"}`} />
      <span className="tabular">{now.time}</span>
      <span className="font-normal text-muted">{open ? "open now" : "closed now"}</span>
    </span>
  );
}
