"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="font-mono text-sm font-semibold tracking-wider">
          <span className="text-accent">{"<"}</span>NP<span className="text-accent">{" />"}</span>
        </a>

        <ul className="hidden gap-7 text-sm text-muted md:flex">
          {profile.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-accent">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="text-sm text-muted md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 pb-4 md:hidden">
          {profile.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block py-2 text-muted hover:text-accent"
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
