"use client";

import { Fragment, useEffect, useState } from "react";
import { profile } from "@/data/profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = profile.navShort;

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 text-white transition-colors duration-500 sm:px-8 sm:py-5 ${
          scrolled ? "bg-[#0b0620]/70 backdrop-blur-md" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-3">
          <span
            className="text-[21px] tracking-tight sm:text-[26px]"
            style={{ fontWeight: 600 }}
          >
            {profile.name}
          </span>
          <span
            className="text-[25px] select-none sm:text-[30px]"
            style={{ letterSpacing: "-0.02em" }}
          >
            ✳︎
          </span>
        </a>

        <nav className="hidden text-[20px] md:flex lg:text-[23px]">
          {links.map((l, i) => (
            <Fragment key={l.href}>
              <a href={l.href} className="transition-opacity hover:opacity-60">
                {l.label}
              </a>
              {i < links.length - 1 && <span>,&nbsp;</span>}
            </Fragment>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden text-[20px] underline underline-offset-2 transition-opacity hover:opacity-60 md:block lg:text-[23px]"
        >
          Get in touch
        </a>

        <button
          type="button"
          className="relative z-[11] flex flex-col gap-[5px] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-[2px] w-6 bg-white transition duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`h-[2px] w-6 bg-white transition duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-[2px] w-6 bg-white transition duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </header>

      <div
        className="fixed inset-0 z-[49] flex flex-col justify-center gap-8 bg-black/90 px-8 text-white backdrop-blur-md transition-opacity duration-300 md:hidden"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-[32px] font-medium"
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className="text-[32px] font-medium underline"
          onClick={() => setOpen(false)}
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
