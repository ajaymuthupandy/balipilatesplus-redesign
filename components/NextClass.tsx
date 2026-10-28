"use client";

import Image, { type StaticImageData } from "next/image";
import { useBaliNow } from "@/hooks/useBaliNow";
import { formatDay, nextSession, schedule, themeFor, toMinutes } from "@/lib/schedule";
import kathy from "@/assets/images/kathy-portrait.jpg";
import lisa from "@/assets/images/lisa-mcknight.jpg";
import rany from "@/assets/images/rany-fetrix.jpg";

export const portraits: Record<string, { src: StaticImageData; pos: string }> = {
  "Kathy Cook": { src: kathy, pos: "50% 22%" },
  "Lisa McKnight": { src: lisa, pos: "36% 25%" },
  "Rany Fetrix": { src: rany, pos: "50% 22%" },
};

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const p = portraits[name];
  if (p)
    return (
      <Image
        src={p.src}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size, objectPosition: p.pos }}
      />
    );
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full bg-sage text-ink"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {name.charAt(0)}
    </span>
  );
}

/** The live "next class" card on the hero, read from the studio's own schedule in Bali time. */
export function NextClass() {
  const now = useBaliNow();
  const next = now ? nextSession(now) : null;
  const inClass = !!(now && next && next.date === now.date && toMinutes(next.session.start) <= now.minutes);
  const when = next
    ? next.date === now?.date
      ? "Today"
      : formatDay(next.date, { weekday: "long", day: "numeric", month: "short" })
    : null;

  return (
    <a
      href="#schedule"
      className="group block rounded-[var(--radius-card)] bg-paper p-4 text-ink transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1 sm:p-5"
      aria-live="polite"
    >
      <span className="flex items-center justify-between gap-4">
        <span className="label text-sage-deep">{inClass ? "In class now" : "Next class"}</span>
        <span className="label text-muted">{now ? `${now.time} Bali` : "Walk in"}</span>
      </span>
      {next ? (
        <>
          <span className="mt-3 flex items-end justify-between gap-4">
            <span className="block">
              <span className="block text-small text-muted">{when}</span>
              <span className="tabular block text-[clamp(2rem,3vw,2.75rem)] font-light leading-none tracking-[-0.04em]">
                {inClass ? `until ${next.session.end}` : next.session.start}
              </span>
            </span>
            <Avatar name={next.session.teacher} size={44} />
          </span>
          <span className="mt-3 block text-small">
            {next.session.title === "Iyengar yoga" ? "Iyengar yoga, all levels" : next.session.title.split(":")[0]} with{" "}
            <strong className="font-semibold">{next.session.teacher}</strong>
          </span>
          <span className="mt-1 block truncate text-small text-muted">{themeFor(next.date)}</span>
        </>
      ) : (
        <span className="mt-3 block text-small">
          {now && now.date > schedule.last ? "New schedule coming soon." : "Classes Monday to Saturday. No booking needed."}
        </span>
      )}
      <span className="label mt-4 flex items-center gap-2 text-sage-deep">
        See the week
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </a>
  );
}
