// Facts taken from desayogi.com (audited 27 Oct 2026). Change them here, not in components.

export const SITE_URL = "https://desayogi.com";

export const contact = {
  phoneDisplay: "+62 821-4770-4898",
  phoneE164: "+6282147704898",
  whatsapp: "https://wa.me/6282147704898",
  email: "hello@desayogi.com",
  street: "Jl. Pantai Balangan",
  locality: "Ungasan, Kuta Selatan",
  region: "Bali",
  postalCode: "80362",
  maps: "https://www.google.com/maps/place/?q=place_id:ChIJwbWSf15F0i0RN6pRhkg9DyU",
  geo: { lat: -8.8159994, lng: 115.1532843 },
};

export const hours = [
  { days: "Monday to Friday", short: "Mon–Fri", time: "9:30–12:00" },
  { days: "Saturday", short: "Sat", time: "8:30–11:00" },
  { days: "Sunday", short: "Sun", time: "Closed" },
];

export const links = {
  liveClasses: "https://desayogi.com/live-classes/",
  manageBookings: "https://desayogi.com/manage-bookings",
  podia: "https://desayogi.podia.com/",
  foundational: "https://desayogi.podia.com/foundational-iyengar-yoga",
  foundationalBundle: "https://desayogi.podia.com/foundational-iyengar-yoga-bundle",
  hundredHour: "https://desayogi.podia.com/100-hours-iyengar-yoga-progression-recordings",
  thirtyDays: "https://desayogi.podia.com/30-days-of-iyengar-yoga-for-posture-and-alignment",
  heartHealth: "https://desayogi.podia.com/iyengar-yoga-workshop-heart-health",
  youtube: "https://www.youtube.com/c/DesaYogiIyengarYoga",
  instagram: "https://www.instagram.com/desa_yogi_bali/",
  facebook: "https://www.facebook.com/desayogi",
  blog: "https://desayogi.com/blog/",
};

export const nav = [
  { id: "about", label: "Iyengar yoga" },
  { id: "teachers", label: "Teachers" },
  { id: "schedule", label: "Schedule" },
  { id: "studio", label: "Studio" },
  { id: "online", label: "Online" },
  { id: "visit", label: "Visit" },
] as const;

export type NavId = (typeof nav)[number]["id"];

export function whatsappLink(text: string) {
  return `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject: string, body = "") {
  const q = new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20");
  return `mailto:${contact.email}?${q}`;
}

/** Studio time zone: Bali runs on WITA (UTC+8), no daylight saving. */
export const BALI_TZ = "Asia/Makassar";
