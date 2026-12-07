"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Soft cloud texture drawn on a canvas (no image download needed). */
function makeCloudTexture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const puffs = [
    [0.5, 0.58, 0.3],
    [0.32, 0.62, 0.22],
    [0.68, 0.62, 0.22],
    [0.42, 0.45, 0.22],
    [0.6, 0.47, 0.2],
    [0.2, 0.68, 0.14],
    [0.8, 0.68, 0.14],
  ];
  for (const [x, y, r] of puffs) {
    const g = ctx.createRadialGradient(x * size, y * size, 0, x * size, y * size, r * size);
    g.addColorStop(0, "rgba(255,255,255,0.95)");
    g.addColorStop(0.6, "rgba(255,255,255,0.6)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x * size, y * size, r * size, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export default function Clouds({
  count,
  top,
  bottom,
  reduced,
}: {
  count: number;
  top: number;
  bottom: number;
  reduced: boolean;
}) {
  const tex = useMemo(() => makeCloudTexture(), []);
  const refs = useRef<THREE.Sprite[]>([]);
  const clouds = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: count }, () => {
      const front = r() < 0.18;
      return {
        x: (r() - 0.5) * 26,
        y: top - r() * (top - bottom),
        z: front ? 2 + r() * 2 : -4 - r() * 10,
        s: front ? 2.5 + r() * 2.5 : 5 + r() * 9,
        speed: 0.05 + r() * 0.15,
        opacity: front ? 0.35 : 0.55 + r() * 0.4,
      };
    });
  }, [count, top, bottom]);

  useFrame((s) => {
    if (reduced) return;
    const t = s.clock.elapsedTime;
    refs.current.forEach((sp, i) => {
      if (!sp) return;
      const c = clouds[i];
      sp.position.x = ((c.x + t * c.speed + 16) % 32) - 16;
    });
  });

  return (
    <>
      {clouds.map((c, i) => (
        <sprite
          key={i}
          ref={(sp) => void (sp && (refs.current[i] = sp))}
          position={[c.x, c.y, c.z]}
          scale={[c.s, c.s * 0.6, 1]}
        >
          <spriteMaterial map={tex} transparent opacity={c.opacity} depthWrite={false} toneMapped={false} />
        </sprite>
      ))}
    </>
  );
}

/** A fluffy cloud "island" for a model to sit on. */
export function CloudBase({ width = 6 }: { width?: number }) {
  const tex = useMemo(() => makeCloudTexture(), []);
  const puffs = useMemo(() => {
    const r = rng(5);
    return Array.from({ length: 7 }, (_, i) => ({
      x: (i / 6 - 0.5) * width + (r() - 0.5) * 0.6,
      y: -0.7 - r() * 0.5,
      z: (r() - 0.5) * 1.5,
      s: 2.2 + r() * 1.8,
    }));
  }, [width]);
  return (
    <>
      {puffs.map((p, i) => (
        <sprite key={i} position={[p.x, p.y, p.z]} scale={[p.s, p.s * 0.6, 1]}>
          <spriteMaterial map={tex} transparent opacity={0.95} depthWrite={false} toneMapped={false} />
        </sprite>
      ))}
    </>
  );
}
