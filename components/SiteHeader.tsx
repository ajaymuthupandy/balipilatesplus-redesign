"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { contact, links, nav, type NavId, whatsappLink } from "@/lib/site";

export function scrollToHash(hash: string, push = true) {
  const id = hash.replace(/^#/, "");
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (push && location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function SiteHeader() {
  const [active, setActive] = useState<NavId | null>(null);
  const [onHero, setOnHero] = useState(true);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  // Active section: the last section whose top has passed a line 35% down the viewport.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.dataset.nav ?? null;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1]?.dataset.nav ?? current;
      }
      setActive((current as NavId) || null);
      const hero = document.getElementById("home");
      setOnHero(hero ? hero.getBoundingClientRect().bottom > window.innerHeight * 0.55 : false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !menuRef.current) return;
      const f = [toggleRef.current, ...Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"))].filter(Boolean) as HTMLElement[];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault();
        f[0].focus();
      }
    };
    const mq = window.matchMedia("(min-width: 64rem)");
    const onMq = () => mq.matches && close(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  function onMenuLink(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(href)));
  }

  function onLink(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    scrollToHash(href);
  }

  const light = onHero || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,color] duration-500 ${
        open ? "bg-forest text-paper" : onHero ? "bg-transparent text-paper" : "bg-paper/95 text-ink"
      }`}
    >
      {/* soft shade so the light header reads over bright sky in the hero photograph */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-forest/80 via-forest/35 to-transparent transition-opacity duration-500 ${
          onHero && !open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="wrap relative flex h-full items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(e) => (open ? onMenuLink(e, "#home") : onLink(e, "#home"))}
          className={`-my-2 block py-2 transition-colors duration-500 ${light ? "text-paper" : "text-sage-deep"}`}
          aria-label="Desa Yogi, back to the top"
        >
          <span className="logo-mark w-[136px] sm:w-[156px]" aria-hidden="true" />
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-[clamp(16px,2.2vw,36px)]">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => onLink(e, `#${item.id}`)}
                    aria-current={isActive ? "location" : undefined}
                    className={`label relative flex items-center gap-2 py-2 transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-[6px] rounded-full bg-current transition-[transform,opacity] duration-300 ${
                        isActive ? "scale-100 opacity-100" : "scale-50 opacity-0"
                      }`}
                    />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Hello Desa Yogi, ")}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn hidden !min-h-[42px] !px-5 sm:inline-flex ${light ? "btn-paper" : "btn-ink"}`}
          >
            WhatsApp
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="btn btn-ghost !min-h-[42px] !px-4 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-2.5 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="on-dark grain fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-forest text-paper lg:hidden"
          >
            <nav aria-label="Sections" className="wrap flex min-h-full flex-col justify-between pb-8 pt-4">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => onMenuLink(e, `#${item.id}`)}
                      aria-current={active === item.id ? "location" : undefined}
                      className="flex items-baseline justify-between py-2.5 text-[clamp(2.25rem,10vw,3.5rem)] font-light leading-none tracking-[-0.04em]"
                    >
                      {item.label}
                      <span aria-hidden="true" className={`size-2.5 rounded-full bg-sage ${active === item.id ? "opacity-100" : "opacity-0"}`} />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 space-y-5">
                <a href={whatsappLink("Hello Desa Yogi, ")} target="_blank" rel="noopener noreferrer" className="btn btn-sage w-full">
                  WhatsApp {contact.phoneDisplay}
                </a>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-small text-paper/80">
                  <a className="link" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                  <a className="link" href={links.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                  <a className="link" href={links.youtube} target="_blank" rel="noopener noreferrer">
                    YouTube
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
