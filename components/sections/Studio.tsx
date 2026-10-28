"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Lightbox, type Photo } from "@/components/Lightbox";
import { Magnetic } from "@/components/Magnetic";
import ropeWood from "@/assets/images/rope-wall-wood.jpg";
import bolsters from "@/assets/images/bolsters-and-mats.jpg";
import ropeWall from "@/assets/images/rope-wall-portraits.jpg";
import ganesha from "@/assets/images/ganesha-wall-art.jpg";
import props from "@/assets/images/prop-storage.jpg";
import laughing from "@/assets/images/student-restorative.jpg";
import community from "@/assets/images/community-group.jpg";
import entrance from "@/assets/images/studio-entrance.jpg";
import warrior from "@/assets/images/warrior-class.jpg";
import classProps from "@/assets/images/studio-class-props.jpg";
import seated from "@/assets/images/lisa-teaching.jpg";
import adjusting from "@/assets/images/teacher-adjusting.jpg";

gsap.registerPlugin(ScrollTrigger);

const photos: Photo[] = [
  { src: ropeWood, alt: "The rope wall and a wooden backbend bench beside a fern" },
  { src: bolsters, alt: "Folded mats, bolsters and a fern by the prop shelves" },
  { src: ganesha, alt: "Mural of Ganesha and a yogi on the studio wall outside" },
  { src: laughing, alt: "A student laughing between poses, sitting among bolsters" },
  { src: ropeWall, alt: "The long rope wall under framed photographs of B.K.S. Iyengar" },
  { src: props, alt: "Shelves of bolsters, blocks, folded blankets and chairs" },
  { src: community, alt: "The Desa Yogi community together in the studio" },
  { src: entrance, alt: "The entrance of the Desa Yogi Iyengar Yoga Shala in Ungasan" },
  { src: warrior, alt: "A class in Virabhadrasana I on sage mats" },
  { src: classProps, alt: "A full class practising a lunge with blocks and bolsters" },
  { src: seated, alt: "A teacher seated on her mat, seen past a student's shoulder" },
  { src: adjusting, alt: "A teacher adjusting a student in a standing pose" },
];

// Desktop mosaic: 12 columns, 2 rows, exactly one frame tall. The title takes the open cell.
const tiles = [
  { i: 0, cls: "lg:col-start-1 lg:col-span-3 lg:row-start-1 lg:row-span-2", pos: "62% 50%" },
  { i: 1, cls: "lg:col-start-4 lg:col-span-3 lg:row-start-1" },
  { i: 2, cls: "lg:col-start-11 lg:col-span-2 lg:row-start-1", pos: "42% 50%" },
  { i: 3, cls: "lg:col-start-4 lg:col-span-2 lg:row-start-2" },
  { i: 4, cls: "lg:col-start-6 lg:col-span-4 lg:row-start-2" },
  { i: 5, cls: "lg:col-start-10 lg:col-span-3 lg:row-start-2" },
];

export function Studio() {
  const [index, setIndex] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // The photographs drift slowly inside their tiles; the tiles themselves stay put.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", () => {
      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((layer, k) => {
        const amt = k % 2 ? 7 : -7;
        gsap.fromTo(layer, { yPercent: -amt }, { yPercent: amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="studio" data-nav="studio" aria-labelledby="studio-title" className="frame overflow-hidden bg-paper">
      <div
        ref={root}
        className="wrap grid w-full grid-cols-2 gap-[clamp(8px,1vw,16px)] lg:h-[var(--frame-inner)] lg:grid-cols-12 lg:grid-rows-2"
      >
        <div className="col-span-2 mb-6 flex flex-col items-start justify-center gap-[min(2.4svh,22px)] lg:col-span-4 lg:col-start-7 lg:row-start-1 lg:mb-0 lg:px-[clamp(8px,1.5vw,24px)]">
          <h2 id="studio-title" className="text-h2" data-reveal>
            Every prop you need
          </h2>
          <p className="max-w-[40ch] text-ink/80" data-reveal style={{ ["--d" as string]: 1 }}>
            Rope walls and the full set of Iyengar props: chairs, bolsters, blocks, belts and blankets. Mats and props are provided
            and cleaned regularly; members can use the shower.
          </p>
          <div data-reveal style={{ ["--d" as string]: 2 }}>
            <Magnetic>
              <button type="button" className="btn btn-ink" onClick={() => setIndex(0)}>
                Open the gallery · {photos.length}
              </button>
            </Magnetic>
          </div>
        </div>

        {tiles.map((t, k) => (
          <button
            key={t.i}
            type="button"
            onClick={() => setIndex(t.i)}
            className={`group relative overflow-hidden rounded-[var(--radius-card)] bg-sage-pale lg:aspect-auto lg:h-full ${t.cls} ${
              k === 0 || k === tiles.length - 1 ? "col-span-2 aspect-[4/3]" : "aspect-[4/5]"
            }`}
            aria-label={`Open photograph: ${photos[t.i].alt}`}
            data-reveal
            style={{ ["--d" as string]: k % 4 }}
          >
            <span data-depth className="absolute inset-x-0 -inset-y-[8%] block">
              <Image
                src={photos[t.i].src}
                alt=""
                fill
                sizes="(min-width: 1024px) 34vw, 50vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.06]"
                style={{ objectPosition: t.pos ?? "50% 50%" }}
              />
            </span>
            <span
              aria-hidden="true"
              className="label absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1.5 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              View
            </span>
          </button>
        ))}
      </div>
      <Lightbox photos={photos} index={index} setIndex={setIndex} />
    </section>
  );
}
