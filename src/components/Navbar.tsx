"use client";

import { useEffect, useState } from "react";
import { TbMenu2, TbX } from "react-icons/tb";
import { profile, sections } from "@/data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (id: string) =>
    `rounded-md px-3 py-2 text-[15px] transition-colors hover:text-gold ${
      active === id ? "text-gold" : "text-forest-muted"
    }`;

  const resume = profile.resumeUrl ? (
    <a
      href={profile.resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg bg-gold px-4 py-2 text-[15px] font-medium text-forest-bg transition-colors hover:bg-gold/85"
    >
      Resume
    </a>
  ) : null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-forest-border bg-forest-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#about" className="text-lg font-semibold tracking-tight text-forest-text">
          {profile.name}
          <span className="text-gold">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={linkClass(s.id)} aria-current={active === s.id ? "true" : undefined}>
                {s.label}
              </a>
            </li>
          ))}
          {resume && <li className="ml-2">{resume}</li>}
        </ul>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md text-gold md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <TbX className="h-6 w-6" /> : <TbMenu2 className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-forest-border px-4 pb-5 md:hidden">
          <ul className="flex flex-col pt-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className={`block py-3 ${linkClass(s.id)}`}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          {resume && <div className="mt-3">{resume}</div>}
        </div>
      )}
    </header>
  );
}
