"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image, { type StaticImageData } from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import ropeWood from "@/assets/images/rope-wall-wood.jpg";
import guiding from "@/assets/images/kathy-guiding-student.jpg";
import restorative from "@/assets/images/student-restorative.jpg";
import props from "@/assets/images/prop-storage.jpg";
import community from "@/assets/images/community-group.jpg";

gsap.registerPlugin(ScrollTrigger);

type Shot = { img: StaticImageData; alt: string; word: string; pos?: string };
type Piece = string | number;

// The photographs the statement points at, in reading order.
const shots: Shot[] = [
  { img: ropeWood, alt: "The rope wall and a wooden bench", word: "Alignment", pos: "50% 55%" },
  { img: guiding, alt: "Kathy Cook guiding a student", word: "Precision", pos: "50% 30%" },
  { img: restorative, alt: "A student resting among bolsters", word: "Meditation in action", pos: "45% 45%" },
  { img: props, alt: "Shelves of props", word: "Props for every pose", pos: "50% 45%" },
  { img: community, alt: "The Desa Yogi community", word: "Every body", pos: "50% 40%" },
];

// From desayogi.com/about: alignment, precision, meditation in action; props make it accessible to all.
// Numbers mark where each photograph sits in the sentence.
const statement: Piece[] = [
  "Iyengar yoga is alignment",
  0,
  ", precision",
  1,
  " and meditation in action",
  2,
  ". With blocks, belts, blankets and the rope wall",
  3,
  " it opens to every body",
  4,
  ", whatever your age or condition.",
];

const facts = [
  { value: "30+", unit: "years", note: "of practice and teaching behind lead teacher Kathy Cook" },
  { value: "3–5", unit: "years", note: "of rigorous training before a certified Iyengar teacher teaches" },
  { value: "150+", unit: "videos", note: "free practice and teaching videos on our YouTube channel" },
  { value: "2008", unit: "", note: "the year Kathy began teaching here in Bali" },
];

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
      // progress at which each photograph's pill is half lit (each word fades over 0.5s, 0.08s apart)
      const total = 0.5 + 0.08 * (words.length - 1);
      const marks = words.flatMap((w, i) => (w.dataset.shot ? [(0.08 * i + 0.25) / total] : []));
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          // fully lit just before the section reaches the header, so a nav landing never shows dim words
          scrollTrigger: {
            trigger: el.closest("section"),
            start: "top 85%",
            end: () => `top ${(document.querySelector("header")?.offsetHeight ?? 68) + 24}px`,
            scrub: 0.4,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.max(0, marks.findLastIndex((m) => m <= self.progress))),
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="about" data-nav="about" aria-labelledby="about-title" className="frame bg-paper">
      <div className="wrap grid w-full gap-x-[var(--col-gap)] gap-y-12 lg:grid-cols-12">
        <h2 id="about-title" className="sr-only">
          What is Iyengar yoga
        </h2>

        <div className="flex flex-col gap-[clamp(28px,4svh,44px)] lg:col-span-9 lg:h-[var(--frame-inner)]">
          {/* the sentence's photographs at full size; the one being read opens wide */}
          <ul className="flex h-[min(58vw,340px)] gap-[clamp(6px,0.7vw,12px)] lg:h-auto lg:min-h-[110px] lg:flex-1" data-reveal>
            {shots.map((s, i) => (
              <li
                key={s.word}
                onPointerEnter={() => setActive(i)}
                data-active={i === active || undefined}
                className="group relative min-w-0 basis-0 overflow-hidden rounded-[var(--radius-card)] bg-sage-pale transition-[flex-grow] duration-[900ms] ease-[var(--ease-out)]"
                style={{ flexGrow: i === active ? 4.2 : 1 }}
              >
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 42vw, 70vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] group-data-[active]:scale-[1.03]"
                  style={{ objectPosition: s.pos }}
                />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-forest/55 to-transparent" />
                <span
                  aria-hidden="true"
                  className="label absolute bottom-[clamp(10px,1.4svh,16px)] left-[clamp(10px,1.1vw,18px)] whitespace-nowrap text-paper opacity-0 transition-opacity duration-500 group-data-[active]:opacity-100 group-data-[active]:delay-300 max-sm:hidden"
                >
                  {s.word}
                </span>
              </li>
            ))}
          </ul>

          <p
            ref={ref}
            className="text-[clamp(1.9rem,min(4vw,6.6svh),4.4rem)] font-light leading-[1.1] tracking-[-0.035em]"
          >
            {statement.map((piece, i) =>
              typeof piece === "string" ? (
                <Fragment key={i}>
                  {piece.split(/(\s+)/).map((w, j) =>
                    /^\s+$/.test(w) ? (
                      w
                    ) : (
                      <span key={j} data-w>
                        {w}
                      </span>
                    ),
                  )}
                </Fragment>
              ) : (
                <span
                  key={i}
                  data-w
                  data-shot={piece}
                  aria-hidden="true"
                  onPointerEnter={() => setActive(piece)}
                  className={`relative mx-[0.12em] inline-block h-[0.78em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-full bg-sage-pale align-baseline transition-shadow duration-500 ${
                    piece === active ? "shadow-[0_0_0_2px_var(--color-paper),0_0_0_4px_var(--color-sage-deep)]" : ""
                  }`}
                >
                  <Image src={shots[piece].img} alt="" fill sizes="140px" className="object-cover" style={{ objectPosition: shots[piece].pos }} />
                </span>
              ),
            )}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-[var(--col-gap)] gap-y-8 lg:col-span-3 lg:flex lg:h-[var(--frame-inner)] lg:flex-col lg:justify-between lg:gap-y-0">
          {facts.map((f, i) => (
            <div key={f.note} className="relative pt-4" data-reveal style={{ ["--d" as string]: i }}>
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-ink/15" />
              <span aria-hidden="true" className="absolute left-0 top-[-3px] size-[7px] rounded-full bg-sage-deep" />
              <dt className="tabular flex items-baseline gap-2">
                <span className="text-[clamp(2.25rem,min(3.2vw,5.6svh),3.5rem)] font-light leading-none tracking-[-0.045em]">{f.value}</span>
                {f.unit && <span className="label text-muted">{f.unit}</span>}
              </dt>
              <dd className="mt-2 max-w-[30ch] text-small text-muted">{f.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
