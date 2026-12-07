"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const L = 1.9; // string length
const TOP = 2.8; // height of the top bars
const BALL = 0.3;

/** Newton's cradle — momentum passes from the left ball to the right ball. */
function NewtonsCradle({ reduced }: { reduced: boolean }) {
  const pivots = useRef<THREE.Group[]>([]);
  useFrame((s) => {
    const t = reduced ? 0.4 : s.clock.elapsedTime;
    const ph = Math.sin(t * 3.4);
    const amp = 0.62;
    pivots.current.forEach((p, i) => {
      if (!p) return;
      if (i === 0) p.rotation.z = Math.min(0, ph) * amp;
      else if (i === 4) p.rotation.z = Math.max(0, ph) * amp;
      else p.rotation.z = 0;
    });
  });

  const frame = "#c4b5fd";
  const strAngle = Math.atan(0.6 / L);
  const strLen = Math.sqrt(L * L + 0.36);

  return (
    <group>
      <RoundedBox args={[4.4, 0.28, 2]} radius={0.12} position={[0, 0.14, 0]}>
        <meshStandardMaterial color="#faf7ff" roughness={0.5} />
      </RoundedBox>
      {/* frame: four posts + two top bars */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <mesh key={`${sx}${sz}`} position={[sx * 1.85, TOP / 2 + 0.14, sz * 0.6]}>
            <cylinderGeometry args={[0.06, 0.06, TOP, 16]} />
            <meshStandardMaterial color={frame} metalness={0.4} roughness={0.3} />
          </mesh>
        )),
      )}
      {[-1, 1].map((sz) => (
        <mesh key={sz} position={[0, TOP + 0.14, sz * 0.6]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 3.76, 16]} />
          <meshStandardMaterial color={frame} metalness={0.4} roughness={0.3} />
        </mesh>
      ))}

      {/* balls on V-strings */}
      {[-2, -1, 0, 1, 2].map((k, i) => (
        <group
          key={k}
          position={[k * BALL * 2, TOP + 0.14, 0]}
          ref={(g) => void (g && (pivots.current[i] = g))}
        >
          {[-1, 1].map((sz) => (
            <mesh key={sz} position={[0, -L / 2, sz * 0.3]} rotation={[sz * strAngle, 0, 0]}>
              <cylinderGeometry args={[0.008, 0.008, strLen, 6]} />
              <meshBasicMaterial color="#6d28d9" />
            </mesh>
          ))}
          <mesh position={[0, -L, 0]}>
            <sphereGeometry args={[BALL, 32, 32]} />
            <meshStandardMaterial color="#e9d5ff" metalness={0.25} roughness={0.2} emissive="#a78bfa" emissiveIntensity={0.15} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Clay atom: nucleus + three orbits with electrons. */
function Atom({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const electrons = useRef<THREE.Mesh[]>([]);
  const tilts = [0, Math.PI / 3, (2 * Math.PI) / 3];

  useFrame((s) => {
    const t = reduced ? 0 : s.clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * 0.3;
    electrons.current.forEach((e, i) => {
      if (!e) return;
      const a = t * (1.4 + i * 0.3) + i * 2;
      const x = Math.cos(a) * 1.1;
      const y = Math.sin(a) * 0.42;
      const th = tilts[i];
      e.position.set(x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th), 0);
    });
  });

  const nucleus: [number, number, number, string][] = [
    [0, 0, 0, "#f472b6"],
    [0.18, 0.1, 0.05, "#a78bfa"],
    [-0.15, 0.12, -0.08, "#f472b6"],
    [0.05, -0.16, 0.1, "#a78bfa"],
    [-0.1, -0.08, 0.16, "#f9a8d4"],
    [0.12, 0.02, -0.17, "#c4b5fd"],
  ];

  return (
    <group ref={group}>
      {nucleus.map(([x, y, z, c], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshStandardMaterial color={c} roughness={0.4} />
        </mesh>
      ))}
      {tilts.map((th, i) => (
        <group key={i} rotation={[0, 0, th]}>
          <mesh scale={[1.1, 0.42, 1]}>
            <torusGeometry args={[1, 0.018, 8, 80]} />
            <meshStandardMaterial color="#8b5cf6" roughness={0.4} />
          </mesh>
        </group>
      ))}
      {tilts.map((_, i) => (
        <mesh key={i} ref={(m) => void (m && (electrons.current[i] = m))}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#6ee7b7" emissive="#6ee7b7" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export default function PhysicsLab({ reduced }: { reduced: boolean }) {
  return (
    <group>
      <NewtonsCradle reduced={reduced} />
      <group position={[2.3, 3.0, -0.6]} scale={0.85}>
        <Atom reduced={reduced} />
      </group>
    </group>
  );
}
