# Desa Yogi — single-page site

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · GSAP ScrollTrigger.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Updating content

| What | Where |
| --- | --- |
| Monthly class schedule and weekly themes | `lib/schedule.ts` (same line format as the schedule script on desayogi.com) |
| Phone, email, address, hours, external links | `lib/site.ts` |
| Studio prices and the 1 Nov 2026 price note | `components/sections/Pricing.tsx`, `components/PriceNote.tsx` |
| The method story (horizontal panels) | `components/sections/Method.tsx` |
| Online programs (Podia) | `components/sections/Online.tsx` |
| Studio photographs and gallery | `components/sections/Studio.tsx` |
| Teacher bios | `components/sections/Teachers.tsx` |
| Student letters | `components/sections/Letters.tsx` |
| FAQ | `components/sections/Faq.tsx` |

All photographs in `assets/images` and `assets/students` come from desayogi.com. The Bali outline in the
Visit section is simplified from the BAKOSURTANAL 1:250,000 base map (peta-indonesia-geojson).

## Notes

- One typeface: Montserrat, the family the Desa Yogi wordmark is drawn from (Light 300 for display).
- The schedule and the "open now" clock use Bali time (Asia/Makassar). The prerendered page is refreshed
  hourly; the browser switches to the live date on load.
- There is no form backend. The enquiry form validates input, then opens WhatsApp or the visitor's
  email app with the message filled in.
- Live online class booking stays on desayogi.com/live-classes (WordPress booking + Stripe); programs
  stay on Podia.
