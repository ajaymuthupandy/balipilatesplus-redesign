import Image from "next/image";
import { links } from "@/lib/site";
import adjusting from "@/assets/images/teacher-adjusting.jpg";
import guiding from "@/assets/images/kathy-guiding-student.jpg";
import warrior from "@/assets/images/warrior-class.jpg";

// Programme facts from desayogi.com/online-classes and desayogi.podia.com (27 Oct 2026).
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const tile = "rounded-[var(--radius-card)] p-[clamp(18px,min(2vw,3svh),32px)]";

export function Online() {
  return (
    <section id="online" data-nav="online" aria-labelledby="online-title" className="frame bg-paper-2">
      <div className="wrap flex w-full flex-col lg:h-[var(--frame-inner)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="online-title" className="text-h2" data-reveal>
            Practice with us from anywhere
          </h2>
          <p className="max-w-[46ch] text-small text-ink/75" data-reveal style={{ ["--d" as string]: 1 }}>
            Live classes, or structured programs at your own pace with lifetime access. Programs are sold on{" "}
            <a href={links.podia} {...ext} className="link text-sage-deep">
              Podia
            </a>{" "}
            in US dollars, payable in three monthly instalments.
          </p>
        </div>

        <div className="mt-[min(3svh,32px)] grid gap-[clamp(10px,1vw,16px)] md:grid-cols-2 lg:min-h-0 lg:flex-1 lg:grid-cols-5 lg:grid-rows-2">
          {/* Live classes */}
          <article
            className={`group on-dark relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden text-paper md:col-span-2 lg:row-span-2 lg:min-h-0 ${tile}`}
            data-reveal
          >
            <Image
              src={adjusting}
              alt="A teacher adjusting a student's pose during a class at Desa Yogi"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              placeholder="blur"
              className="-z-10 object-cover object-[50%_30%] transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/45 to-transparent" />
            <p className="label text-paper/85">Live · with Kathy and Lisa</p>
            <h3 className="mt-2 text-[clamp(1.9rem,min(3.2vw,5.6svh),3.25rem)] font-light leading-none tracking-[-0.04em]">Live online classes</h3>
            <p className="mt-3 max-w-[42ch] text-paper/85">Choose a teacher, pick a class, then book a single class or a class package.</p>
            <div className="mt-[min(2.4svh,22px)] flex flex-wrap gap-3">
              <a href={links.liveClasses} {...ext} className="btn btn-sage">
                Book a live class
              </a>
              <a href={links.manageBookings} {...ext} className="btn btn-ghost">
                Manage bookings
              </a>
            </div>
          </article>

          {/* Foundational */}
          <article className={`grain flex flex-col justify-between gap-4 bg-sage md:col-span-2 lg:col-span-2 ${tile}`} data-reveal style={{ ["--d" as string]: 1 }}>
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="label">18 sessions · 6 weeks · US$159</p>
                <h3 className="mt-2 text-h3">Foundational Iyengar Yoga</h3>
                <p className="mt-2 max-w-[44ch] text-small text-ink/85">
                  Breaks down the basic asanas and builds your confidence in modifying poses for safe practice. All levels.
                </p>
              </div>
              <div className="relative hidden aspect-square w-[min(6.5vw,12svh)] shrink-0 overflow-hidden rounded-full xl:block">
                <Image src={guiding} alt="" fill sizes="110px" className="object-cover object-[50%_30%]" />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={links.foundational} {...ext} className="btn btn-ink !min-h-[44px]">
                Enroll on Podia
              </a>
              <a href={links.foundationalBundle} {...ext} className="btn btn-ghost !min-h-[44px]">
                I &amp; II bundle
              </a>
            </div>
          </article>

          {/* Heart health */}
          <article className={`flex flex-col justify-between gap-3 bg-paper ${tile}`} data-reveal style={{ ["--d" as string]: 2 }}>
            <div>
              <p className="label text-sage-deep">4 sessions · US$45</p>
              <h3 className="mt-2 text-[1.25rem] font-light leading-tight tracking-[-0.02em]">Heart Health Workshop</h3>
              <p className="mt-2 text-small text-ink/75">Circulation, muscle fatigue and cramping, tension-free, stress-free.</p>
            </div>
            <a href={links.heartHealth} {...ext} className="label link text-sage-deep">
              View on Podia →
            </a>
          </article>

          {/* 100-hour */}
          <article className={`grain flex flex-col justify-between gap-3 bg-sand ${tile}`} data-reveal style={{ ["--d" as string]: 3 }}>
            <div>
              <p className="label">41 lessons · US$279</p>
              <h3 className="mt-2 text-[1.25rem] font-light leading-tight tracking-[-0.02em]">100-Hour Progression Recording</h3>
              <p className="mt-2 text-small text-ink/80">For practitioners with a year&rsquo;s experience, and teachers.</p>
            </div>
            <a href={links.hundredHour} {...ext} className="label link">
              View on Podia →
            </a>
          </article>

          {/* 30 days */}
          <article className={`group on-dark relative isolate flex min-h-[240px] flex-col justify-end overflow-hidden text-paper lg:min-h-0 ${tile}`} data-reveal style={{ ["--d" as string]: 4 }}>
            <Image
              src={warrior}
              alt="A class in Virabhadrasana I on sage mats"
              fill
              sizes="(min-width: 1024px) 20vw, 100vw"
              placeholder="blur"
              className="-z-10 object-cover object-[50%_25%] transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-forest/90 via-forest/40 to-transparent" />
            <p className="label text-paper/85">30 days · US$219</p>
            <h3 className="mt-1 text-[1.25rem] font-light leading-tight tracking-[-0.02em]">Posture &amp; Alignment</h3>
            <a href={links.thirtyDays} {...ext} className="label link mt-3">
              View on Podia →
            </a>
          </article>

          {/* Free */}
          <article className={`on-dark grain flex flex-col justify-between gap-3 bg-forest text-paper ${tile}`} data-reveal style={{ ["--d" as string]: 5 }}>
            <div>
              <p className="tabular text-[clamp(2.75rem,min(4vw,7svh),4.5rem)] font-light leading-[0.9] tracking-[-0.05em] text-sage">150+</p>
              <p className="mt-2 text-small text-paper/85">free practice videos and community class recordings</p>
            </div>
            <a href={links.youtube} {...ext} className="label link">
              Watch on YouTube →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
