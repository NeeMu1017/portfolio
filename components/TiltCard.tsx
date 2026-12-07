"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Glow colour for the border highlight (defaults to the accent colour) */
  glow?: string;
  max?: number;
  style?: CSSProperties;
};

/** Card that tilts toward the mouse and shows a border glow under the cursor. */
export default function TiltCard({ children, className = "", glow, max = 8, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-4px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`glow-card transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ ...(glow ? ({ "--glow": glow } as CSSProperties) : {}), ...style }}
    >
      {children}
    </div>
  );
}
