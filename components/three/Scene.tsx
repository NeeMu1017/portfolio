"use client";

/**
 * Dreamy pastel 3D world. The camera glides down through three "stations"
 * as you scroll:
 *   hero    → floating developer desk with your cartoon avatar
 *   physics → Newton's cradle + atom
 *   skills+ → code monitor with orbiting tech planets
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { useEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { pointer, useScrollStage } from "./useScrollStage";
import Desk from "./models/Desk";
import PhysicsLab from "./models/PhysicsLab";
import CodeStation from "./models/CodeStation";
import Clouds, { CloudBase } from "./models/Clouds";

type SceneProps = {
  /** small screen or weak device: fewer clouds, lower resolution */
  lowPower: boolean;
  reduced: boolean;
  onReady?: () => void;
};

const GAP = 12; // vertical distance between stations

/* Positions a station on the right (desktop) or top (phone) and gives it a slow turn. */
function Station({
  index,
  children,
  reduced,
  shadowWidth = 7,
  lift = 0,
}: {
  index: number;
  children: ReactNode;
  reduced: boolean;
  shadowWidth?: number;
  /** extra vertical offset on desktop for taller models */
  lift?: number;
}) {
  const g = useRef<THREE.Group>(null);
  const narrow = useThree((s) => s.size.width) < 768;

  useFrame((state) => {
    if (!g.current) return;
    const vw = state.viewport.getCurrentViewport(state.camera, [0, -index * GAP, 0]).width;
    const scale = narrow ? Math.min(0.5, vw / 11) : Math.min(0.72, vw / 18);
    const x = narrow ? 0 : Math.min(3.3, vw * 0.5 - 3.9 * scale);
    const y = -index * GAP + (narrow ? 2.4 : -0.5 + lift);
    g.current.position.set(x, y, 0);
    g.current.scale.setScalar(scale);
    const t = reduced ? 0 : state.clock.elapsedTime;
    g.current.rotation.y = -0.45 + Math.sin(t * 0.25) * 0.12 + pointer.x * 0.25;
  });

  return (
    <group ref={g}>
      <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.08} floatIntensity={0.35}>
        {children}
        <ContactShadows
          position={[0, -0.47, 0]}
          scale={shadowWidth}
          far={3}
          blur={2.4}
          opacity={0.28}
          resolution={256}
          color="#5b21b6"
        />
      </Float>
    </group>
  );
}

function CameraRig({ stage, reduced }: { stage: React.RefObject<number>; reduced: boolean }) {
  const narrow = useThree((st) => st.size.width) < 768;
  const smoothS = useRef(0);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame(({ camera }, delta) => {
    const s = stage.current ?? 0;
    smoothS.current = reduced ? s : smoothS.current + (s - smoothS.current) * Math.min(1, delta * 3);
    // Ease between stations so the camera "settles" on each one
    const base = Math.floor(smoothS.current);
    const f = smoothS.current - base;
    const eased = base + f * f * (3 - 2 * f);
    const y = -eased * GAP;
    const tx = narrow || reduced ? 0 : pointer.x * 0.6;
    const k = reduced ? 1 : Math.min(1, delta * 4);
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (y + (narrow ? 0 : -pointer.y * 0.3) - camera.position.y) * k;
    camera.position.z = narrow ? 13 : 11;
    camera.lookAt(0, y, 0);
  });

  return null;
}

export default function Scene({ lowPower, reduced, onReady }: SceneProps) {
  const { stage } = useScrollStage();

  return (
    <Canvas
      camera={{ position: [0, 0, 11], fov: 40 }}
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        onReady?.();
      }}
    >
      {/* soft, warm studio light */}
      <ambientLight intensity={0.85} />
      <hemisphereLight args={["#ffffff", "#f5d0fe", 0.9]} />
      <directionalLight position={[5, 9, 7]} intensity={1.7} color="#fff7ed" />
      <directionalLight position={[-6, 3, -4]} intensity={0.7} color="#c4b5fd" />

      <Clouds count={lowPower ? 14 : 30} top={6} bottom={-GAP * 2 - 10} reduced={reduced} />

      <Station index={0} reduced={reduced}>
        <CloudBase width={6.5} />
        <Desk reduced={reduced} />
      </Station>
      <Station index={1} reduced={reduced} shadowWidth={6} lift={-0.25}>
        <CloudBase width={5} />
        <PhysicsLab reduced={reduced} />
      </Station>
      <Station index={2} reduced={reduced} shadowWidth={5} lift={0}>
        <CloudBase width={4.5} />
        <CodeStation reduced={reduced} />
      </Station>

      <CameraRig stage={stage} reduced={reduced} />
    </Canvas>
  );
}
