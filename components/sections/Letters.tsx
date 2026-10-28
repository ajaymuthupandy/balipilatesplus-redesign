"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { contact } from "@/lib/site";
import thom from "@/assets/students/thom.jpg";
import sandi from "@/assets/students/sandi.jpg";
import boryan from "@/assets/students/boryan.jpg";
import kathryn from "@/assets/students/kathryn.jpg";
import linda from "@/assets/students/linda.jpg";
import robin from "@/assets/students/robin.jpg";

// Student words as published on desayogi.com, shortened; every cut is marked with an ellipsis.
const letters: { name: string; place: string; photo: StaticImageData; text: string }[] = [
  {
    name: "Thom N",
    place: "Melbourne, Australia",
    photo: thom,
    text: "After suffering debilitating and chronic back pain, 6 years ago I was introduced to Kathy in her teaching. Through her meticulous and precise approach to form, alignment, and breath, I found a teacher for not only my yoga practice but for everyday life. … Her generosity and compassion are infectious within the classroom.",
  },
  {
    name: "Sandi",
    place: "Netherlands",
    photo: sandi,
    text: "… When I had a neck hernia, and I had severe pain, Kathy was the only one I trusted to take yoga with, to correct me. She increased my awareness of my posture, and how to increase the flow of energy in the neck area. … Whenever I am in Bali, I will always go back to her and take her classes.",
  },
  {
    name: "Boryan",
    place: "New York City",
    photo: boryan,
    text: "I had tried many different types of yoga prior to meeting Kathy. And I always got injured and disillusioned! And then she introduced me to Iyengar and my life changed. My body changed. It became more agile, more strong, more flexible. … And she’s patient!",
  },
  {
    name: "Kathryn B",
    place: "Kings Beach, Australia",
    photo: kathryn,
    text: "Kathy’s teaching is grounded on astute observation, clear instruction and demonstrations, positive encouragement and meaningful adjustments. … Kathy teaches with joy, humour and passion.",
  },
  {
    name: "Linda S",
    place: "Bali, Indonesia",
    photo: linda,
    text: "… Kathy gives very precise and clear instructions so that I know if I’m doing the asanas or the poses correctly. By the end of the class, I’m feeling amazing.",
  },
  {
    name: "Robin",
    place: "Ireland",
    photo: robin,
    text: "I’ve been doing yoga with Kathy for seven years. She’s a fantastic yoga teacher, and I would say the best Iyengar teacher I’ve ever had.",
  },
];

const tilt = [-2.2, 1.6, -0.8];

/** A small deck of letters: the top card leaves, the next one rises. */
export function Letters() {
  const [top, setTop] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const n = letters.length;
  const go = (d: number) => {
    setDir(d);
    setTop((t) => (t + d + n) % n);
  };

  return (
    <section id="letters" data-nav="teachers" aria-labelledby="letters-title" className="grain frame overflow-hidden bg-sand">
      <div className="wrap grid w-full items-center gap-x-[var(--col-gap)] gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="letters-title" className="text-h2" data-reveal>
            Love from students
          </h2>
          <p className="mt-5 max-w-[34ch] text-ink/80" data-reveal style={{ ["--d" as string]: 1 }}>
            Rated <strong className="font-semibold text-ink">Excellent</strong> across 163 Google reviews.{" "}
            <a href={contact.maps} target="_blank" rel="noopener noreferrer" className="link">
              Read them on Google
            </a>
          </p>
          <div className="mt-8 flex items-center gap-3" data-reveal style={{ ["--d" as string]: 2 }}>
            <button type="button" onClick={() => go(-1)} className="btn btn-ghost btn-icon" aria-label="Previous letter">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => go(1)} className="btn btn-ink btn-icon" aria-label="Next letter">
              <span aria-hidden="true">→</span>
            </button>
            <p className="label tabular ml-3 text-ink/70" aria-live="polite">
              {top + 1} / {n}
            </p>
          </div>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6" data-reveal style={{ ["--d" as string]: 1 }}>
          <div className="relative mx-auto h-[min(30rem,118vw)] max-w-[40rem] sm:h-[26rem] lg:h-[min(28rem,62svh)]">
            {/* the two cards waiting underneath */}
            {[2, 1].map((depth) => {
              const l = letters[(top + depth) % n];
              return (
                <div
                  key={`under-${depth}`}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[var(--radius-card)] bg-paper/70 transition-transform duration-700 ease-[var(--ease-out)]"
                  style={{ transform: `translate(${depth * 14}px, ${depth * 12}px) rotate(${tilt[depth]}deg)` }}
                >
                  <span className="sr-only">{l.name}</span>
                </div>
              );
            })}
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.article
                key={top}
                custom={dir}
                aria-roledescription="letter"
                className="absolute inset-0 flex cursor-grab flex-col justify-between rounded-[var(--radius-card)] bg-paper p-[clamp(22px,3vw,40px)] active:cursor-grabbing"
                style={{ rotate: tilt[0] }}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, rotate: tilt[1] }}
                animate={{ opacity: 1, y: 0, x: 0, rotate: tilt[0] }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -260, rotate: dir * -10, transition: { duration: 0.45 } }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
              >
                <span aria-hidden="true" className="text-[4.5rem] font-light leading-[0.5] text-sage">
                  &ldquo;
                </span>
                <p className="text-[clamp(1.125rem,1.7vw,1.5rem)] font-light leading-[1.45] tracking-[-0.01em]">{letters[top].text}</p>
                <footer className="flex items-center gap-4">
                  <Image src={letters[top].photo} alt="" width={52} height={52} className="size-13 rounded-full object-cover" />
                  <span>
                    <span className="block font-semibold">{letters[top].name}</span>
                    <span className="block text-small text-muted">{letters[top].place}</span>
                  </span>
                </footer>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
