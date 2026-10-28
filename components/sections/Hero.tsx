import { HeroMotion } from "@/components/HeroMotion";
import { HeroReel } from "@/components/HeroReel";
import { Magnetic } from "@/components/Magnetic";
import { NextClassPopup } from "@/components/NextClassPopup";
import { links } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" data-nav="" aria-labelledby="hero-title" className="on-dark relative h-[100svh] min-h-[640px] bg-paper text-paper">
      <HeroMotion>
        <HeroReel />
        {/* scrims under the captions and the buttons only */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 z-[3] h-[26%] bg-gradient-to-b from-forest/55 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[3] h-[38%] bg-gradient-to-t from-forest/80 via-forest/30 to-transparent" />
      </HeroMotion>

      <div data-hero-content className="wrap relative z-10 flex h-full flex-col justify-end pb-[clamp(20px,3.4vw,48px)] pt-[calc(var(--header-h)+24px)]">
        {/* the photographs carry the hero; the title stays for screen readers and search */}
        <h1 id="hero-title" className="sr-only">
          Iyengar yoga in Bali &amp; online
        </h1>
        <div className="flex flex-wrap items-center justify-start gap-3" data-reveal style={{ ["--d" as string]: 4 }}>
          <Magnetic>
            <a href="#schedule" className="btn btn-sage">
              This week&rsquo;s classes
            </a>
          </Magnetic>
          <a href={links.liveClasses} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-paper">
            Live online
          </a>
        </div>
      </div>

      {/* outside the scroll-faded content, so its fixed position holds to the viewport */}
      <NextClassPopup />
    </section>
  );
}
