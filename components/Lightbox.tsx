"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type Photo = { src: StaticImageData; alt: string };

/** Accessible photo viewer: Escape closes, arrows and swipes move, focus and scroll are restored. */
export function Lightbox({ photos, index, setIndex }: { photos: Photo[]; index: number | null; setIndex: (i: number | null) => void }) {
  const reduce = useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [dir, setDir] = useState(1);
  const open = index !== null;

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      setDir(step);
      setIndex((index + step + photos.length) % photos.length);
    },
    [index, setIndex, photos.length],
  );
  const close = useCallback(() => setIndex(null), [setIndex]);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    return () => {
      document.body.style.overflow = prev;
      opener.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialog.current) {
        const f = Array.from(dialog.current.querySelectorAll<HTMLElement>("button"));
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, go]);

  const photo = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {open && photo && (
        <motion.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          className="on-dark fixed inset-0 z-[60] flex flex-col bg-forest-2 text-paper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="wrap flex h-[var(--header-h)] w-full shrink-0 items-center justify-between">
            <p className="label tabular text-paper/80" aria-live="polite">
              {index! + 1} of {photos.length}
            </p>
            <button type="button" onClick={close} className="btn btn-paper !min-h-[44px]" data-autofocus>
              Close
            </button>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                className="absolute inset-0 px-[var(--gutter)]"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 70, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -70 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes="100vw" placeholder="blur" draggable={false} className="object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="wrap flex w-full shrink-0 items-center justify-between gap-4 py-4">
            <button type="button" onClick={() => go(-1)} className="btn btn-ghost btn-icon" aria-label="Previous photograph">
              <span aria-hidden="true">←</span>
            </button>
            <p className="text-center text-small text-paper/85">{photo.alt}</p>
            <button type="button" onClick={() => go(1)} className="btn btn-paper btn-icon" aria-label="Next photograph">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
