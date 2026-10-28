"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/NextClass";
import { Magnetic } from "@/components/Magnetic";
import { useBaliNow } from "@/hooks/useBaliNow";
import { addDays, formatDay, mondayOf, nextSession, schedule, themeFor, toMinutes, weekday, type Session } from "@/lib/schedule";
import { whatsappLink } from "@/lib/site";

function SessionRow({ s, dark }: { s: Session; dark: boolean }) {
  const title = s.title === "Iyengar yoga" ? "Iyengar yoga" : s.title.split(":")[0];
  return (
    <li className="pt-[min(1.8svh,16px)]">
      <p className="tabular flex items-baseline gap-2">
        <span className="text-[clamp(1.5rem,min(2vw,3.6svh),2rem)] font-light leading-none tracking-[-0.04em]">{s.start}</span>
        <span className={`text-small ${dark ? "text-paper/60" : "text-ink/60"}`}>– {s.end}</span>
      </p>
      <p className="mt-1 font-semibold leading-snug">{title}</p>
      <p className={`text-small ${dark ? "text-paper/70" : "text-ink/70"}`}>
        {s.kind === "regular" ? "All levels" : s.title.startsWith("Extended") || s.details ? "Booking required" : "All levels"}
        {s.recorded && (
          <span className="ml-2 inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-olive" />
            Recorded
          </span>
        )}
      </p>
      <p className="mt-1.5 flex items-center gap-2 text-small">
        <Avatar name={s.teacher} size={28} />
        {s.teacher}
      </p>
      {s.details && (
        <details className="group mt-3">
          <summary className="label cursor-pointer list-none underline decoration-current/40 underline-offset-4 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Details</span>
            <span className="hidden group-open:inline">Hide</span>
          </summary>
          <p className="mt-2 text-small font-semibold">{s.details.title}</p>
          <p className="mt-1 text-small">{s.details.description}</p>
          {s.details.price && <p className="mt-1 text-small">{s.details.price}</p>}
          <a
            className="link mt-2 inline-block text-small font-semibold"
            href={whatsappLink(`Hello Desa Yogi, I'd like to book "${s.details.title}".`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Reserve on WhatsApp
          </a>
        </details>
      )}
    </li>
  );
}

export function Schedule({ initialDate }: { initialDate: string }) {
  const now = useBaliNow();
  const reduce = useReducedMotion();
  const today = now?.date ?? initialDate;
  const baseWeek = mondayOf(weekday(today) === 0 ? addDays(today, 1) : today);
  const [offset, setOffset] = useState(0);
  const week = addDays(baseWeek, offset * 7);
  const maxWeek = mondayOf(schedule.last);
  const days = Array.from({ length: 6 }, (_, i) => addDays(week, i));
  const theme = themeFor(days[0]) ?? themeFor(today);
  const row = useRef<HTMLOListElement>(null);
  const beyond = today > schedule.last;
  const next = now ? nextSession(now) : null;

  // On a phone the row opens on today's card.
  useEffect(() => {
    if (!now || !row.current || offset !== 0) return;
    const card = row.current.querySelector<HTMLElement>("[data-today]");
    if (card && row.current.scrollWidth > row.current.clientWidth) row.current.scrollTo({ left: card.offsetLeft - 16 });
  }, [now, offset]);

  let status = "Classes Monday to Saturday.";
  if (now && next) {
    const s = next.session;
    if (next.date === now.date && toMinutes(s.start) <= now.minutes) status = `In class now with ${s.teacher}, until ${s.end}.`;
    else
      status = `Next: ${next.date === now.date ? "today" : formatDay(next.date, { weekday: "long" })} at ${s.start} with ${s.teacher}.`;
  }

  return (
    <section id="schedule" data-nav="schedule" aria-labelledby="schedule-title" className="grain frame bg-sage text-ink">
      <div className="wrap w-full">
        <div className="grid gap-x-[var(--col-gap)] gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="schedule-title" className="text-h2" data-reveal>
              This week at the shala
            </h2>
            <p className="mt-[min(2svh,18px)] max-w-[52ch] text-lead" data-reveal style={{ ["--d" as string]: 1 }}>
              Walk in, no booking needed. Arrive ten minutes early and pay at reception in IDR by cash, card or bank transfer.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:text-right" data-reveal style={{ ["--d" as string]: 2 }} aria-live="polite">
            <p className="label">Now in Bali</p>
            <p className="tabular text-[clamp(3.25rem,min(6vw,10svh),6.5rem)] font-light leading-none tracking-[-0.05em]">{now ? now.time : "WITA"}</p>
            <p className="mt-2 text-small font-medium">{beyond ? "The next schedule is coming soon." : status}</p>
          </div>
        </div>

        <div className="mt-[clamp(24px,min(3vw,4svh),44px)] flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-paper/45 py-2 pl-6 pr-2" data-reveal>
          <p className="min-w-0">
            <span className="label mr-3 text-sage-deep">This week&rsquo;s theme</span>
            <span className="font-medium">{theme ?? "Iyengar yoga"}</span>
          </p>
          <div className="flex items-center gap-2">
            <span className="label tabular mr-2 hidden sm:inline">Week of {formatDay(week, { day: "numeric", month: "short" })}</span>
            <button type="button" className="btn btn-paper btn-icon !min-h-[44px] !w-[44px]" onClick={() => setOffset((o) => o - 1)} disabled={offset <= 0} aria-label="Previous week">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" className="btn btn-ink btn-icon !min-h-[44px] !w-[44px]" onClick={() => setOffset((o) => o + 1)} disabled={week >= maxWeek} aria-label="Next week">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {beyond ? (
          <p className="mt-8 text-lead">
            This month&rsquo;s schedule is coming soon.{" "}
            <a className="link font-semibold" href={whatsappLink("Hello Desa Yogi, what are this week's class times?")} target="_blank" rel="noopener noreferrer">
              Message us on WhatsApp
            </a>{" "}
            for class times.
          </p>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.ol
              key={week}
              ref={row}
              aria-label={`Classes for the week of ${formatDay(week, { day: "numeric", month: "long" })}`}
              className="no-scrollbar -mx-[var(--gutter)] mt-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] pb-1 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {days.map((d) => {
                const day = schedule.days[d];
                const isToday = d === today;
                const past = d < today;
                return (
                  <li
                    key={d}
                    {...(isToday ? { "data-today": "" } : {})}
                    className={`flex w-[68vw] shrink-0 snap-start flex-col rounded-[var(--radius-card)] p-5 sm:w-[40vw] lg:w-auto lg:p-[min(2.2svh,20px)] ${
                      isToday ? "on-dark bg-ink text-paper" : "bg-paper/60"
                    } ${past ? "opacity-55" : ""}`}
                    aria-current={isToday ? "date" : undefined}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="label">{formatDay(d, { weekday: "long" })}</p>
                        <p className="tabular mt-1 flex items-baseline gap-2">
                          <span className="text-[clamp(2rem,min(2.6vw,4.6svh),2.75rem)] font-light leading-none tracking-[-0.05em]">{formatDay(d, { day: "numeric" })}</span>
                          <span className={`label ${isToday ? "text-paper/60" : "text-ink/55"}`}>{formatDay(d, { month: "short" })}</span>
                        </p>
                      </div>
                      {isToday && <span className="label rounded-full bg-sage px-3 py-1 text-ink">Today</span>}
                    </div>
                    {day && day.sessions.length > 0 ? (
                      <ul className="mt-2">
                        {day.sessions.map((s) => (
                          <SessionRow key={`${s.start}-${s.title}`} s={s} dark={isToday} />
                        ))}
                      </ul>
                    ) : (
                      <p className={`mt-6 text-small ${isToday ? "text-paper/70" : "text-ink/60"}`}>
                        {day?.closedNote === "TBD" ? "To be confirmed" : "No class"}
                      </p>
                    )}
                  </li>
                );
              })}
            </motion.ol>
          </AnimatePresence>
        )}

        <div className="mt-[min(2.6svh,24px)] flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-col gap-x-8 gap-y-2 text-small sm:flex-row sm:flex-wrap">
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
              More than 5 minutes late? We can&rsquo;t let you join.
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-olive" />
              Recorded classes: ask reception about the off-camera area.
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
              Sundays closed.
            </li>
          </ul>
          <Magnetic>
            <a
              href={whatsappLink("Hello Desa Yogi, we're a group of more than 5 and would like to join a class on ")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink"
            >
              Group of 5+? WhatsApp us
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
