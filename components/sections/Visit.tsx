import Image from "next/image";
import { BaliClock } from "@/components/BaliClock";
import { EnquiryDrawer } from "@/components/EnquiryDrawer";
import { Drift } from "@/components/Drift";
import { contact, hours, links } from "@/lib/site";
import entrance from "@/assets/images/studio-entrance.jpg";

// Bali and Nusa Penida, simplified from the BAKOSURTANAL 1:250,000 base map
// (peta-indonesia-geojson). The dot is the studio's published coordinates.
const BALI =
  "M235.5 210.4 L231.2 218.0 L247.4 230.5 L228.3 244.8 L203.7 241.3 L204.4 234.2 L225.5 224.4 L227.1 206.1 L219.3 190.7 L206.7 182.2 L198.1 168.1 L156.8 133.0 L119.0 115.1 L93.3 109.3 L67.5 113.1 L52.1 107.4 L36.3 91.7 L13.5 56.6 L8.4 41.4 L11.3 19.1 L26.0 19.0 L40.6 32.4 L54.1 25.9 L86.7 34.3 L102.1 41.1 L134.5 49.5 L177.0 43.1 L211.7 14.8 L231.0 8.7 L278.1 24.3 L312.0 39.7 L345.2 61.0 L365.8 87.5 L385.8 97.3 L390.0 110.2 L379.4 123.9 L368.6 128.8 L358.4 142.3 L338.7 140.6 L325.6 154.9 L310.1 160.8 L284.4 164.1 L256.0 187.3 L254.9 201.9 Z M362.6 222.7 L352.1 236.1 L321.5 220.8 L309.7 207.3 L322.6 192.3 L345.4 192.0 L362.6 215.6 Z";

export function Visit() {
  return (
    <section id="visit" data-nav="visit" aria-labelledby="visit-title" className="grain frame bg-sage-pale">
      <div className="wrap grid w-full lg:items-center gap-x-[var(--col-gap)] gap-y-10 lg:grid-cols-12">
        {/* Photograph with the map card set into its corner */}
        <figure className="relative lg:col-span-6 xl:col-span-7" data-reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-sage sm:aspect-[4/3] lg:aspect-auto lg:h-[var(--frame-inner)]">
            <Drift amount={8}>
              <Image
                src={entrance}
                alt="The Desa Yogi Iyengar Yoga Shala sign above the studio entrance and steps"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                placeholder="blur"
                className="object-cover object-[45%_45%]"
              />
            </Drift>
          </div>
          <a
            href={contact.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="group absolute bottom-3 right-3 w-[min(58%,300px,40svh)] rounded-[18px] bg-sage p-4 text-ink transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1 sm:bottom-5 sm:right-5"
            aria-label="Open Desa Yogi in Google Maps"
          >
            <svg viewBox="0 0 400 261" className="w-full" role="img" aria-label="Map of Bali with Desa Yogi marked in Ungasan, on the southern Bukit peninsula">
              <path d={BALI} fill="var(--color-paper)" stroke="var(--color-paper)" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="223.2" cy="235.4" r="16" fill="var(--color-ink)" opacity="0.18">
                <animate attributeName="r" values="8;22;8" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="223.2" cy="235.4" r="7" fill="var(--color-ink)" />
            </svg>
            <span className="label mt-3 flex items-center justify-between">
              Get directions <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </a>
        </figure>

        <div className="flex flex-col gap-[min(3.2svh,30px)] lg:col-span-6 lg:pl-[clamp(0px,2vw,32px)] xl:col-span-5">
          <div>
            <h2 id="visit-title" className="text-h2" data-reveal>
              Find us in Ungasan
            </h2>
            <address className="mt-[min(2.4svh,20px)] text-lead not-italic" data-reveal style={{ ["--d" as string]: 1 }}>
              Desa Yogi Iyengar Yoga Shala
              <br />
              {contact.street}, {contact.locality}
              <br />
              {contact.region} {contact.postalCode}
            </address>
          </div>

          <dl className="rounded-[var(--radius-card)] bg-paper/60 p-5" data-reveal style={{ ["--d" as string]: 2 }}>
            {hours.map((h) => (
              <div key={h.days} className="flex items-baseline justify-between gap-4 py-1">
                <dt className="text-ink/75">{h.days}</dt>
                <dd className="tabular font-semibold">{h.time}</dd>
              </div>
            ))}
            <div className="mt-2 flex items-baseline justify-between gap-4 pt-3 shadow-[inset_0_1px_0_rgba(30,43,40,0.12)]">
              <dt className="text-ink/75">Bali time</dt>
              <dd className="font-semibold">
                <BaliClock />
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 3 }}>
            <EnquiryDrawer />
            <a href={contact.maps} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Directions
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-1" data-reveal style={{ ["--d" as string]: 4 }}>
            <li>
              <a className="link" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="link" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </li>
            <li>
              <a className="link" href={links.instagram} target="_blank" rel="noopener noreferrer">
                @desa_yogi_bali
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
