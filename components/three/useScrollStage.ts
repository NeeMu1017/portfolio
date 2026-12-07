"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll position mapped to "stages":
 *   0 = hero, 1 = physics section, 2 = skills section and below.
 * Also returns overall page progress (0–1).
 */
export function useScrollStage() {
  const stage = useRef(0);
  const page = useRef(0);

  useEffect(() => {
    let physTop = 0;
    let skillsTop = 0;

    const measure = () => {
      const y = window.scrollY;
      const phys = document.getElementById("physics");
      const skills = document.getElementById("skills");
      physTop = phys ? phys.getBoundingClientRect().top + y : window.innerHeight * 2;
      skillsTop = skills ? skills.getBoundingClientRect().top + y : physTop * 2;
    };

    const update = () => {
      // 0 at the very top; reaches 1 / 2 when that section's top is a quarter down the screen
      const y = window.scrollY;
      const a = Math.max(1, physTop - window.innerHeight * 0.25);
      const b = Math.max(a + 1, skillsTop - window.innerHeight * 0.25);
      if (y < a) stage.current = y / a;
      else if (y < b) stage.current = 1 + (y - a) / (b - a);
      else stage.current = 2;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      page.current = max > 0 ? window.scrollY / max : 0;
    };

    measure();
    update();
    const onResize = () => {
      measure();
      update();
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    const t = setTimeout(onResize, 1500); // fonts/images may shift layout
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      clearTimeout(t);
    };
  }, []);

  return { stage, page };
}

/** Shared pointer position (-0.5 … 0.5), updated by the scene. */
export const pointer = { x: 0, y: 0 };
