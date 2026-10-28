"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import bks from "@/assets/images/bks-iyengar.jpg";
import kathyGuiding from "@/assets/images/kathy-guiding-trikonasana.jpg";
import props from "@/assets/images/prop-storage.jpg";
import inversion from "@/assets/images/kathy-inversion-assist.jpg";
import adjusting from "@/assets/images/teacher-adjusting.jpg";
import warrior from "@/assets/images/warrior-class.jpg";
import ropeForward from "@/assets/images/rope-forward-extension.jpg";

gsap.registerPlugin(ScrollTrigger);

type Panel = { title: string; body?: string; list?: string[]; img: StaticImageData; alt: string; pos?: string };

// Content from desayogi.com (home and about pages).
const panels: Panel[] = [
  {
    title: "Alignment",
    body: "Developed by B.K.S. Iyengar, the method works through alignment and precision in every pose to build balance, flexibility, strength and stamina.",
    img: kathyGuiding,
    alt: "Kathy Cook guiding a student into Utthita Trikonasana",
    pos: "50% 30%",
  },
  {
    title: "Props",
    body: "Blocks, belts, blankets, chairs and the rope wall adapt each pose to your needs, help prevent injury, isolate muscle groups and let you stay in an asana for longer.",
    img: props,
    alt: "Shelves of bolsters, blocks, folded blankets and chairs",
  },
  {
    title: "Healing",
    body: "Iyengar yoga develops the muscles around the joints, which makes it very well adapted for preventing and healing injuries.",
    img: inversion,
    alt: "Kathy Cook assisting a student in a supported inversion",
    pos: "50% 35%",
  },
  {
    title: "Certified teachers",
    body: "Certified Iyengar teachers follow the syllabus and standards set by B.K.S. Iyengar, with three to five years of rigorous training before they teach others.",
    img: adjusting,
    alt: "A teacher adjusting a student in a standing pose",
    pos: "50% 30%",
  },
  {
    title: "A regular practice",
    list: [
      "Strength, flexibility and joint mobility",
      "Mental clarity",
      "Less stress and anxiety",
      "Reset and restore body and mind",
      "A deep state of relaxation",
    ],
    img: warrior,
    alt: "A class in Virabhadrasana I on sage mats",
    pos: "50% 25%",
  },
  {
    title: "Consistency",
    body: "Progress is not measured by how far we can stretch. It is found in the small discoveries we make each time we return to the mat.",
    img: ropeForward,
    alt: "A student in a standing forward extension at the rope wall",
    pos: "50% 40%",
  },
];

export function Method() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: s,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      tl.to(t, { x: () => -distance(), ease: "none" }, 0);
      if (bar.current) tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      // images inside the panels drift against the travel for depth
      t.querySelectorAll<HTMLElement>("[data-depth]").forEach((img) => {
        tl.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: "none" }, 0);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      id="method"
      data-nav="about"
      aria-labelledby="method-title"
      className="on-dark grain relative overflow-hidden bg-forest text-paper lg:h-[100svh]"
    >
      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-[clamp(20px,3.2vw,56px)] overflow-x-auto px-[var(--gutter)] py-[var(--section-y)] lg:h-full lg:snap-none lg:items-center lg:overflow-visible lg:py-0 lg:pt-[var(--header-h)] lg:motion-reduce:overflow-x-auto"
      >
        {/* Opening panel */}
        <div className="flex w-[84vw] shrink-0 snap-start flex-col justify-between gap-10 sm:w-[60vw] lg:h-[74svh] lg:w-[38vw]">
          <h2 id="method-title" className="text-display">
            The Iyengar method
          </h2>
          <figure>
            <blockquote className="max-w-[24ch] text-[clamp(1.375rem,2vw,2rem)] font-light leading-[1.25] tracking-[-0.02em]">
              <p>&ldquo;The practice of yoga is to remove the weeds from the body so that the garden can grow.&rdquo;</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <Image src={bks} alt="" width={56} height={56} className="size-14 rounded-full object-cover grayscale" />
              <span className="label text-paper/80">B.K.S. Iyengar</span>
            </figcaption>
          </figure>
          <p className="label hidden items-center gap-3 text-sage lg:flex">
            Keep scrolling <span aria-hidden="true">→</span>
          </p>
        </div>

        {panels.map((p, i) => {
          const imageFirst = i % 2 === 0;
          return (
            <article
              key={p.title}
              className={`flex w-[78vw] shrink-0 snap-start gap-6 sm:w-[46vw] lg:h-[74svh] lg:w-[clamp(320px,27vw,460px)] ${
                imageFirst ? "flex-col" : "flex-col lg:flex-col-reverse"
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] bg-forest-2 lg:aspect-auto lg:min-h-0 lg:flex-1">
                <div data-depth className="absolute -inset-x-[8%] inset-y-0">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 80vw"
                    placeholder="blur"
                    className="object-cover"
                    style={{ objectPosition: p.pos ?? "50% 50%" }}
                  />
                </div>
              </div>
              <div className="shrink-0">
                <h3 className="text-h3">{p.title}</h3>
                {p.body && <p className="mt-3 max-w-[38ch] text-paper/80">{p.body}</p>}
                {p.list && (
                  <ul className="mt-3 space-y-1 text-paper/85">
                    {p.list.map((li) => (
                      <li key={li} className="flex items-center gap-3">
                        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-sage" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          );
        })}
        <div aria-hidden="true" className="w-px shrink-0 lg:w-[4vw]" />
      </div>

      {/* travel progress, desktop only */}
      <div aria-hidden="true" className="absolute inset-x-[var(--gutter)] bottom-8 hidden h-px bg-paper/15 lg:block">
        <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-sage" />
      </div>
    </section>
  );
}
