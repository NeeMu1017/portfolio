"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuMaximize2, LuX } from "react-icons/lu";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { profile } from "@/data/profile";

type LenisLike = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

export default function Certificates() {
  const certs = profile.certificates;
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + certs.length) % certs.length)),
    [certs.length],
  );

  useEffect(() => {
    if (open === null) return;
    lenis()?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis()?.start();
    };
  }, [open, close, step]);

  const current = open !== null ? certs[open] : null;

  return (
    <Section id="certificates" heading={profile.sections.certificates}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((cert, i) => (
          <li key={cert.title} data-reveal>
            <TiltCard className="panel group overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="block w-full text-left"
                aria-label={`View certificate: ${cert.title}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-bg-soft">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                    unoptimized={cert.image.endsWith(".svg")}
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-bg/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-bg">
                      <LuMaximize2 /> View
                    </span>
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold">{cert.title}</h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </button>
            </TiltCard>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/90 p-4 backdrop-blur-md sm:p-10"
          onClick={close}
        >
          <figure
            className="relative w-full max-w-4xl animate-[zoom-in_0.35s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-bg-soft">
              <Image
                src={current.image}
                alt={current.title}
                fill
                sizes="90vw"
                className="object-contain"
                unoptimized={current.image.endsWith(".svg")}
                priority
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4">
              <div>
                <p className="display text-2xl">{current.title}</p>
                <p className="font-mono text-xs text-muted">
                  {current.issuer} · {current.year}
                </p>
              </div>
              {certs.length > 1 && (
                <div className="flex gap-2">
                  <button type="button" onClick={() => step(-1)} className="rounded-full border border-line p-3 hover:border-accent hover:text-accent" aria-label="Previous certificate">
                    <LuChevronLeft />
                  </button>
                  <button type="button" onClick={() => step(1)} className="rounded-full border border-line p-3 hover:border-accent hover:text-accent" aria-label="Next certificate">
                    <LuChevronRight />
                  </button>
                </div>
              )}
            </figcaption>
            <button
              type="button"
              onClick={close}
              autoFocus
              className="absolute -top-3 -right-3 rounded-full bg-accent p-2.5 text-bg shadow-lg sm:-top-4 sm:-right-4"
              aria-label="Close"
            >
              <LuX />
            </button>
          </figure>
        </div>
      )}
    </Section>
  );
}
