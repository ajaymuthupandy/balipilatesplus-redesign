"use client";

import { useSyncExternalStore } from "react";
import { baliNow } from "@/lib/schedule";

const CHANGE_DATE = "2026-11-01";
const subscribe = () => () => {};

/** Shown only until the published price change takes effect in Bali. */
export function PriceNote({ initialDate }: { initialDate: string }) {
  const date = useSyncExternalStore(
    subscribe,
    () => baliNow().date,
    () => initialDate,
  );
  if (date >= CHANGE_DATE) return null;
  return (
    <p className="text-small">
      These prices start on 1 November 2026. Until then: drop-in Rp 150,000, 5 sessions Rp 690,000, 10 sessions Rp 1,350,000,
      20 sessions Rp 2,250,000, private session Rp 1,500,000.
    </p>
  );
}
