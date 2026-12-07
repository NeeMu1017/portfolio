"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { LuArrowUpRight, LuDownload } from "react-icons/lu";
import { profile } from "@/data/profile";

function Letters({ text }: { text: string }) {
  return (
    <span className="inline-flex overflow-hidden pb-[0.08em]" aria-hidden>
      {text.split("").map((ch, i) => (
        <span key={i} data-char className="inline-block">
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  const words = [...profile.marquee, ...profile.marquee];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 });
      tl.to("[data-char]", { y: 0, duration: 1.2, stagger: 0.045 })
        .fromTo(
          "[data-hero]",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.1 },
          "-=0.8",
        );

      // Hero content drifts up and fades as you scroll away
      gsap.to("[data-hero-content]", {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-svh items-start overflow-hidden px-5 pt-[18.5rem] pb-24 sm:px-8 md:items-center md:pt-28"
    >
      {/* Giant outlined marquee behind everything */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[62%] -translate-y-1/2 select-none md:top-[74%]"
      >
        <div className="marquee-track flex w-max whitespace-nowrap" style={{ ["--marquee-speed" as string]: "60s" }}>
          {words.map((w, i) => (
            <span key={i} className="display outline-text px-6 text-[22vw] italic md:text-[13vw]">
              {w} <span className="outline-text align-middle text-[0.45em] not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div data-hero-content className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-12 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p
            data-hero
            className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.heroCard.status} · {profile.contact.location}
          </p>

          <h1 className="mt-8">
            <span data-hero className="display block text-3xl text-muted italic sm:text-4xl">
              {profile.greeting}
            </span>
            <span className="sr-only">{profile.name}</span>
            <span className="display text-gradient mt-2 block text-[clamp(4.2rem,13vw,10rem)]">
              <Letters text={first} />
            </span>
            <span className="display -mt-2 block text-[clamp(4.2rem,13vw,10rem)] italic">
              <Letters text={last} />
            </span>
          </h1>

          <p data-hero className="mt-8 max-w-xl text-lg font-medium text-text sm:text-xl">
            {profile.title}
          </p>
          <p data-hero className="mt-3 max-w-lg leading-relaxed text-muted">
            {profile.tagline}
          </p>

          <div data-hero className="mt-10 flex flex-wrap gap-4">
            <a
              href="#experience"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-bg shadow-[0_0_40px_-8px_var(--accent)] transition hover:shadow-[0_0_60px_-4px_var(--accent)]"
            >
              View Work
              <LuArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="group inline-flex items-center gap-2 rounded-full border border-accent/50 bg-bg/40 px-7 py-3.5 text-sm font-semibold text-accent backdrop-blur transition hover:bg-accent/10"
            >
              <LuDownload className="transition-transform duration-300 group-hover:translate-y-0.5" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Floating glass "hologram" card next to the 3D scene */}
        <div data-hero className="hidden justify-end md:flex">
          <div className="panel float w-72 translate-y-10 p-5 shadow-[0_30px_80px_-20px_rgba(124,58,237,0.4)]">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-auto font-mono text-[10px] text-muted">lab.ts</span>
            </div>
            <p className="display mt-4 text-3xl">
              {profile.heroCard.hello} <span className="inline-block origin-[70%_70%] animate-[wiggle_2s_ease-in-out_infinite]">👋</span>
            </p>
            <div className="mt-4 space-y-1.5 font-mono text-xs text-muted">
              {profile.heroCard.lines.map((l, i) => (
                <p key={l}>
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>{" "}
                  <span className="text-accent-2">›</span> {l}
                  {i === profile.heroCard.lines.length - 1 && (
                    <span className="blink ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-accent" />
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-hero
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="scroll-cue absolute inset-0 bg-accent" />
        </span>
      </div>
    </section>
  );
}
