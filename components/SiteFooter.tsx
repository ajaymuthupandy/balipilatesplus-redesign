import Image from "next/image";
import { Drift } from "@/components/Drift";
import { Magnetic } from "@/components/Magnetic";
import { contact, links } from "@/lib/site";
import garlands from "@/assets/images/graduation-garlands.jpg";

const columns = [
  {
    title: "Studio",
    items: [
      { label: "Schedule", href: "#schedule" },
      { label: "Prices", href: "#pricing" },
      { label: "Questions", href: "#faq" },
      { label: "Visit", href: "#visit" },
    ],
  },
  {
    title: "Online",
    items: [
      { label: "Live classes", href: links.liveClasses },
      { label: "All programs", href: links.podia },
      { label: "Manage bookings", href: links.manageBookings },
    ],
  },
  {
    title: "Follow",
    items: [
      { label: "Instagram", href: links.instagram },
      { label: "YouTube", href: links.youtube },
      { label: "Facebook", href: links.facebook },
      { label: "Blog", href: links.blog },
    ],
  },
];

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** The closing invitation and the footer share one dark field, sized to one frame on laptops and desktops. */
export function SiteFooter() {
  return (
    <footer className="on-dark grain overflow-hidden bg-forest-2 text-paper lg:flex lg:min-h-[var(--frame-h)] lg:flex-col">
      <section
        aria-labelledby="closing-title"
        className="wrap grid w-full gap-x-[var(--col-gap)] gap-y-12 pb-12 pt-[var(--section-y)] lg:flex-1 lg:grid-cols-12 lg:pb-[min(3svh,32px)] lg:pt-[var(--frame-pad)]"
      >
        <div className="self-center lg:col-span-6 xl:col-span-5">
          <h2 id="closing-title" className="text-[clamp(3rem,min(8.4vw,12.5svh),9.5rem)] font-light xl:text-[clamp(3rem,min(6.8vw,12.5svh),9.5rem)] leading-[0.92] tracking-[-0.045em]">
            <span data-line>
              <span>See you</span>
            </span>
            <span data-line style={{ ["--d" as string]: 1 }}>
              <span>on the mat</span>
            </span>
          </h2>
          <p className="mt-[min(3svh,28px)] max-w-[44ch] text-lead text-paper/80" data-reveal style={{ ["--d" as string]: 2 }}>
            Walk in to any regular class, at any level, with every prop provided. Or join Kathy and Lisa live from home.
          </p>
          <div className="mt-[min(3svh,28px)] flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 3 }}>
            <Magnetic>
              <a href="#schedule" className="btn btn-sage !px-8">
                This week&rsquo;s classes
              </a>
            </Magnetic>
            <a href={links.liveClasses} {...external(links.liveClasses)} className="btn btn-ghost">
              Live online
            </a>
          </div>
        </div>

        {/* the whole graduating group under a wide, low arch, with a slowly turning ring of words */}
        <div className="relative lg:col-span-6 xl:col-span-7" data-reveal style={{ ["--d" as string]: 2 }}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[50%_50%_var(--radius-card)_var(--radius-card)/30%_30%_var(--radius-card)_var(--radius-card)] bg-forest sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[240px]">
            <Drift amount={8}>
              <Image
                src={garlands}
                alt="Desa Yogi students celebrating with marigold garlands after a training"
                fill
                sizes="(min-width: 1280px) 58vw, (min-width: 1024px) 50vw, 100vw"
                placeholder="blur"
                className="object-cover object-[50%_42%]"
              />
            </Drift>
          </div>
          <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -left-6 bottom-6 size-[min(8rem,17svh)] animate-[spin-slow_24s_linear_infinite] lg:-left-14">
            <defs>
              <path id="ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
            </defs>
            <circle cx="100" cy="100" r="96" fill="var(--color-sage)" />
            <text fill="var(--color-ink)" fontSize="15" fontWeight="600" letterSpacing="4.2">
              <textPath href="#ring">WALK IN · ALL LEVELS WELCOME · </textPath>
            </text>
            <circle cx="100" cy="100" r="9" fill="var(--color-ink)" />
          </svg>
        </div>
      </section>

      <div className="wrap w-full pb-6">
        <div className="grid gap-x-[var(--col-gap)] gap-y-8 pt-[min(3svh,28px)] shadow-[inset_0_1px_0_rgba(244,242,238,0.12)] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-sage">
              <span className="sr-only">Desa Yogi</span>
              <span className="logo-mark w-[min(100%,440px)]" aria-hidden="true" />
            </p>
            <p className="mt-4 text-small text-paper/80">
              {contact.street}, {contact.locality}, Bali {contact.postalCode} ·{" "}
              <a className="link" href={contact.whatsapp} {...external(contact.whatsapp)}>
                {contact.phoneDisplay}
              </a>{" "}
              ·{" "}
              <a className="link" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="label text-sage">{c.title}</p>
                <ul className="mt-2 space-y-1">
                  {c.items.map((i) => (
                    <li key={i.label}>
                      <a href={i.href} {...external(i.href)} className="link text-small text-paper/85">
                        {i.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-[min(3svh,28px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[0.8125rem] text-paper/60">
          <p>© 2026 Desa Yogi Iyengar Yoga</p>
          <p>Map outline: BAKOSURTANAL base map via peta-indonesia-geojson</p>
          <a href="#home" className="label link text-paper">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
