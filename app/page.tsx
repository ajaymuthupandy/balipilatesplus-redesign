import { cacheLife } from "next/cache";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Letters } from "@/components/sections/Letters";
import { Method } from "@/components/sections/Method";
import { Online } from "@/components/sections/Online";
import { Pricing } from "@/components/sections/Pricing";
import { Schedule } from "@/components/sections/Schedule";
import { Studio } from "@/components/sections/Studio";
import { Teachers } from "@/components/sections/Teachers";
import { Visit } from "@/components/sections/Visit";
import { baliNow } from "@/lib/schedule";

/**
 * The Bali date the static page is rendered with, refreshed every hour.
 * The browser replaces it with the live date as soon as the page runs.
 */
async function renderedDate() {
  "use cache";
  cacheLife("hours");
  return baliNow().date;
}

export default async function Home() {
  const today = await renderedDate();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Method />
        <Teachers />
        <Letters />
        <Schedule initialDate={today} />
        <Studio />
        <Pricing initialDate={today} />
        <Online />
        <Faq />
        <Visit />
      </main>
      <SiteFooter />
      <RevealObserver />
    </>
  );
}
