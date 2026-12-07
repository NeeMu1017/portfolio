"use client";

import { useEffect, useState } from "react";

/** Reveals `text` one character at a time after `startDelay` ms. */
export function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // reduced motion: show the whole line straight away
    const instant = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(
      () => {
        if (instant) {
          setCount(text.length);
          return;
        }
        interval = setInterval(() => {
          setCount((c) => {
            if (c >= text.length) {
              clearInterval(interval);
              return c;
            }
            return c + 1;
          });
        }, speed);
      },
      instant ? 0 : startDelay,
    );
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return { displayed: text.slice(0, count), done: count >= text.length };
}
