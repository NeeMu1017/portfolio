"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Page-wide scroll animations:
 *  [data-reveal]  fades + slides in when it enters the viewport (staggered in batches)
 *  [data-line]    timeline line that fills as you scroll past it
 */
export default function Reveals() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    if (reduced) {
      gsap.set(items, { opacity: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { opacity: 0, y: 48, filter: "blur(8px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1,
              ease: "power3.out",
              stagger: 0.09,
              clearProps: "filter,transform",
            },
          ),
      });

      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: line.parentElement, start: "top 75%", end: "bottom 60%", scrub: true },
          },
        );
      });
    });

    // Layout can shift after fonts/images load
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 1200);
    return () => {
      clearTimeout(refresh);
      ctx.revert();
    };
  }, []);

  return null;
}
