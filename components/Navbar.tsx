"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    profile.nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress */}
      <div
        className="h-0.5 origin-left bg-gradient-to-r from-accent to-accent-2 shadow-[0_0_10px_var(--accent)]"
        style={{ transform: `scaleX(${progress})` }}
      />
      <nav
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 sm:mx-8 lg:mx-auto ${
          scrolled ? "mx-3 border border-line bg-bg/60 shadow-2xl backdrop-blur-xl" : "mx-3 border border-transparent"
        }`}
      >
        <a href="#top" className="display text-2xl italic">
          N<span className="text-accent">.</span>P
        </a>

        <ul className="hidden items-center gap-1 text-sm md:flex">
          {profile.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 transition-colors ${
                  active === item.href ? "bg-accent/15 text-accent" : "text-muted hover:text-text"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-px w-6 bg-text transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-text transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="panel mx-3 mt-2 overflow-hidden p-3 md:hidden"
        >
          {profile.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="display block px-3 py-2 text-3xl text-muted hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
