// The studio's own monthly schedule, copied verbatim from the schedule script on
// desayogi.com/bali-yoga-studio (27 Oct 2026). Same line format as the original:
//   MONTH yyyy-mm [NO TAB]
//   THEME d | Weekly theme
//   d | time | teacher [| REC]
//   d | time | type | teacher [| REC]
//   d | closed | note
//   DETAILS d | time | title | price | description
const SOURCE = `
MONTH 2026-10
THEME 1 | Renewal: Jumpings and Leg Strength
1 | 10:00 – 11:30 | Kathy Cook
2 | 10:00 – 11:30 | Lisa McKnight
3 | 9:00 – 10:30 | Back Health | Kathy Cook

THEME 5 | Hip Mobility
5 | 10:00 – 11:30 | Lisa McKnight
6 | 10:00 – 11:30 | Kathy Cook
7 | 10:00 – 11:30 | Lisa McKnight
8 | 10:00 – 11:30 | Kathy Cook
9 | 10:00 – 11:30 | Kathy Cook
10 | 9:00 – 10:30 | Back Health | Lisa McKnight

THEME 12 | Deepen and Restore in Forward Extensions
12 | 10:00 – 11:30 | Lisa McKnight
13 | 10:00 – 11:30 | Lisa McKnight
14 | closed | No class
15 | closed | No class
16 | 10:00 – 11:30 | Lisa McKnight
17 | 9:00 – 10:30 | Back Health | Lisa McKnight

THEME 19 | Backward Extensions
19 | 10:00 – 11:30 | Lisa McKnight
20 | 10:00 – 11:30 | Kathy Cook
21 | 10:00 – 11:30 | Rany Fetrix
22 | 10:00 – 11:30 | Kathy Cook
23 | 10:00 – 11:30 | Lisa McKnight
24 | 9:00 – 10:30 | Back Health | Kathy Cook
24 | 11:00 – 13:30 | Extended Class: How the Shoulder Blades Open the Chest – Preparing for Backbends | Lisa McKnight

THEME 26 | Depth and Release: Breathwork and Restorative
26 | 10:00 – 11:30 | Quarina
27 | 10:00 – 11:30 | Kathy Cook
28 | 10:00 – 11:30 | Rany Fetrix
29 | 10:00 – 11:30 | Quarina
30 | 10:00 – 11:30 | Quarina
31 | 10:00 – 11:30 | Back Health | Quarina

MONTH 2026-11
THEME 2 | Standing and Stability
2 | 10:00 – 11:30 | Quarina
3 | 10:00 – 11:30 | Quarina
4 | 10:00 – 11:30 | Rany Fetrix
5 | 10:00 – 11:30 | Kathy Cook | REC
6 | 10:00 – 11:30 | Kathy Cook | REC
7 | 9:00 – 10:30 | Back Health | Kathy Cook | REC

THEME 9 | Hamstring Lengthening and Quadricep Strengthening
9 | 10:00 – 11:30 | Kathy Cook | REC
10 | 10:00 – 11:30 | Kathy Cook | REC
11 | 10:00 – 11:30 | Rany Fetrix
12 | 10:00 – 11:30 | Kathy Cook | REC
13 | 10:00 – 11:30 | Kathy Cook | REC
14 | 9:00 – 10:30 | Back Health | Kathy Cook | REC

THEME 16 | Expansion and Strength into Backward Extensions
16 | 10:00 – 11:30 | Lisa McKnight
17 | 10:00 – 11:30 | Kathy Cook | REC
18 | 10:00 – 11:30 | Rany Fetrix
19 | 10:00 – 11:30 | Kathy Cook | REC
20 | 10:00 – 11:30 | Lisa McKnight
21 | 9:00 – 10:30 | Back Health | Lisa McKnight
21 | 11:00 – 13:30 | Extended Class | Lisa McKnight
DETAILS 21 | 11:00 – 13:30 | Forward Extensions: Releasing Tight Hamstrings | Price: Rp 360,000, or 2 class credits for members | Explore how to work with tight hamstrings through mindful alignment and progressive forward extensions. Learn to create space, improve mobility, and deepen your practice without forcing.

THEME 23 | Mindful Breath for Mental Balance
23 | 10:00 – 11:30 | Lisa McKnight
24 | closed | No class
25 | 10:00 – 11:30 | Rany Fetrix
26 | 10:00 – 11:30 | Quarina
27 | 10:00 – 11:30 | Lisa McKnight
28 | 9:00 – 10:30 | Back Health | Lisa McKnight

THEME 30 | Renewal: Jumpings and Leg Strength
30 | 10:00 – 11:30 | Lisa McKnight

MONTH 2026-12
THEME 1 | Renewal: Jumpings and Leg Strength
1 | 10:00 – 11:30 | Quarina
2 | 10:00 – 11:30 | Rany Fetrix
3 | 10:00 – 11:30 | Lisa McKnight
4 | 10:00 – 11:30 | Lisa McKnight
5 | 9:00 – 10:30 | Back Health | Lisa McKnight

THEME 7 | Forward Extensions and Twists: Calm and Release
7 | 10:00 – 11:30 | Lisa McKnight
8 | 10:00 – 11:30 | Kathy Cook | REC
9 | 10:00 – 11:30 | Quarina
10 | 10:00 – 11:30 | Kathy Cook | REC
11 | 10:00 – 11:30 | Lisa McKnight
12 | 9:00 – 10:30 | Back Health | Kathy Cook | REC

THEME 14 | Opening the Chest into Backward Extensions
14 | 10:00 – 11:30 | Lisa McKnight
15 | 10:00 – 11:30 | Kathy Cook | REC
16 | 10:00 – 11:30 | Rany Fetrix
17 | 10:00 – 11:30 | Kathy Cook | REC
18 | 10:00 – 11:30 | Lisa McKnight
19 | 9:00 – 10:30 | Back Health | Kathy Cook | REC

THEME 21 | Restorative and Breath: Rest Before the Holidays
21 | 10:00 – 11:30 | Lisa McKnight
22 | 10:00 – 11:30 | Rany Fetrix
23 | 10:00 – 11:30 | Rany Fetrix
24 | 10:00 – 11:30 | Lisa McKnight
25 | closed | TBD
26 | closed | TBD

THEME 28 | Standing and Stability
28 | closed | TBD
29 | closed | TBD
30 | 10:00 – 11:30 | Quarina
31 | 10:00 – 11:30 | Kathy Cook | REC

MONTH 2027-01 NO TAB
1 | 9:00 – 13:00 | Workshop | Kathy Cook
DETAILS 1 | 9:00 – 13:00 | A Quiet Completion, A Fresh Beginning – Day 1: Complete, Release and Restore | | Two mornings of Iyengar Yoga to honour the year behind us and welcome the year ahead (4 hours each day). Day 1 is a quiet, restorative morning to reflect on 2026 and rest: supported postures, gentle forward extensions and quiet breathing to settle body and mind and bring the year to a thoughtful close.
2 | 9:00 – 13:00 | Workshop | Kathy Cook
DETAILS 2 | 9:00 – 13:00 | A Quiet Completion, A Fresh Beginning – Day 2: Awaken, Explore and Begin | | Day 2 steps into the new year with curiosity: an energising morning of standing poses, balances and chest-opening work, exploring familiar postures with fresh attention and welcoming 2027 with courage, clarity and openness.
`;

export type Session = {
  start: string;
  end: string;
  /** "Iyengar yoga" for a regular class, otherwise the session type from the schedule. */
  title: string;
  kind: "regular" | "special";
  teacher: string;
  recorded: boolean;
  details?: { title: string; price: string; description: string };
};

export type ScheduleDay = {
  /** ISO date, yyyy-mm-dd */
  date: string;
  sessions: Session[];
  /** Set when the studio published the day as closed (e.g. "No class", "TBD"). */
  closedNote?: string;
};

export type Schedule = {
  days: Record<string, ScheduleDay>;
  /** Weekly theme start dates, ascending. */
  themes: { date: string; theme: string }[];
  first: string;
  last: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;

function splitTime(range: string) {
  const [start, end] = range.split(/\s*[–-]\s*/);
  return { start: start.trim(), end: (end ?? "").trim() };
}

function parse(source: string): Schedule {
  const days: Record<string, ScheduleDay> = {};
  const themes: { date: string; theme: string }[] = [];
  const details: Record<string, { time: string; title: string; price: string; description: string }[]> = {};
  let month: { y: number; m: number } | null = null;

  for (const raw of source.split("\n")) {
    const line = raw.trim();
    if (!line) continue;

    const mm = line.match(/^MONTH\s+(\d{4})-(\d{1,2})/i);
    if (mm) {
      month = { y: +mm[1], m: +mm[2] };
      continue;
    }
    if (!month) continue;

    const th = line.match(/^THEME\s+(\d{1,2})\s*\|\s*(.+)$/i);
    if (th) {
      themes.push({ date: iso(month.y, month.m, +th[1]), theme: th[2].trim() });
      continue;
    }

    const dt = line.match(/^DETAILS\s+(\d{1,2})\s*\|\s*(.+)$/i);
    if (dt) {
      const p = dt[2].split("|").map((s) => s.trim());
      const key = iso(month.y, month.m, +dt[1]);
      (details[key] ??= []).push({
        time: p[0] ?? "",
        title: p[1] ?? "",
        price: (p[2] ?? "").replace(/^Price:\s*/i, ""),
        description: p.slice(3).join(" | "),
      });
      continue;
    }

    const c = line.split("|").map((s) => s.trim());
    const d = parseInt(c[0], 10);
    if (!d || c.length < 2) continue;
    const key = iso(month.y, month.m, d);
    const day = (days[key] ??= { date: key, sessions: [] });

    if (/^closed$/i.test(c[1])) {
      day.closedNote = c[2] || "No class";
      continue;
    }

    let recorded = false;
    if (c.length > 2 && /^rec(orded)?$/i.test(c[c.length - 1])) {
      c.pop();
      recorded = true;
    }
    const special = c.length >= 4;
    day.sessions.push({
      ...splitTime(c[1]),
      title: special ? c[2] : "Iyengar yoga",
      kind: special ? "special" : "regular",
      teacher: special ? c[3] : c[2],
      recorded,
    });
  }

  for (const [key, list] of Object.entries(details)) {
    const day = days[key];
    if (!day) continue;
    for (const det of list) {
      const s = day.sessions.find((x) => `${x.start} – ${x.end}` === det.time.replace(/\s*[–-]\s*/, " – "));
      if (s) s.details = { title: det.title, price: det.price, description: det.description };
    }
  }

  const keys = Object.keys(days).sort();
  themes.sort((a, b) => a.date.localeCompare(b.date));
  return { days, themes, first: keys[0], last: keys[keys.length - 1] };
}

export const schedule = parse(SOURCE);

export function themeFor(date: string) {
  let current: string | undefined;
  for (const t of schedule.themes) {
    if (t.date <= date) current = t.theme;
    else break;
  }
  return current;
}

/** Date helpers on plain yyyy-mm-dd strings, computed in UTC so no local offset leaks in. */
export function addDays(date: string, n: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function weekday(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay(); // 0 = Sunday
}

export function mondayOf(date: string) {
  const wd = weekday(date);
  return addDays(date, wd === 0 ? -6 : 1 - wd);
}

export function formatDay(date: string, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

/** Minutes since midnight for "9:30" / "10:00". */
export function toMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + (m || 0);
}

/** The current date and time in Bali. Only call on the client (after mount). */
export function baliNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    time: `${get("hour")}:${get("minute")}`,
  };
}

/** The next session that has not finished yet, looking up to 60 days ahead. */
export function nextSession(now: { date: string; minutes: number }) {
  for (let i = 0; i < 60; i++) {
    const date = addDays(now.date, i);
    const day = schedule.days[date];
    if (!day) continue;
    for (const s of day.sessions) {
      if (i > 0 || toMinutes(s.end) > now.minutes) return { date, session: s };
    }
  }
  return null;
}
