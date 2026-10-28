import { Magnetic } from "@/components/Magnetic";
import { PriceNote } from "@/components/PriceNote";
import { contact, whatsappLink } from "@/lib/site";

// In-studio prices from desayogi.com/bali-yoga-studio/#pricing (new pricing from 1 November 2026).
const rows = [
  { name: "Drop-in", meta: "One regular class, any level", price: "180,000" },
  { name: "Intro pack", meta: "3 classes, valid 14 days", price: "360,000", tag: "New students" },
  { name: "5 sessions", meta: "Valid 1 month", price: "775,000" },
  { name: "10 sessions", meta: "Valid 2 months", price: "1,500,000" },
  { name: "20 sessions", meta: "Valid 3 months", price: "2,500,000" },
  { name: "Private session", meta: "60 minutes, one-on-one", price: "1,700,000" },
];

export function Pricing({ initialDate }: { initialDate: string }) {
  return (
    <section id="pricing" data-nav="studio" aria-labelledby="pricing-title" className="on-dark grain frame bg-forest text-paper">
      <div className="wrap grid w-full lg:items-center gap-x-[var(--col-gap)] gap-y-10 lg:grid-cols-12">
        <div className="flex flex-col gap-[min(2.8svh,24px)] lg:col-span-4">
          <h2 id="pricing-title" className="text-display lg:text-h2 xl:text-display" data-reveal>
            Studio prices
          </h2>
          <p className="max-w-[36ch] text-paper/80" data-reveal style={{ ["--d" as string]: 1 }}>
            Walk in and pay at reception in IDR. All prices include 10% tax. Passes are for one person and can&rsquo;t be transferred,
            refunded or extended.
          </p>
          <div className="text-paper/70" data-reveal style={{ ["--d" as string]: 2 }}>
            <PriceNote initialDate={initialDate} />
          </div>
          <div className="flex flex-wrap gap-3 pt-2" data-reveal style={{ ["--d" as string]: 3 }}>
            <Magnetic>
              <a href={whatsappLink("Hello Desa Yogi, I'd like to ask about a private session.")} target="_blank" rel="noopener noreferrer" className="btn btn-sage">
                Book a private session
              </a>
            </Magnetic>
            <a href={`mailto:${contact.email}?subject=Gift%20voucher`} className="btn btn-ghost">
              Gift a voucher
            </a>
          </div>
        </div>

        <ul className="lg:col-span-7 lg:col-start-6">
          {rows.map((r, i) => (
            <li
              key={r.name}
              className="group relative isolate grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-1 overflow-hidden px-1 py-5 lg:py-[min(2.1svh,22px)]"
              data-reveal
              style={{ ["--d" as string]: i }}
            >
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-paper/15" />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-sage/12 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-x-100"
              />
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-3">
                  <span className="text-h3">{r.name}</span>
                  {r.tag && <span className="label rounded-full bg-sage px-3 py-1 text-ink">{r.tag}</span>}
                </p>
                <p className="mt-0.5 text-small text-paper/65">{r.meta}</p>
              </div>
              <p className="tabular whitespace-nowrap text-right font-light tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-x-2">
                <span className="mr-1.5 text-small text-paper/60">Rp</span>
                <span className="text-[clamp(1.75rem,min(3vw,5.4svh),3rem)] leading-none">{r.price}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
