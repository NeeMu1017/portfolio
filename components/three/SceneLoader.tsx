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
      {/* Static glow so the page looks good before (or without) WebGL */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_30%,rgba(34,211,238,0.12),transparent_70%),radial-gradient(50%_60%_at_10%_90%,rgba(59,130,246,0.12),transparent_70%)]" />
      {config && (
        <div className={`absolute inset-0 transition-opacity duration-[1500ms] ${visible ? "opacity-100" : "opacity-0"}`}>
          <Scene {...config} onReady={() => setVisible(true)} />
        </div>
      )}
      {/* Vignette keeps text readable on top of the particles */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,transparent_40%,rgba(3,8,23,0.85)_100%)]" />
    </div>
  );
}
