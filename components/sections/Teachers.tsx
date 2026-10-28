"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import kathy from "@/assets/images/kathy-trikonasana.jpg";
import rany from "@/assets/images/rany-fetrix.jpg";
import lisa from "@/assets/images/lisa-mcknight.jpg";

type Teacher = {
  name: string;
  role: string;
  photo: StaticImageData;
  alt: string;
  pos: string;
  bio: string;
  facts: { k: string; v: string }[];
};

// Condensed from desayogi.com/about. Nothing added.
const teachers: Teacher[] = [
  {
    name: "Kathy Cook",
    role: "Senior Iyengar Yoga Teacher & Assessor · Lead instructor",
    photo: kathy,
    alt: "Kathy Cook in Utthita Trikonasana in front of the rope wall",
    pos: "45% 35%",
    bio: "Kathy began studying yoga in California in the mid-1990s with Iyengar teacher Tony Briggs, then trained with senior Iyengar teachers in Hong Kong, where she co-founded the Hong Kong Yoga Association and made regular study trips to RIMYI in Pune. Since moving to Bali in 2008 she has taught across Hong Kong, Vietnam, Singapore and Malaysia.",
    facts: [
      { k: "30+ years", v: "practising and teaching" },
      { k: "Assessor", v: "SE & E Asia Iyengar Yoga Assessment Board" },
      { k: "150+", v: "free videos on YouTube" },
    ],
  },
  {
    name: "Rany Fetrix",
    role: "Certified Iyengar teacher · Secretary of BKSI Yoga Bali Indonesia",
    photo: rany,
    alt: "Rany Fetrix holding a yoga belt in front of the rope wall",
    pos: "50% 30%",
    bio: "Rany began her Iyengar journey under Rita Kosasih and was certified in 2013, guided by senior teacher Olop Arpipi. She founded C Studio Jakarta in 2017, studied in Pune in 2018 with Geeta S. Iyengar, Prashant Iyengar and Abhijata Iyengar, and continues advanced study under Olop Arpipi and Abhijata Iyengar.",
    facts: [
      { k: "2013", v: "Iyengar certification" },
      { k: "2017", v: "founded C Studio Jakarta" },
      { k: "RIMYI", v: "studied in Pune, 2018" },
    ],
  },
  {
    name: "Lisa McKnight",
    role: "Level I Certified Iyengar Yoga Teacher",
    photo: lisa,
    alt: "Lisa McKnight smiling in front of the rope wall",
    pos: "36% 30%",
    bio: "Known for a fun, uplifting and encouraging style, Lisa found her home in Iyengar yoga in 2001. She ran her own studio in Australia, has taught across Nepal, India, the Philippines and Bali, makes regular study trips to Pune, and continues her Level II mentorship with Kathy Cook and Nanda Kumar.",
    facts: [
      { k: "2001", v: "found Iyengar yoga" },
      { k: "Since 2013", v: "study trips to Pune" },
      { k: "Level II", v: "mentorship in progress" },
    ],
  },
];

export function Teachers() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = teachers[index];

  function onKey(e: React.KeyboardEvent, i: number) {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % teachers.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + teachers.length) % teachers.length;
    else return;
    e.preventDefault();
    setIndex(n);
    tabs.current[n]?.focus();
  }

  return (
    <section id="teachers" data-nav="teachers" aria-labelledby="teachers-title" className="frame bg-paper">
      <div className="wrap grid w-full gap-x-[var(--col-gap)] gap-y-10 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-7 lg:h-[var(--frame-inner)] lg:justify-between">
          <div>
            <h2 id="teachers-title" className="text-h3 text-muted" data-reveal>
              Three teachers, one lineage
            </h2>
            <div role="tablist" aria-label="Choose a teacher" aria-orientation="vertical" className="mt-[min(2.4svh,20px)] flex flex-col" data-reveal style={{ ["--d" as string]: 1 }}>
              {teachers.map((x, i) => {
                const on = i === index;
                return (
                  <button
                    key={x.name}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    role="tab"
                    id={`teacher-tab-${i}`}
                    aria-selected={on}
                    aria-controls="teacher-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setIndex(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`group flex items-center gap-4 py-[0.04em] text-left text-[clamp(2.3rem,min(5.2vw,8.8svh),5.25rem)] font-light leading-[1.04] tracking-[-0.045em] transition-colors duration-500 ${
                      on ? "text-ink" : "text-ink/25 hover:text-ink/55"
                    }`}
                  >
                    {x.name}
                    <span aria-hidden="true" className={`size-3 shrink-0 rounded-full bg-sage-deep transition-transform duration-500 ${on ? "scale-100" : "scale-0"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          <div id="teacher-panel" role="tabpanel" aria-labelledby={`teacher-tab-${index}`} className="mt-8 min-h-[15rem] lg:mt-6 lg:min-h-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={t.name}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="label text-sage-deep">{t.role}</p>
                <p className="mt-3 max-w-[62ch] text-ink/85">{t.bio}</p>
                <dl className="mt-[min(3svh,28px)] flex flex-wrap gap-x-10 gap-y-3">
                  {t.facts.map((f) => (
                    <div key={f.k}>
                      <dt className="text-h3">{f.k}</dt>
                      <dd className="text-small text-muted">{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Portrait, crossfading, as tall as the frame */}
        <div className="lg:col-span-5" data-reveal style={{ ["--d" as string]: 2 }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-sage-pale lg:aspect-auto lg:h-[var(--frame-inner)]">
            {teachers.map((x, i) => (
              <Image
                key={x.name}
                src={x.photo}
                alt={i === index ? x.alt : ""}
                aria-hidden={i !== index}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                className={`object-cover transition-[opacity,transform] duration-[900ms] ease-[var(--ease-out)] ${i === index ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"}`}
                style={{ objectPosition: x.pos }}
              />
            ))}
            <span className="label absolute bottom-4 left-4 rounded-full bg-paper/90 px-4 py-2 text-ink">{t.name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
