"use client";

/**
 * Full-body clay-style 3D character of you.
 *  - the whole body turns with the mouse (left/right), like scrubbing a turntable
 *  - head + eyes look at the cursor
 *  - breathes, blinks, waves when the page opens, waves + jumps when clicked
 * Colours / hair / glasses come from profile.avatar in data/profile.ts.
 */

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { profile } from "@/data/profile";
import { actions, pointer } from "./pointer";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function Clay({
  color,
  rough = 0.55,
  coat = 0.15,
}: {
  color: THREE.ColorRepresentation;
  rough?: number;
  coat?: number;
}) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={rough}
      sheen={0.4}
      sheenRoughness={0.6}
      clearcoat={coat}
    />
  );
}

function Head({
  pupils,
  eyes,
}: {
  pupils: React.RefObject<THREE.Group | null>;
  eyes: React.RefObject<THREE.Group | null>;
}) {
  const a = profile.avatar;
  const skin = useMemo(() => new THREE.Color(a.skin), [a.skin]);
  const skinShade = useMemo(
    () => new THREE.Color(a.skin).multiplyScalar(0.86),
    [a.skin],
  );

  // hair clumps make a soft quiff on top
  const clumps: [number, number, number, number][] = [
    [-0.45, 0.78, 0.38, 0.42],
    [-0.1, 0.92, 0.42, 0.45],
    [0.28, 0.86, 0.36, 0.4],
    [0.55, 0.62, 0.22, 0.34],
    [-0.62, 0.55, 0.15, 0.32],
    [0.05, 0.95, 0.05, 0.42],
  ];

  return (
    <group>
      {/* face */}
      <mesh scale={[1, 1.06, 0.96]}>
        <sphereGeometry args={[1, 64, 64]} />
        <Clay color={skin} rough={0.5} />
      </mesh>
      {/* ears */}
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          position={[s * 0.97, 0.02, -0.05]}
          scale={[0.42, 0.85, 0.65]}
        >
          <sphereGeometry args={[0.26, 24, 24]} />
          <Clay color={skinShade} />
        </mesh>
      ))}

      {/* hair: back cap + clumps */}
      <mesh rotation={[-0.5, 0, 0]} scale={[1.05, 1.1, 1.06]}>
        <sphereGeometry
          args={[1.0, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.45]}
        />
        <Clay color={a.hair} rough={0.9} coat={0} />
      </mesh>
      {clumps.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1.1, 0.7, 0.9]}>
          <sphereGeometry args={[r, 24, 24]} />
          <Clay color={a.hair} rough={0.9} coat={0} />
        </mesh>
      ))}

      {/* eyebrows */}
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          position={[s * 0.36, 0.42, 0.88]}
          rotation={[0.1, 0, Math.PI / 2 + s * -0.15]}
        >
          <capsuleGeometry args={[0.055, 0.24, 6, 12]} />
          <Clay color={a.hair} rough={0.9} coat={0} />
        </mesh>
      ))}

      {/* eyes: white + pupils that follow the cursor (group squashes to blink) */}
      <group ref={eyes} position={[0, 0.12, 0]}>
        <group position={[0, -0.12, 0]}>
          {[-1, 1].map((s) => (
            <mesh
              key={s}
              position={[s * 0.35, 0.12, 0.84]}
              scale={[1, 1.18, 0.55]}
            >
              <sphereGeometry args={[0.18, 32, 32]} />
              <meshPhysicalMaterial
                color="#ffffff"
                roughness={0.15}
                clearcoat={1}
              />
            </mesh>
          ))}
          <group ref={pupils}>
            {[-1, 1].map((s) => (
              <group key={s} position={[s * 0.35, 0.1, 0.93]}>
                <mesh>
                  <sphereGeometry args={[0.11, 24, 24]} />
                  <meshPhysicalMaterial
                    color={a.eyes}
                    roughness={0.1}
                    clearcoat={1}
                  />
                </mesh>
                <mesh position={[0.04, 0.045, 0.09]}>
                  <sphereGeometry args={[0.033, 12, 12]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      </group>

      {/* glasses */}
      {a.glasses && (
        <group position={[0, 0.12, 1.0]}>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.36, 0, 0]}>
              <torusGeometry args={[0.25, 0.035, 12, 40]} />
              <meshStandardMaterial color="#111" roughness={0.3} />
            </mesh>
          ))}
          <mesh>
            <boxGeometry args={[0.22, 0.045, 0.045]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        </group>
      )}

      {/* nose */}
      <mesh position={[0, -0.1, 0.97]} scale={[1, 0.85, 0.85]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <Clay color={skinShade} />
      </mesh>

      {/* smile with teeth */}
      <group position={[0, -0.38, 0.86]} rotation={[0.25, 0, 0]}>
        <mesh scale={[1, 0.62, 0.4]}>
          <sphereGeometry
            args={[0.24, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]}
          />
          <meshStandardMaterial
            color="#5b1a2a"
            roughness={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.02, 0.02]} scale={[1, 0.35, 0.3]}>
          <sphereGeometry
            args={[0.2, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 4]}
          />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* cheeks */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.6, -0.18, 0.74]} scale={[1, 0.65, 0.3]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial
            color="#fb7185"
            transparent
            opacity={0.3}
            roughness={0.9}
          />
        </mesh>
      ))}

      {/* beard */}
      {a.beard && (
        <mesh scale={[1.03, 1.09, 1.0]}>
          <sphereGeometry
            args={[
              1.0,
              48,
              32,
              Math.PI * 0.08,
              Math.PI * 0.84,
              Math.PI * 0.6,
              Math.PI * 0.4,
            ]}
          />
          <Clay color={a.hair} rough={0.95} coat={0} />
        </mesh>
      )}
    </group>
  );
}

function Arm({
  side,
  armRef,
}: {
  side: 1 | -1;
  armRef: React.RefObject<THREE.Group | null>;
}) {
  const a = profile.avatar;
  return (
    <group ref={armRef} position={[side * 0.64, 1.96, 0]}>
      {/* sleeve */}
      <mesh position={[0, -0.42, 0]}>
        <capsuleGeometry args={[0.16, 0.62, 8, 20]} />
        <Clay color={a.shirt} rough={0.7} />
      </mesh>
      {/* cuff */}
      <mesh position={[0, -0.82, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.14, 0.045, 10, 24]} />
        <Clay color={a.shirtAccent} rough={0.7} />
      </mesh>
      {/* hand */}
      <mesh position={[0, -0.98, 0]} scale={[1, 1.1, 0.85]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <Clay color={a.skin} rough={0.5} />
      </mesh>
    </group>
  );
}

export default function Character({ reduced }: { reduced: boolean }) {
  const a = profile.avatar;
  const root = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const k = reduced ? 1 : Math.min(1, delta * 5);

    // whole body turns with horizontal mouse position (turntable feel)
    if (root.current) {
      root.current.rotation.y = lerp(
        root.current.rotation.y,
        pointer.x * 1.5,
        k * 0.8,
      );
      const jumpP = (t - actions.jump) / 0.65;
      const jump =
        jumpP > 0 && jumpP < 1 ? Math.sin(Math.PI * jumpP) * 0.45 : 0;
      root.current.position.y = jump;
    }
    // breathing + slight sway
    if (torso.current) {
      torso.current.scale.y = 1 + Math.sin(t * 2.2) * 0.012;
      torso.current.rotation.z = Math.sin(t * 0.9) * 0.025;
    }
    // head looks toward the cursor
    if (head.current) {
      head.current.rotation.y = lerp(
        head.current.rotation.y,
        pointer.x * 0.5,
        k,
      );
      head.current.rotation.x = lerp(
        head.current.rotation.x,
        pointer.y * 0.45 - 0.05,
        k,
      );
      head.current.rotation.z = Math.sin(t * 1.1) * 0.04;
    }
    if (pupils.current) {
      pupils.current.position.x = lerp(
        pupils.current.position.x,
        pointer.x * 0.08,
        k,
      );
      pupils.current.position.y = lerp(
        pupils.current.position.y,
        -pointer.y * 0.06,
        k,
      );
    }
    // blink
    if (eyes.current) eyes.current.scale.y = t % 3.7 > 3.58 ? 0.08 : 1;

    // arms: idle swing, right arm waves on load and on click
    const waving = t < 3.2 || t - actions.wave < 2.2;
    if (armR.current) {
      const target = waving
        ? 2.55 + Math.sin(t * 11) * 0.32
        : 0.12 + Math.sin(t * 1.4) * 0.04;
      armR.current.rotation.z = lerp(armR.current.rotation.z, target, k * 0.9);
      armR.current.rotation.x = lerp(
        armR.current.rotation.x,
        waving ? -0.2 : 0,
        k,
      );
    }
    if (armL.current) {
      armL.current.rotation.z = -0.07 - Math.sin(t * 1.4) * 0.03;
    }
  });

  return (
    <group ref={root}>
      {/* shoes */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.27, 0, 0.06]}>
          <RoundedBox
            args={[0.42, 0.24, 0.72]}
            radius={0.11}
            position={[0, 0.12, 0.04]}
          >
            <Clay color={a.shoes} rough={0.45} />
          </RoundedBox>
          <RoundedBox
            args={[0.44, 0.07, 0.74]}
            radius={0.03}
            position={[0, 0.035, 0.04]}
          >
            <Clay color={a.shirtAccent} rough={0.5} />
          </RoundedBox>
        </group>
      ))}
      {/* legs */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.27, 0.68, 0]}>
          <capsuleGeometry args={[0.19, 0.62, 8, 20]} />
          <Clay color={a.pants} rough={0.75} />
        </mesh>
      ))}

      {/* torso group (breathes) */}
      <group ref={torso} position={[0, 1.05, 0]}>
        <group position={[0, -1.05, 0]}>
          {/* hips (mostly hidden under the hoodie) */}
          <RoundedBox
            args={[0.86, 0.3, 0.56]}
            radius={0.14}
            position={[0, 0.98, 0]}
          >
            <Clay color={a.pants} rough={0.75} />
          </RoundedBox>
          {/* hoodie body */}
          <RoundedBox
            args={[1.12, 1.12, 0.78]}
            radius={0.34}
            smoothness={6}
            position={[0, 1.6, 0]}
          >
            <Clay color={a.shirt} rough={0.7} />
          </RoundedBox>
          {/* hoodie hem */}
          <RoundedBox
            args={[1.1, 0.16, 0.76]}
            radius={0.07}
            position={[0, 1.06, 0]}
          >
            <Clay
              color={new THREE.Color(a.shirt).multiplyScalar(0.88)}
              rough={0.7}
            />
          </RoundedBox>
          {/* hoodie pocket */}
          <RoundedBox
            args={[0.6, 0.24, 0.1]}
            radius={0.05}
            position={[0, 1.38, 0.38]}
          >
            <Clay color={a.shirtAccent} rough={0.7} />
          </RoundedBox>
          {/* hood behind the neck */}
          <mesh
            position={[0, 2.12, -0.12]}
            rotation={[Math.PI / 2 + 0.35, 0, 0]}
          >
            <torusGeometry args={[0.36, 0.13, 14, 36]} />
            <Clay color={a.shirt} rough={0.7} />
          </mesh>
          {/* drawstrings */}
          {[-1, 1].map((s) => (
            <mesh
              key={s}
              position={[s * 0.12, 1.88, 0.42]}
              rotation={[0.15, 0, 0]}
            >
              <capsuleGeometry args={[0.02, 0.22, 4, 8]} />
              <Clay color={a.shirtAccent} />
            </mesh>
          ))}
          {/* neck */}
          <mesh position={[0, 2.18, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.24, 20]} />
            <Clay color={new THREE.Color(a.skin).multiplyScalar(0.86)} />
          </mesh>

          <Arm side={-1} armRef={armL} />
          <Arm side={1} armRef={armR} />

          {/* head (scaled clay head) */}
          <group ref={head} position={[0, 2.78, 0]}>
            <group scale={0.58}>
              <Head pupils={pupils} eyes={eyes} />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
