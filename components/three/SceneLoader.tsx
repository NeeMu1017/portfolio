"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// three.js is only downloaded in the browser, after the page is interactive
const Scene = dynamic(() => import("./Scene"), { ssr: false });

type Config = { lowPower: boolean; reduced: boolean };

export default function SceneLoader() {
  const [config, setConfig] = useState<Config | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const lowPower =
      window.matchMedia("(max-width: 767px)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () => setConfig({ lowPower, reduced });

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* Pastel sky + sun glow (also shown before / without WebGL) */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#c7d2fe_0%,#ddd6fe_30%,#fbcfe8_65%,#fed7aa_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(40%_35%_at_80%_20%,rgba(255,255,255,0.75),transparent_70%)]" />
      {config && (
        <div className={`absolute inset-0 transition-opacity duration-[1500ms] ${visible ? "opacity-100" : "opacity-0"}`}>
          <Scene {...config} onReady={() => setVisible(true)} />
        </div>
      )}
      {/* Soft wash on the left keeps text readable over the 3D */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(251,248,255,0.55)_0%,rgba(251,248,255,0.15)_45%,transparent_65%)]" />
    </div>
  );
}
