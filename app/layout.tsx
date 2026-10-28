import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { SITE_URL, contact, links } from "@/lib/site";
import "./globals.css";

// The Desa Yogi wordmark is drawn from Montserrat Light; the whole site uses that one family.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const title = "Desa Yogi | Iyengar Yoga in Bali & Online";
const description =
  "Desa Yogi offers Iyengar Yoga classes in person in our Bali studio and online. Come practice with us in the studio or join us online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Desa Yogi Iyengar Yoga",
    title,
    description,
    images: [{ url: "/images/og-desa-yogi.jpg", width: 1200, height: 630, alt: "Desa Yogi Iyengar Yoga" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desa Yogi: Iyengar Yoga Online Academy and Bali Yoga Studio",
    description:
      "Desa Yogi offers Iyengar Yoga classes online and in person in our Bali Yoga Studio. Free Iyengar classes every week, inclusive to all levels.",
    images: ["/images/og-desa-yogi.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "SportsActivityLocation"],
  "@id": `${SITE_URL}/#studio`,
  name: "Desa Yogi Iyengar Yoga Shala",
  alternateName: "Desa Yogi",
  url: SITE_URL,
  description:
    "Iyengar Yoga studio in Ungasan, Bali, led by senior Iyengar teacher Kathy Cook. Walk-in studio classes, private sessions, workshops and live online classes.",
  image: `${SITE_URL}/images/og-desa-yogi.jpg`,
  telephone: contact.phoneDisplay,
  email: contact.email,
  priceRange: "Rp180,000–Rp1,700,000",
  currenciesAccepted: "IDR",
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    addressLocality: contact.locality,
    addressRegion: contact.region,
    postalCode: contact.postalCode,
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: contact.geo.lat, longitude: contact.geo.lng },
  hasMap: contact.maps,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:30",
      closes: "12:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:30", closes: "11:00" },
  ],
  sameAs: [links.instagram, links.facebook, links.youtube],
};

// Marks the document as scripted so entrance animations may start hidden.
// If the reveal script never reports in, the class is removed and everything shows.
const jsFlag = `(function(){var r=document.documentElement;r.classList.add('js');setTimeout(function(){if(!r.classList.contains('reveal-ready'))r.classList.remove('js')},3000)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
