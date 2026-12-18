"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Content } from "@/content/types";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./icons";

export default function Header({ c }: { c: Content }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  const items = [
    { id: "about", label: c.nav.about },
    { id: "experience", label: c.nav.experience },
    { id: "projects", label: c.nav.projects },
    { id: "publications", label: c.nav.publications },
    { id: "contact", label: c.nav.contact },
  ];
  const otherLang = c.lang === "es" ? "/en/" : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="Joanna Carrión Pérez">
          <svg viewBox="0 0 40 24" className="h-5 w-9 text-curve" aria-hidden="true">
            <path d="M2 19 C9 19 10 9 16 9 S24 14 28 7 34 2 38 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight">Joanna Carrión</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {items.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                active === i.id ? "bg-tint text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {i.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={otherLang}
            hrefLang={c.lang === "es" ? "en" : "es"}
            className="hidden h-10 items-center rounded-full border border-line px-3.5 text-sm text-muted transition-colors hover:border-faint hover:text-ink sm:inline-flex"
          >
            {c.nav.switchTo}
          </Link>
          <ThemeToggle label={c.nav.theme} />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line text-muted md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? c.nav.close : c.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="h-[calc(100dvh-4rem)] border-t border-line bg-bg px-5 pt-6 md:hidden">
          <ul className="space-y-1">
            {items.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} onClick={() => setOpen(false)} className="block border-b border-line py-4 text-2xl font-medium tracking-tight">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href={otherLang} className="mt-8 inline-flex rounded-full border border-line px-4 py-2 text-sm text-muted">
            {c.nav.switchTo}
          </Link>
        </nav>
      )}
    </header>
  );
}
