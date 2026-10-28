"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Enquiry } from "@/components/Enquiry";

/** "Write to us" opens the enquiry form in a side sheet instead of a long form on the page. */
export function EnquiryDrawer({ label = "Write to us", className = "btn btn-ink" }: { label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("input, select, textarea")?.focus(), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href]")).filter((x) => !x.hasAttribute("disabled"));
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault();
        f[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const btn = opener.current;
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  return (
    <>
      <button ref={opener} type="button" className={className} onClick={() => setOpen(true)} aria-haspopup="dialog">
        {label}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
            <motion.button
              type="button"
              aria-label="Close the enquiry form"
              tabIndex={-1}
              className="absolute inset-0 bg-forest-2/60"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-title"
              className="absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col overflow-y-auto bg-paper"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="flex items-center justify-between px-[clamp(20px,3vw,40px)] pt-6">
                <p className="label text-sage-deep">Desa Yogi</p>
                <button type="button" className="btn btn-ghost !min-h-[42px]" onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
              <div className="px-[clamp(20px,3vw,40px)] pb-10 pt-8">
                <h2 id="enquiry-title" className="text-h2">
                  Write to us
                </h2>
                <p className="mt-4 max-w-[40ch] text-ink/75">
                  Questions about a class, an injury, a private session or a group visit. We&rsquo;ll open WhatsApp or your email app with
                  your message ready to send.
                </p>
                <div className="mt-8">
                  <Enquiry />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
