"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const BARS: [number, number, string][] = [
  [0, 0.5, "#f472b6"],
  [0.2, 0.75, "#a78bfa"],
  [0.4, 0.45, "#6ee7b7"],
  [0.4, 0.6, "#fcd34d"],
  [0.2, 0.3, "#a78bfa"],
  [0, 0.2, "#f472b6"],
  [0, 0.7, "#93c5fd"],
  [0.2, 0.55, "#6ee7b7"],
];

/** Big pastel monitor with code + little "tech planets" orbiting around it. */
export default function CodeStation({ reduced }: { reduced: boolean }) {
  const orbit = useRef<THREE.Group>(null);
  const bars = useRef<THREE.Mesh[]>([]);

  useFrame((s) => {
    const t = reduced ? 0 : s.clock.elapsedTime;
    if (orbit.current) orbit.current.rotation.y = t * 0.35;
    // code "types" itself line by line
    const shown = Math.floor((t * 3) % (BARS.length + 4));
    bars.current.forEach((b, i) => b && (b.visible = reduced || i < shown));
  });

  const W = 3.6;
  const H = 2.2;
  const lh = H / (BARS.length + 1.5);

  return (
    <group>
      {/* stand */}
      <RoundedBox args={[1.6, 0.18, 1]} radius={0.08} position={[0, 0.09, 0]}>
        <meshStandardMaterial color="#faf7ff" roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.7, -0.1]}>
        <cylinderGeometry args={[0.1, 0.14, 1.2, 16]} />
        <meshStandardMaterial color="#ddd6fe" roughness={0.5} />
      </mesh>
      {/* monitor */}
      <RoundedBox args={[W + 0.3, H + 0.3, 0.2]} radius={0.1} position={[0, 2.35, 0]}>
        <meshStandardMaterial color="#ede9fe" roughness={0.45} />
      </RoundedBox>
      <group position={[0, 2.35, 0.11]}>
        <mesh>
          <planeGeometry args={[W, H]} />
          <meshBasicMaterial color="#1e1b4b" />
        </mesh>
        {BARS.map(([indent, w, c], i) => (
          <mesh
            key={i}
            ref={(m) => void (m && (bars.current[i] = m))}
            position={[-W / 2 + 0.25 + indent + (w * W) / 4, H / 2 - lh * (i + 1), 0.005]}
          >
            <planeGeometry args={[(w * W) / 2, lh * 0.4]} />
            <meshBasicMaterial color={c} />
          </mesh>
        ))}
      </group>

      {/* orbiting tech planets */}
      <group ref={orbit} position={[0, 2.35, 0]}>
        {[
          [2.9, 0.6, "#f9a8d4", 0.32],
          [-2.7, -0.4, "#6ee7b7", 0.26],
          [0.4, 1.7, "#fcd34d", 0.22],
          [-0.6, -1.6, "#93c5fd", 0.28],
        ].map(([x, y, c, r], i) => (
          <group key={i} position={[x as number, y as number, i % 2 ? 1.2 : -1.2]}>
            <mesh>
              <sphereGeometry args={[r as number, 24, 24]} />
              <meshStandardMaterial color={c as string} roughness={0.35} />
            </mesh>
            {i % 2 === 0 && (
              <mesh rotation={[1.2, 0.3, 0]}>
                <torusGeometry args={[(r as number) * 1.7, 0.02, 8, 48]} />
                <meshStandardMaterial color="#8b5cf6" />
              </mesh>
            )}
          </group>
        ))}
      </group>
    </group>
  );
}
