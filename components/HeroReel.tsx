"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import ropeClass from "@/assets/images/rope-wall-class.jpg";
import guidingTri from "@/assets/images/kathy-guiding-trikonasana.jpg";
import bolsters from "@/assets/images/bolsters-and-mats.jpg";
import warrior from "@/assets/images/warrior-class.jpg";
import inversion from "@/assets/images/kathy-inversion-assist.jpg";
import classProps from "@/assets/images/studio-class-props.jpg";
import adjusting from "@/assets/images/teacher-adjusting.jpg";
import ropeForward from "@/assets/images/rope-forward-extension.jpg";
import guiding from "@/assets/images/kathy-guiding-student.jpg";

type Shot = { src: StaticImageData; caption: string; pos?: string };

// One column per breakpoint step (phones show the first, tablets two, desktops three).
// Only photographs at least 1150px tall: each panel shows them at or below their own size.
const columns: Shot[][] = [
  [
    { src: ropeClass, caption: "The rope wall", pos: "50% 30%" },
    { src: guidingTri, caption: "Trikonasana, guided", pos: "50% 35%" },
    { src: bolsters, caption: "Every prop provided", pos: "50% 50%" },
  ],
  [
    { src: warrior, caption: "Virabhadrasana I", pos: "50% 30%" },
    { src: inversion, caption: "Supported inversion", pos: "50% 35%" },
    { src: classProps, caption: "A full class", pos: "50% 55%" },
  ],
  [
    { src: adjusting, caption: "Hands-on adjustment", pos: "50% 30%" },
    { src: ropeForward, caption: "Forward extension", pos: "50% 40%" },
    { src: guiding, caption: "One-to-one attention", pos: "50% 30%" },
  ],
];

const HOLD = 6500;

// The panel layer is 115% of the viewport tall (see HeroMotion), so a photo's rendered
// width follows the viewport height; ask for whichever of width or height needs more pixels.
function sizesFor({ width, height }: StaticImageData) {
  const vh = Math.ceil((115 * width) / height);
  return `(min-width: 1024px) max(35vw, ${vh}vh), (min-width: 768px) max(51vw, ${vh}vh), max(100vw, ${vh}vh)`;
}

/**
 * The hero's photographs as a triptych. Every few seconds each panel's next photograph
 * rises over the last, one panel a beat after the other; the outgoing one lifts and dims.
 */
export function HeroReel() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [rest, setRest] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // later photographs load once the page has settled
    const t = window.setTimeout(() => setRest(true), 1800);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const id = window.setInterval(() => {
      if (visible && !document.hidden) setStep((s) => s + 1);
    }, HOLD);

    return () => {
      window.clearTimeout(t);
      window.clearInterval(id);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-hero-img
      role="img"
      aria-label="Students and teachers practising Iyengar yoga with the rope wall, chairs and props at Desa Yogi, Bali"
      className="absolute inset-0 grid grid-cols-1 gap-[3px] md:grid-cols-2 lg:grid-cols-3"
    >
      {columns.map((shots, c) => {
        const cur = step % shots.length;
        const prev = step === 0 ? -1 : (step - 1) % shots.length;
        return (
          <div key={c} className={`relative overflow-hidden bg-forest ${c === 1 ? "max-md:hidden" : c === 2 ? "max-lg:hidden" : ""}`}>
            {shots.map((s, i) =>
              i === 0 || rest ? (
                <div
                  key={i}
                  className="reel-shot absolute inset-0"
                  data-state={i === cur ? "in" : i === prev ? "out" : "off"}
                  style={{ ["--c" as string]: c }}
                >
                  <Image
                    src={s.src}
                    alt=""
                    fill
                    sizes={sizesFor(s.src)}
                    placeholder="blur"
                    // clipped panels never count as on screen, so lazy loading would wait until their turn
                    loading={i === 0 && c > 0 ? "lazy" : "eager"}
                    fetchPriority={i === 0 && c === 0 ? "high" : "auto"}
                    className="object-cover"
                    style={{ objectPosition: s.pos }}
                  />
                </div>
              ) : null,
            )}
            <span
              key={cur}
              aria-hidden="true"
              className="reel-caption label absolute left-[calc(var(--gutter)+2vw)] lg:left-[calc(var(--gutter)+1vw)] top-[calc(var(--header-h)+clamp(10px,2svh,22px))] z-10 flex items-center gap-2 text-paper/85"
              style={{ ["--c" as string]: c }}
            >
              <span className="size-[5px] rounded-full bg-sage" />
              {shots[cur].caption}
            </span>
          </div>
        );
      })}
    </div>
  );
}
