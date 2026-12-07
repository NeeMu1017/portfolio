"use client";

/**
 * Fixed background 3D scene.
 * One particle cloud morphs with scroll:
 *   hero → atom (nucleus + 3 electron orbits)
 *   physics → a travelling wave
 *   skills and below → a glowing network graph (code)
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type SceneProps = {
  /** small screen or weak device: fewer particles */
  lowPower: boolean;
  reduced: boolean;
  onReady?: () => void;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------------- Scroll stage (0 = hero, 1 = physics, 2 = skills+) ---------------- */

function useScrollStage() {
  const stage = useRef(0);
  const page = useRef(0);

  useEffect(() => {
    let physTop = 0;
    let skillsTop = 0;

    const measure = () => {
      const y = window.scrollY;
      const phys = document.getElementById("physics");
      const skills = document.getElementById("skills");
      physTop = phys ? phys.getBoundingClientRect().top + y : window.innerHeight * 2;
      skillsTop = skills ? skills.getBoundingClientRect().top + y : physTop * 2;
    };

    const update = () => {
      const y = window.scrollY + window.innerHeight * 0.55;
      if (y < physTop) stage.current = y / physTop;
      else if (y < skillsTop) stage.current = 1 + (y - physTop) / (skillsTop - physTop);
      else stage.current = 2;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      page.current = max > 0 ? window.scrollY / max : 0;
    };

    measure();
    update();
    const onResize = () => {
      measure();
      update();
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    const t = setTimeout(onResize, 1500); // fonts/images may shift layout
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      clearTimeout(t);
    };
  }, []);

  return { stage, page };
}

/* ---------------- Helpers ---------------- */

function makeDotTexture() {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.85)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Deterministic random so the scene looks the same each visit
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const RING_TILTS = [0, Math.PI / 3, (2 * Math.PI) / 3];
const RX = 2.4;
const RY = 0.82;

function orbitPoint(ring: number, angle: number, out: THREE.Vector3) {
  const ex = Math.cos(angle) * RX;
  const ey = Math.sin(angle) * RY;
  const th = RING_TILTS[ring];
  out.set(ex * Math.cos(th) - ey * Math.sin(th), ex * Math.sin(th) + ey * Math.cos(th), Math.sin(angle) * 0.4);
  return out;
}

/* ---------------- Particle cloud ---------------- */

function Particles({
  lowPower,
  reduced,
  stage,
}: {
  lowPower: boolean;
  reduced: boolean;
  stage: React.RefObject<number>;
}) {
  // Layout follows the live viewport width; particle budget follows device power
  const narrow = useThree((st) => st.size.width) < 768;
  const mobile = narrow; // shape sizes follow the screen
  const count = lowPower ? 1400 : 4200;
  const points = useRef<THREE.Points>(null);
  const group = useRef<THREE.Group>(null);
  const atomGroup = useRef<THREE.Group>(null);
  const lines = useRef<THREE.LineSegments>(null);
  const electrons = useRef<THREE.Mesh[]>([]);
  const smoothStage = useRef(0);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const dot = useMemo(() => makeDotTexture(), []);

  const data = useMemo(() => {
    const rand = rng(7);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    // Atom parameters
    const ring = new Int8Array(count);
    const phase = new Float32Array(count);
    const nucleus = new Float32Array(count * 3);
    const jitter = new Float32Array(count * 3);

    // Wave grid
    const cols = Math.ceil(Math.sqrt(count * 2.2));
    const rows = Math.ceil(count / cols);
    const waveW = mobile ? 9 : 15;
    const waveD = mobile ? 5 : 7;
    const gx = new Float32Array(count);
    const gz = new Float32Array(count);

    // Network graph
    const hubCount = mobile ? 45 : 85;
    const hubs: THREE.Vector3[] = [];
    for (let h = 0; h < hubCount; h++) {
      hubs.push(
        new THREE.Vector3(
          (rand() - 0.5) * (mobile ? 6 : 12),
          (rand() - 0.5) * (mobile ? 7 : 6),
          (rand() - 0.5) * 4,
        ),
      );
    }
    const edges: [number, number][] = [];
    hubs.forEach((a, i) => {
      const near = hubs
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((o) => o.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 3);
      near.forEach(({ j }) => {
        if (!edges.some(([p, q]) => (p === j && q === i) || (p === i && q === j))) edges.push([i, j]);
      });
    });
    const net = new Float32Array(count * 3);

    const cyan = new THREE.Color("#22d3ee");
    const blue = new THREE.Color("#3b82f6");
    const white = new THREE.Color("#e0f7ff");
    const c = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // atom
      if (i < count * 0.16) {
        ring[i] = -1;
        const r = Math.cbrt(rand()) * 0.5;
        const t = rand() * Math.PI * 2;
        const p = Math.acos(2 * rand() - 1);
        nucleus[i3] = r * Math.sin(p) * Math.cos(t);
        nucleus[i3 + 1] = r * Math.sin(p) * Math.sin(t);
        nucleus[i3 + 2] = r * Math.cos(p);
      } else {
        ring[i] = i % 3;
      }
      phase[i] = rand() * Math.PI * 2;
      jitter[i3] = (rand() - 0.5) * 0.12;
      jitter[i3 + 1] = (rand() - 0.5) * 0.12;
      jitter[i3 + 2] = (rand() - 0.5) * 0.12;

      // wave
      const col = i % cols;
      const row = Math.floor(i / cols);
      gx[i] = (col / (cols - 1) - 0.5) * waveW;
      gz[i] = (row / Math.max(1, rows - 1) - 0.5) * waveD;

      // network: 35% on hubs, 65% along edges
      if (rand() < 0.35) {
        const h = hubs[Math.floor(rand() * hubs.length)];
        net[i3] = h.x + (rand() - 0.5) * 0.18;
        net[i3 + 1] = h.y + (rand() - 0.5) * 0.18;
        net[i3 + 2] = h.z + (rand() - 0.5) * 0.18;
      } else {
        const [a, b] = edges[Math.floor(rand() * edges.length)];
        const t = rand();
        net[i3] = lerp(hubs[a].x, hubs[b].x, t);
        net[i3 + 1] = lerp(hubs[a].y, hubs[b].y, t);
        net[i3 + 2] = lerp(hubs[a].z, hubs[b].z, t);
      }

      // colour
      const m = rand();
      c.copy(cyan).lerp(m < 0.5 ? blue : white, rand() * 0.7);
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const linePos = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], k) => {
      linePos.set([hubs[a].x, hubs[a].y, hubs[a].z, hubs[b].x, hubs[b].y, hubs[b].z], k * 6);
    });

    return { positions, colors, ring, phase, nucleus, jitter, gx, gz, net, linePos };
  }, [count, mobile]);

  const { invalidate } = useThree();
  useEffect(() => {
    if (!reduced) return;
    const onScroll = () => invalidate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced, invalidate]);

  useFrame((state, delta) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const target = stage.current ?? 0;
    smoothStage.current = reduced
      ? target
      : smoothStage.current + (target - smoothStage.current) * Math.min(1, delta * 3);
    const s = smoothStage.current;

    const toWave = smooth(0.4, 1.05, s);
    const toNet = smooth(1.62, 2.0, s);

    const pos = points.current!.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const { ring, phase, nucleus, jitter, gx, gz, net } = data;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // atom
      let ax: number, ay: number, az: number;
      if (ring[i] < 0) {
        const pulse = 1 + Math.sin(t * 2 + phase[i]) * 0.04;
        ax = nucleus[i3] * pulse;
        ay = nucleus[i3 + 1] * pulse;
        az = nucleus[i3 + 2] * pulse;
      } else {
        orbitPoint(ring[i], phase[i] + t * (0.35 + ring[i] * 0.08), tmp);
        ax = tmp.x + jitter[i3];
        ay = tmp.y + jitter[i3 + 1];
        az = tmp.z + jitter[i3 + 2];
      }

      // wave (tilted plane so we see it from slightly above)
      const x = gx[i];
      const z = gz[i];
      const h =
        Math.sin(x * 0.7 - t * 1.4) * 0.55 +
        Math.sin(z * 1.1 + x * 0.3 - t * 0.9) * 0.25;
      const wx = x;
      const wy = z * 0.35 + h - 0.4;
      const wz = z * 0.9;

      // network (gentle breathing)
      const nx = net[i3] + Math.sin(t * 0.6 + phase[i]) * 0.03;
      const ny = net[i3 + 1] + Math.cos(t * 0.5 + phase[i]) * 0.03;
      const nz = net[i3 + 2];

      arr[i3] = lerp(lerp(ax, wx, toWave), nx, toNet);
      arr[i3 + 1] = lerp(lerp(ay, wy, toWave), ny, toNet);
      arr[i3 + 2] = lerp(lerp(az, wz, toWave), nz, toNet);
    }
    pos.needsUpdate = true;

    // Group placement: atom sits to the right of the hero text on desktop
    // (scaled to the visible width so it never gets cut off on tablets / small laptops)
    const g = group.current!;
    const vw = state.viewport.getCurrentViewport(state.camera, [0, 0, 0]).width;
    const atomScale = narrow ? 0.62 : Math.min(0.95, vw / 12.5);
    const atomX = narrow ? 0.6 : Math.min(2.9, vw * 0.5 - 2.5 * atomScale);
    const atomY = narrow ? 2.6 : 0.55;
    g.position.x = lerp(atomX, 0, toWave);
    g.position.y = lerp(atomY, 0, toWave);
    g.scale.setScalar(lerp(atomScale, 1, toWave));
    g.rotation.x = lerp(0.25, 0, toWave) + toNet * Math.sin(t * 0.15) * 0.15;
    g.rotation.y = lerp(Math.sin(t * 0.3) * 0.25, 0, toWave) + toNet * t * 0.04;

    // Material fades a little once text-heavy sections start
    const mat = points.current!.material as THREE.PointsMaterial;
    mat.opacity = lerp(1, 0.65, smooth(1.5, 2.0, s));

    // Network lines
    const lm = lines.current!.material as THREE.LineBasicMaterial;
    lm.opacity = toNet * 0.18;
    lines.current!.visible = toNet > 0.01;

    // Solid atom parts (nucleus glow + electrons) fade out as the wave forms
    const ag = atomGroup.current!;
    const k = 1 - smooth(0.2, 0.7, s);
    ag.visible = k > 0.01;
    ag.scale.setScalar(k);
    electrons.current.forEach((e, r) => {
      orbitPoint(r, t * (1.1 + r * 0.25) + r * 2, tmp);
      e.position.copy(tmp);
    });
  });

  return (
    <group ref={group}>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={narrow ? 0.075 : 0.065}
          map={dot}
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <lineSegments ref={lines} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#22d3ee" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>

      <group ref={atomGroup}>
        {/* nucleus glow */}
        <sprite scale={2.6}>
          <spriteMaterial map={dot} color="#22d3ee" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
        <mesh>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshBasicMaterial color="#a5f3fc" />
        </mesh>
        {/* electrons */}
        {[0, 1, 2].map((r) => (
          <mesh
            key={r}
            ref={(m) => {
              if (m) electrons.current[r] = m;
            }}
          >
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
            <sprite scale={0.7}>
              <spriteMaterial map={dot} color="#67e8f9" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------------- Camera rig: scroll dolly + mouse parallax ---------------- */

function CameraRig({ reduced, page }: { reduced: boolean; page: React.RefObject<number> }) {
  const narrow = useThree((st) => st.size.width) < 768;
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (narrow || reduced) return;
    const onMove = (e: PointerEvent) => {
      mouse.current.x = e.clientX / window.innerWidth - 0.5;
      mouse.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [narrow, reduced]);

  useFrame(({ camera }, delta) => {
    const p = page.current ?? 0;
    const baseZ = narrow ? 11 : 9;
    const tx = mouse.current.x * 0.8;
    const ty = -mouse.current.y * 0.5 - p * 0.6;
    const tz = baseZ - Math.sin(p * Math.PI) * 1.6;
    const k = reduced ? 1 : Math.min(1, delta * 2.5);
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (ty - camera.position.y) * k;
    camera.position.z += (tz - camera.position.z) * k;
    camera.lookAt(0, -p * 0.4, 0);
  });

  return null;
}

/* ---------------- Canvas ---------------- */

export default function Scene({ lowPower, reduced, onReady }: SceneProps) {
  const { stage, page } = useScrollStage();

  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={lowPower ? [1, 1.25] : [1, 1.6]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      onCreated={() => onReady?.()}
    >
      <Particles lowPower={lowPower} reduced={reduced} stage={stage} />
      <CameraRig reduced={reduced} page={page} />
    </Canvas>
  );
}
