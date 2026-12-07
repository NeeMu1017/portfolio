"use client";

/**
 * Hero character that turns to follow the mouse, scrubbing through a 360° turntable
 * sprite (frames rendered from a video, background removed, packed into one image).
 *  - mouse left / right → he turns that way (centre = facing you)
 *  - click → full 360° spin + speech bubble
 *  - breathes gently; greets on load
 */

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export default function CharacterTurntable({
  onError,
}: {
  onError: () => void;
}) {
  const c = profile.heroCharacter;
  const rows = Math.ceil(c.frames / c.columns);
  const frameRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const spin = useRef<{ start: number; from: number } | null>(null);
  const spinRequested = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const clicks = useRef(0);
  const hideTimer = useRef<number | undefined>(undefined);

  // preload the sprite; fall back to the 3D character if it's missing
  useEffect(() => {
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.onerror = () => onError();
    img.src = c.sprite;
  }, [c.sprite, onError]);

  // greet once it appears
  useEffect(() => {
    if (!loaded) return;
    const show = setTimeout(() => setBubble(c.greeting), 700);
    const hide = setTimeout(() => setBubble(null), 4000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [loaded, c.greeting]);

  // mouse → angle → frame
  useEffect(() => {
    if (!loaded) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const step = 360 / (c.frames - 1); // last frame ≈ first frame (full turn)
    let target = 0;
    let angle = 0;
    let raf = 0;
    let shown = -1;
    // touch screens have no hover: sway gently on their own
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const setFrame = (deg: number) => {
      const n = c.frames - 1;
      const i = ((Math.round(deg / step) % n) + n) % n;
      if (i === shown || !frameRef.current) return;
      shown = i;
      const col = i % c.columns;
      const row = Math.floor(i / c.columns);
      frameRef.current.style.backgroundPosition = `${(col / (c.columns - 1)) * 100}% ${(row / (rows - 1)) * 100}%`;
    };

    const onMove = (e: PointerEvent) => {
      // cursor left of centre → frames that turn him to his right (towards the cursor)
      target = -(e.clientX / window.innerWidth - 0.5) * 160;
    };

    const tick = (now: number) => {
      if (spinRequested.current && !spin.current) {
        spinRequested.current = false;
        spin.current = { start: now, from: angle };
      }
      if (spin.current) {
        const p = Math.min(1, (now - spin.current.start) / 1100);
        const ease = 1 - Math.pow(1 - p, 3);
        angle = spin.current.from + ease * 360;
        if (p >= 1) {
          spin.current = null;
          angle = angle - 360;
        }
      } else {
        if (coarse && !reduced) target = Math.sin(now / 1600) * 35;
        angle += (target - angle) * (reduced ? 1 : 0.12);
      }
      setFrame(angle);
      if (shadowRef.current) {
        const side = Math.abs(Math.sin((angle * Math.PI) / 180));
        shadowRef.current.style.transform = `scaleX(${1 - side * 0.35})`;
      }
      raf = requestAnimationFrame(tick);
    };

    setFrame(0);
    if (!reduced)
      window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [loaded, c.frames, c.columns, rows]);

  const onClick = () => {
    spinRequested.current = true;
    const line = c.clickLines[clicks.current % c.clickLines.length];
    clicks.current += 1;
    setBubble(line);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setBubble(null), 2400);
  };

  return (
    <div className="pointer-events-none absolute inset-x-0 top-[9vh] bottom-[38vh] flex justify-center md:inset-y-0 md:right-[4vw] md:left-auto md:w-[46vw] md:items-center">
      <div
        className={`relative h-full max-h-[78vh] transition-opacity duration-700 md:h-[78vh] ${loaded ? "opacity-100" : "opacity-0"}`}
        style={{ aspectRatio: `${c.frameWidth} / ${c.frameHeight}` }}
      >
        {/* glow behind */}
        <div className="absolute top-[15%] left-1/2 h-[60%] w-[220%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,122,89,0.32),rgba(167,139,250,0.22)_55%,transparent)] blur-2xl" />
        {/* floor shadow */}
        <div
          ref={shadowRef}
          className="absolute bottom-[-1%] left-1/2 -ml-[60%] h-[5%] w-[120%] rounded-[50%] bg-black/55 blur-md"
        />

        <button
          type="button"
          onClick={onClick}
          aria-label="Spin Nirmal's character"
          className="pointer-events-auto relative block h-full w-full cursor-pointer outline-none"
        >
          <div
            ref={frameRef}
            role="img"
            aria-label={c.alt}
            className="char-breathe h-full w-full"
            style={{
              backgroundImage: `url(${c.sprite})`,
              backgroundSize: `${c.columns * 100}% ${rows * 100}%`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "0% 0%",
              filter: "drop-shadow(0 30px 40px rgba(10,4,30,0.5))",
            }}
          />
        </button>

        {/* speech bubble */}
        <div
          className={`absolute top-[1%] left-[78%] rounded-2xl rounded-bl-sm bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-black shadow-xl transition-all duration-300 md:top-[3%] md:text-base ${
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
