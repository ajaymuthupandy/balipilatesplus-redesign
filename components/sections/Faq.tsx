"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { contact, whatsappLink } from "@/lib/site";

// Answers from desayogi.com/bali-yoga-studio/#FAQ, shortened without changing their meaning.
const faq: { q: string; a: React.ReactNode }[] = [
  { q: "Do I need to book?", a: "Not for regular classes: walk in and arrive 10 minutes early. Workshops and special events need booking to save your spot." },
  { q: "What should I bring?", a: "Nothing. We provide mats and every prop, cleaned and disinfected regularly. You’re welcome to bring your own mat and a towel." },
  { q: "Should I eat before class?", a: "Avoid big meals for at least two hours before class." },
  { q: "What if I’m late?", a: "If you arrive more than 5 minutes after class starts we can’t let you join, out of respect for the other students and the quiet start of class." },
  {
    q: "Can I come with an injury?",
    a: (
      <>
        In many cases, yes. Iyengar yoga uses props and modifications to work around injuries. Tell the teacher before class; if the
        injury is recent or severe, check with your doctor or physiotherapist first. You can also email{" "}
        <a className="link" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>{" "}
        to ask whether a class suits you.
      </>
    ),
  },
  { q: "Can I join while pregnant?", a: "Often, yes, with props and modified poses. Check with your doctor or midwife first, especially in the first trimester, and tell the teacher how far along you are." },
  { q: "How can I pay?", a: "In the studio by cash, credit or debit card, bank transfer or PayPal. Online by Mastercard, Visa, PayPal or bank transfer." },
  { q: "Is there a shower?", a: "Yes, there is a shower for members in the studio." },
  { q: "Can I share or extend a pass?", a: "No. Passes are for one person, non-transferable and non-refundable, can’t be extended, and expired passes aren’t accepted." },
  { q: "Do studio passes work for online classes?", a: "No. In-studio and online classes are priced differently, so their packages aren’t interchangeable." },
  {
    q: "Can I give a class as a gift?",
    a: (
      <>
        Yes. Email{" "}
        <a className="link" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>{" "}
        with the package, the recipient&rsquo;s name and email address, and we&rsquo;ll send them an e-voucher.
      </>
    ),
  },
  { q: "Is there an age limit?", a: "From 15 you may attend with a parent or guardian; from 17 on your own." },
  { q: "Is there childcare?", a: "No. We don’t offer day care and our team can’t look after children during class." },
  { q: "What if I feel unwell?", a: "Please stay home if you’re feeling unwell or have any symptoms of illness." },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const current = faq[open];

  return (
    <section id="faq" data-nav="visit" aria-labelledby="faq-title" className="frame bg-paper">
      <div className="wrap grid w-full gap-x-[var(--col-gap)] gap-y-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3">
          <h2 id="faq-title" className="text-h2" data-reveal>
            Before your first class
          </h2>
          <p className="mt-[min(2.4svh,20px)] max-w-[34ch] text-ink/75" data-reveal style={{ ["--d" as string]: 1 }}>
            Pregnant, injured or simply unsure? Tell us before class and the teacher will offer modifications.
          </p>
          <div className="mt-[min(2.8svh,24px)] flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 2 }}>
            <a href={whatsappLink("Hello Desa Yogi, I have a question before my first class: ")} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              Ask on WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="btn btn-ghost">
              Email us
            </a>
          </div>
        </div>

        {/* Questions: two columns on desktop; on phones each answer opens under its question */}
        <ul className="grid gap-x-[var(--col-gap)] sm:grid-cols-2 lg:col-span-5 lg:col-start-5" data-reveal style={{ ["--d" as string]: 1 }}>
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="relative">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-ink/12" />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-answer`}
                  onClick={() => setOpen(i)}
                  className={`group flex w-full items-center justify-between gap-3 py-[min(1.5svh,14px)] text-left text-[0.9375rem] transition-colors duration-300 ${
                    isOpen ? "font-semibold text-ink" : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {item.q}
                  <span
                    aria-hidden="true"
                    className={`size-2 shrink-0 rounded-full transition-[transform,background-color] duration-300 ${isOpen ? "scale-125 bg-sage-deep" : "bg-ink/15 group-hover:bg-sage"}`}
                  />
                </button>
                {isOpen && <p className="pb-4 text-small text-ink/80 sm:hidden">{item.a}</p>}
              </li>
            );
          })}
        </ul>

        {/* The answer, large, beside the list */}
        <div
          id={`${uid}-answer`}
          aria-live="polite"
          className="hidden rounded-[var(--radius-card)] bg-sage-pale p-[clamp(22px,min(2.4vw,3.6svh),40px)] sm:block lg:col-span-4 lg:col-start-10 lg:self-stretch"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={open}
              className="flex h-full flex-col"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-h3">{current.q}</h3>
              <p className="mt-[min(2svh,16px)] text-ink/85">{current.a}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
