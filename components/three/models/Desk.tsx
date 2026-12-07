"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import Avatar from "./Avatar";

const CODE_LINES: [number, number, string][] = [
  // [indent, width, colour]
  [0, 0.9, "#f472b6"],
  [0.15, 1.2, "#a78bfa"],
  [0.3, 0.7, "#6ee7b7"],
  [0.3, 1.0, "#fcd34d"],
  [0.15, 0.5, "#a78bfa"],
  [0, 0.35, "#f472b6"],
  [0, 1.1, "#93c5fd"],
];

function Screen({ width, height }: { width: number; height: number }) {
  const cursor = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (cursor.current) cursor.current.visible = Math.floor(s.clock.elapsedTime * 2) % 2 === 0;
  });
  const lh = height / (CODE_LINES.length + 2);
  return (
    <group>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#2e1065" />
      </mesh>
      {CODE_LINES.map(([indent, w, c], i) => (
        <mesh
          key={i}
          position={[-width / 2 + 0.15 + indent + (w * width) / 4, height / 2 - lh * (i + 1.2), 0.005]}
        >
          <planeGeometry args={[(w * width) / 2, lh * 0.38]} />
          <meshBasicMaterial color={c} />
        </mesh>
      ))}
      <mesh ref={cursor} position={[-width / 2 + 0.25, height / 2 - lh * (CODE_LINES.length + 1.2), 0.005]}>
        <planeGeometry args={[0.06, lh * 0.55]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Steam({ reduced }: { reduced: boolean }) {
  const puffs = useRef<THREE.Mesh[]>([]);
  useFrame((s) => {
    const t = reduced ? 0 : s.clock.elapsedTime;
    puffs.current.forEach((m, i) => {
      const p = (t * 0.35 + i / 3) % 1;
      m.position.set(Math.sin(p * 6 + i) * 0.06, 0.65 + p * 0.8, 0);
      m.scale.setScalar(0.08 + p * 0.12);
      (m.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - p);
    });
  });
  return (
    <>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => void (m && (puffs.current[i] = m))}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color="#ffffff" transparent depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}

/** Floating developer desk: laptop with live code, mug, plant, books and you. */
export default function Desk({ reduced }: { reduced: boolean }) {
  return (
    <group>
      {/* desk top */}
      <RoundedBox args={[6.4, 0.3, 3]} radius={0.14} position={[0, -0.15, 0]}>
        <meshStandardMaterial color="#faf7ff" roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[6.2, 0.18, 2.8]} radius={0.08} position={[0, -0.38, 0]}>
        <meshStandardMaterial color="#ddd6fe" roughness={0.6} />
      </RoundedBox>

      {/* you, behind the desk */}
      <group position={[-1.55, 1.75, -0.75]} scale={0.6}>
        <Avatar reduced={reduced} />
      </group>

      {/* laptop, facing the viewer */}
      <group position={[0.85, 0, 0.2]} rotation={[0, -0.25, 0]}>
        <RoundedBox args={[2.3, 0.1, 1.55]} radius={0.04} position={[0, 0.05, 0]}>
          <meshStandardMaterial color="#e9e3ff" roughness={0.4} metalness={0.1} />
        </RoundedBox>
        <group position={[0, 0.1, -0.74]} rotation={[-0.22, 0, 0]}>
          <RoundedBox args={[2.3, 1.5, 0.07]} radius={0.04} position={[0, 0.75, 0]}>
            <meshStandardMaterial color="#e9e3ff" roughness={0.4} metalness={0.1} />
          </RoundedBox>
          <group position={[0, 0.77, 0.04]}>
            <Screen width={2.08} height={1.3} />
          </group>
        </group>
      </group>

      {/* mug */}
      <group position={[2.55, 0, 0.75]}>
        <mesh position={[0, 0.32, 0]}>
          <cylinderGeometry args={[0.3, 0.27, 0.64, 32]} />
          <meshStandardMaterial color="#f9a8d4" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.26, 32]} />
          <meshStandardMaterial color="#7c4a2d" roughness={0.3} />
        </mesh>
        <mesh position={[0.32, 0.34, 0]}>
          <torusGeometry args={[0.15, 0.05, 12, 24]} />
          <meshStandardMaterial color="#f9a8d4" roughness={0.5} />
        </mesh>
        <Steam reduced={reduced} />
      </group>

      {/* plant */}
      <group position={[-2.6, 0, 0.75]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.3, 0.23, 0.5, 24]} />
          <meshStandardMaterial color="#fdba74" roughness={0.6} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.18, 0.75 + (i % 2) * 0.15, Math.sin(a) * 0.18]}
              rotation={[Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]}
              scale={[0.16, 0.42, 0.08]}
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial color={i % 2 ? "#86efac" : "#4ade80"} roughness={0.6} />
            </mesh>
          );
        })}
      </group>

      {/* books */}
      {[
        ["#c4b5fd", 0.18],
        ["#fbcfe8", 0.16],
        ["#99f6e4", 0.14],
      ].map(([c, h], i) => (
        <RoundedBox
          key={i}
          args={[1.05 - i * 0.08, h as number, 0.75]}
          radius={0.04}
          position={[2.45, 0.09 + i * 0.17, -0.65]}
          rotation={[0, 0.15 * (i - 1), 0]}
        >
          <meshStandardMaterial color={c as string} roughness={0.6} />
        </RoundedBox>
      ))}

      {/* little mint ball */}
      <mesh position={[-2.55, 0.3, -0.45]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#6ee7b7" roughness={0.35} />
      </mesh>
    </group>
  );
}
