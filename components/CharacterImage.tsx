"use client";

/**
 * 2.5D hero character made from a single transparent image.
 *  - tilts in 3D toward the mouse, with a light sheen that follows the cursor
 *  - breathes and floats gently
 *  - click: jumps and says something in a speech bubble
 */

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export default function CharacterImage({ onError }: { onError: () => void }) {
  const c = profile.heroCharacter;
  const tiltRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [jumpKey, setJumpKey] = useState(0);
  const clicks = useRef(0);
  const hideTimer = useRef<number | undefined>(undefined);
  const imgRef = useRef<HTMLImageElement>(null);

  // the image can fail before React attaches onError (server-rendered <img>), so check on mount too
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) onError();
  }, [onError]);

  // greet once on load
  useEffect(() => {
    const show = setTimeout(() => setBubble(c.greeting), 900);
    const hide = setTimeout(() => setBubble(null), 4200);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [c.greeting]);

  // mouse → smooth 3D tilt
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
    };
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateY(${cur.x * 28}deg) rotateX(${-cur.y * 10}deg) translateX(${cur.x * 18}px)`;
      }
      if (shineRef.current) {
        shineRef.current.style.backgroundPosition = `${50 + cur.x * 80}% ${40 + cur.y * 60}%`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.transform = `translateX(${cur.x * -30}px) scaleX(${1 + Math.abs(cur.x) * 0.2})`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onClick = () => {
    const line = c.clickLines[clicks.current % c.clickLines.length];
    clicks.current += 1;
    setBubble(line);
    setJumpKey((k) => k + 1);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setBubble(null), 2400);
  };

  const mask = {
    WebkitMaskImage: `url(${c.image})`,
    maskImage: `url(${c.image})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center bottom",
    maskPosition: "center bottom",
  } as const;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-[9vh] bottom-[38vh] flex justify-center md:inset-y-0 md:right-[4vw] md:left-auto md:w-[46vw] md:items-center">
      <div
        className="relative h-full max-h-[78vh] md:h-[80vh]"
        style={{ perspective: "1100px" }}
      >
        {/* glow behind */}
        <div className="absolute top-[18%] left-1/2 h-[55%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,122,89,0.35),rgba(167,139,250,0.25)_55%,transparent)] blur-2xl" />
        {/* floor shadow */}
        <div
          ref={shadowRef}
          className="absolute bottom-[-1.5%] left-1/2 -ml-[30%] h-[5%] w-[60%] rounded-[50%] bg-black/55 blur-md"
        />

        <div
          ref={tiltRef}
          className="h-full will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <button
            key={jumpKey}
            type="button"
            onClick={onClick}
            aria-label="Say hi to Nirmal's character"
            className={`pointer-events-auto relative block h-full cursor-pointer outline-none ${jumpKey ? "char-jump" : ""}`}
          >
            <div className="char-breathe relative h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={c.image}
                alt={c.alt}
                onError={onError}
                draggable={false}
                className="h-full w-auto select-none drop-shadow-[0_30px_40px_rgba(10,4,30,0.55)]"
              />
              {/* light sheen that follows the cursor, clipped to the character */}
              <div
                ref={shineRef}
                aria-hidden
                className="absolute inset-0 opacity-45 mix-blend-soft-light"
                style={{
                  ...mask,
                  backgroundImage:
                    "radial-gradient(circle at center, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 35%)",
                  backgroundSize: "220% 220%",
                }}
              />
              {/* violet rim light */}
              <div
                aria-hidden
                className="absolute inset-0 mix-blend-screen"
                style={{
                  ...mask,
                  backgroundImage:
                    "linear-gradient(90deg, rgba(167,139,250,0.22), transparent 25%)",
                }}
              />
            </div>
          </button>
        </div>

        {/* speech bubble */}
        <div
          className={`absolute top-[2%] left-[66%] rounded-2xl rounded-bl-sm bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-black shadow-xl transition-all duration-300 md:top-[4%] md:text-base ${
            bubble
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-2 scale-90 opacity-0"
          }`}
          role="status"
        >
          {bubble}
        </div>
      </div>
    </div>
  );
}
