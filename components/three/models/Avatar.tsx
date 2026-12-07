"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { profile } from "@/data/profile";
import { pointer } from "../useScrollStage";

/** Memoji-style cartoon of you. Colours and options come from profile.avatar. */
export default function Avatar({ reduced }: { reduced: boolean }) {
  const a = profile.avatar;
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const arm = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);

  const skin = new THREE.Color(a.skin);
  const skinShade = skin.clone().multiplyScalar(0.85);

  useFrame((state) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    // head follows the mouse a little
    if (head.current) {
      head.current.rotation.y += (pointer.x * 0.7 - head.current.rotation.y) * 0.08;
      head.current.rotation.x += (pointer.y * 0.35 - head.current.rotation.x) * 0.08;
      head.current.rotation.z = Math.sin(t * 1.3) * 0.04;
    }
    // blink every ~4s
    if (eyes.current) {
      const b = t % 4;
      eyes.current.scale.y = b > 3.85 ? 0.1 : 1;
    }
    // wave: bursts of waving, then rest
    if (arm.current) {
      const cycle = t % 5;
      const waving = cycle < 2.2;
      const target = waving ? 2.6 + Math.sin(t * 9) * 0.35 : 0.3;
      arm.current.rotation.z += (target - arm.current.rotation.z) * 0.12;
    }
    if (body.current) body.current.position.y = Math.sin(t * 1.6) * 0.04;
  });

  return (
    <group ref={body}>
      {/* torso (hoodie) */}
      <mesh position={[0, -2.05, 0]} scale={[1, 1, 0.75]}>
        <capsuleGeometry args={[0.85, 0.7, 8, 24]} />
        <meshStandardMaterial color={a.shirt} roughness={0.7} />
      </mesh>
      {/* hoodie collar */}
      <mesh position={[0, -1.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.12, 12, 32]} />
        <meshStandardMaterial color={new THREE.Color(a.shirt).multiplyScalar(0.85)} roughness={0.7} />
      </mesh>
      {/* neck */}
      <mesh position={[0, -1.12, 0]}>
        <cylinderGeometry args={[0.3, 0.32, 0.4, 24]} />
        <meshStandardMaterial color={skinShade} roughness={0.6} />
      </mesh>
      {/* resting arm */}
      <mesh position={[-1.0, -2.1, 0.1]} rotation={[0, 0, 0.18]}>
        <capsuleGeometry args={[0.24, 0.9, 8, 16]} />
        <meshStandardMaterial color={a.shirt} roughness={0.7} />
      </mesh>
      {/* waving arm (pivot at shoulder) */}
      <group ref={arm} position={[0.88, -1.55, 0]} rotation={[0, 0, 0.3]}>
        <mesh position={[0, -0.6, 0]}>
          <capsuleGeometry args={[0.24, 0.9, 8, 16]} />
          <meshStandardMaterial color={a.shirt} roughness={0.7} />
        </mesh>
        <mesh position={[0, -1.3, 0]}>
          <sphereGeometry args={[0.27, 24, 24]} />
          <meshStandardMaterial color={skin} roughness={0.6} />
        </mesh>
      </group>

      {/* head */}
      <group ref={head}>
        <mesh scale={[1, 1.08, 0.98]}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial color={skin} roughness={0.55} />
        </mesh>
        {/* ears */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.98, 0.0, -0.05]} scale={[0.45, 0.9, 0.7]}>
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshStandardMaterial color={skinShade} roughness={0.6} />
          </mesh>
        ))}

        {/* hair */}
        <mesh rotation={[-0.42, 0, 0]} scale={[1.04, 1.1, 1.04]}>
          <sphereGeometry args={[1.02, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
          <meshStandardMaterial color={a.hair} roughness={0.8} />
        </mesh>
        {a.hairStyle === "side" && (
          <mesh position={[-0.28, 0.78, 0.5]} rotation={[0.5, 0, 0.45]} scale={[0.85, 0.32, 0.5]}>
            <sphereGeometry args={[0.8, 32, 24]} />
            <meshStandardMaterial color={a.hair} roughness={0.8} />
          </mesh>
        )}
        {a.hairStyle === "spiky" &&
          [-0.5, -0.2, 0.1, 0.4].map((x, i) => (
            <mesh key={i} position={[x, 1.05, 0.25 - Math.abs(x) * 0.3]} rotation={[0.4, 0, -x * 0.6]}>
              <coneGeometry args={[0.22, 0.55, 12]} />
              <meshStandardMaterial color={a.hair} roughness={0.8} />
            </mesh>
          ))}

        {/* eyebrows */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.36, 0.44, 0.88]} rotation={[0, 0, Math.PI / 2 + s * -0.12]}>
            <capsuleGeometry args={[0.05, 0.22, 6, 12]} />
            <meshStandardMaterial color={a.hair} roughness={0.8} />
          </mesh>
        ))}

        {/* eyes */}
        <group ref={eyes} position={[0, 0.12, 0]}>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.36, 0, 0.86]}>
              <mesh scale={[1, 1.15, 0.6]}>
                <sphereGeometry args={[0.17, 24, 24]} />
                <meshStandardMaterial color="#ffffff" roughness={0.3} />
              </mesh>
              <mesh position={[0, -0.01, 0.08]}>
                <sphereGeometry args={[0.105, 20, 20]} />
                <meshStandardMaterial color={a.eyes} roughness={0.2} />
              </mesh>
              <mesh position={[0.04, 0.04, 0.17]}>
                <sphereGeometry args={[0.032, 10, 10]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>
          ))}
        </group>

        {/* glasses */}
        {a.glasses && (
          <group position={[0, 0.12, 1.0]}>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.36, 0, 0]}>
                <torusGeometry args={[0.24, 0.03, 10, 32]} />
                <meshStandardMaterial color="#1f1645" />
              </mesh>
            ))}
            <mesh>
              <boxGeometry args={[0.25, 0.04, 0.04]} />
              <meshStandardMaterial color="#1f1645" />
            </mesh>
          </group>
        )}

        {/* nose */}
        <mesh position={[0, -0.1, 0.98]} scale={[1, 0.8, 0.8]}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial color={skinShade} roughness={0.6} />
        </mesh>

        {/* smile */}
        <mesh position={[0, -0.36, 0.9]} rotation={[0.15, 0, Math.PI]}>
          <torusGeometry args={[0.2, 0.045, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#7a2e3a" roughness={0.5} />
        </mesh>

        {/* cheeks */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.58, -0.2, 0.78]} scale={[1, 0.7, 0.3]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#f472b6" transparent opacity={0.35} roughness={0.8} />
          </mesh>
        ))}

        {/* beard */}
        {a.beard && (
          <mesh scale={[1.02, 1.1, 1.0]}>
            <sphereGeometry args={[1.0, 48, 32, Math.PI * 0.05, Math.PI * 0.9, Math.PI * 0.6, Math.PI * 0.4]} />
            <meshStandardMaterial color={a.hair} roughness={0.9} />
          </mesh>
        )}
      </group>
    </group>
  );
}
