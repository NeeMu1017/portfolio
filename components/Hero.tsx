"use client";

import dynamic from "next/dynamic";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { useTypewriter } from "./useTypewriter";
import CharacterTurntable from "./CharacterTurntable";

// three.js loads only in the browser, after the page is interactive
const CharacterScene = dynamic(() => import("./three/CharacterScene"), {
  ssr: false,
});

function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="3.5"
        width="7.5"
        height="7.5"
        rx="1.5"
        stroke="currentColor"
      />
      <path
        d="M8.5 1.5V1.5C8.5 1 8 0.5 7.5 0.5H2C1.2 0.5 0.5 1.2 0.5 2v5.5c0 .5.5 1 1 1"
        stroke="currentColor"
      />
    </svg>
  );
}

/** Typing line lives in its own component so typing doesn't re-render the 3D scene. */
function TypewriterLine({ text }: { text: string }) {
  const { displayed, done } = useTypewriter(text, 38, 600);
  return (
    <p
      className="mb-5 text-white sm:mb-6"
      style={{
        fontSize: "clamp(18px, 4vw, 26px)",
        lineHeight: 1.35,
        minHeight: 54,
      }}
    >
      {displayed}
      {!done && (
        <span className="blink ml-[2px] inline-block h-[1.1em] w-[2px] bg-white align-middle" />
      )}
    </p>
  );
}

const Scene3D = memo(function Scene3D({
  reduced,
  active,
  onReady,
}: {
  reduced: boolean;
  active: boolean;
  onReady: () => void;
}) {
  return <CharacterScene reduced={reduced} active={active} onReady={onReady} />;
});

const pill =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-[0.3em] mx-[0.2em] mb-[0.4em] text-[13px] sm:px-5 sm:text-[15px] transition-colors duration-200";

export default function Hero() {
  const h = profile.heroIntro;
  const [showPills, setShowPills] = useState(false);
  const [scene, setScene] = useState<{ reduced: boolean } | null>(null);
  const [sceneVisible, setSceneVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const onReady = useCallback(() => setSceneVisible(true), []);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  // use the image character; fall back to the code-built 3D character if the image is missing
  const [useImage, setUseImage] = useState(true);
  const onImageError = useCallback(() => setUseImage(false), []);

  // pause the 3D render loop when the hero is scrolled out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowPills(true), 400);
    return () => clearTimeout(t);
  }, []);

  // only download three.js if the image character is unavailable
  useEffect(() => {
    if (useImage) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const id = setTimeout(() => setScene({ reduced }), 0);
    return () => clearTimeout(id);
  }, [useImage]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex h-svh min-h-[640px] flex-col justify-end overflow-hidden px-5 pb-12 sm:px-8 md:justify-center md:px-10 md:pb-0"
    >
      {/* studio backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 -z-0 bg-[radial-gradient(70%_60%_at_68%_42%,#6d4aff_0%,#3a1f8f_38%,#140a33_72%,#0b0620_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,#0b0620,transparent)]"
      />

      {/* character: image version, or 3D fallback */}
      {useImage ? (
        <CharacterTurntable onError={onImageError} />
      ) : (
        <div
          className={`absolute inset-0 transition-opacity duration-[1200ms] ${sceneVisible ? "opacity-100" : "opacity-0"}`}
        >
          {scene && (
            <Scene3D
              reduced={scene.reduced}
              active={inView}
              onReady={onReady}
            />
          )}
        </div>
      )}

      {/* hint */}
      <p className="pointer-events-none absolute right-6 bottom-6 z-10 hidden font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase md:block">
        Move your mouse · click to spin
      </p>

      <div className="pointer-events-none relative z-10 max-w-xl">
        <p
          className="mb-5 select-none text-white sm:mb-6"
          style={{
            fontSize: "clamp(18px, 4vw, 26px)",
            lineHeight: 1.3,
            filter: "blur(4px)",
          }}
        >
          {h.label1}
          <br />
          {h.label2}
        </p>

        <TypewriterLine text={h.typewriter} />

        <div
          className="pointer-events-auto flex flex-wrap gap-y-1"
          style={{
            opacity: showPills ? 1 : 0,
            transform: showPills ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {h.pills.map((p) => (
            <a
              key={p.label}
              href={p.href}
              {...(p.download ? { download: true } : {})}
              className={`${pill} border border-black/10 bg-white text-black hover:bg-black hover:text-white`}
            >
              {p.label}
            </a>
          ))}
          <button
            type="button"
            onClick={copyEmail}
            className={`${pill} gap-2 border border-white bg-transparent text-white hover:bg-white hover:text-black sm:gap-3`}
          >
            <span>
              {copied ? (
                "Copied to clipboard!"
              ) : (
                <>
                  Reach me:{" "}
                  <span className="underline underline-offset-1">
                    {profile.contact.email}
                  </span>
                </>
              )}
            </span>
            <CopyIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
