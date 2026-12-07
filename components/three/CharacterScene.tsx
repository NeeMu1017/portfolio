"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import Character from "./Character";
import { actions, pointer } from "./pointer";

/** Places the character on the right (desktop) or top-centre (phone). */
function Stage({ reduced }: { reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  const narrow = useThree((s) => s.size.width) < 768;

  useFrame((state) => {
    if (!g.current) return;
    const vw = state.viewport.getCurrentViewport(state.camera, [0, 0, 0]).width;
    g.current.position.x = narrow ? 0 : Math.min(2.3, vw * 0.22);
    g.current.position.y = narrow ? 1.15 : 0;
    g.current.scale.setScalar(narrow ? 0.62 : 1);
  });

  return (
    <group ref={g}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          actions.wave = actions.jump = performance.now() / 1000 - startTime;
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <Character reduced={reduced} />
      </group>
      <ContactShadows
        position={[0, 0.005, 0]}
        scale={5}
        far={2}
        blur={2.2}
        opacity={0.55}
        resolution={512}
        color="#1a0b3d"
      />
      {/* soft glowing floor disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[1.25, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

// three's clock starts when the canvas mounts; keep a matching start time for click actions
let startTime = 0;

function ClockSync() {
  const { clock } = useThree();
  useEffect(() => {
    startTime = performance.now() / 1000 - clock.elapsedTime;
  }, [clock]);
  return null;
}

function Rig({ reduced }: { reduced: boolean }) {
  const narrow = useThree((s) => s.size.width) < 768;
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame(({ camera }, delta) => {
    const k = reduced ? 1 : Math.min(1, delta * 3);
    const tx = narrow ? 0 : pointer.x * 0.35;
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += ((narrow ? 1.9 : 1.75) - camera.position.y) * k;
    camera.position.z = narrow ? 9.5 : 9.2;
    camera.lookAt(narrow ? 0 : 0.3, narrow ? 1.6 : 1.6, 0);
  });
  return null;
}

export default function CharacterScene({
  reduced,
  active = true,
  onReady,
}: {
  reduced: boolean;
  active?: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      shadows={false}
      camera={{ position: [0, 1.75, 9.2], fov: 32 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={!active ? "never" : reduced ? "demand" : "always"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
        onReady?.();
      }}
    >
      <ClockSync />
      <ambientLight intensity={0.35} />
      {/* warm key light, cool violet rim light from behind */}
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#fff1e6" />
      <directionalLight
        position={[-4, 3, -3]}
        intensity={2.4}
        color="#a78bfa"
      />
      <pointLight
        position={[0, 1.5, 2.5]}
        intensity={6}
        distance={6}
        color="#ff9e80"
      />

      {/* studio reflections (built locally, no image download) */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.5}
          position={[0, 4, 3]}
          scale={[6, 2, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={2}
          position={[-4, 2, -2]}
          rotation-y={Math.PI / 2}
          scale={[4, 3, 1]}
          color="#a78bfa"
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[4, 2, 0]}
          rotation-y={-Math.PI / 2}
          scale={[4, 3, 1]}
          color="#ff7a59"
        />
      </Environment>

      <Stage reduced={reduced} />
      <Rig reduced={reduced} />
    </Canvas>
  );
}
