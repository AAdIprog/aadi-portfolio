"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { usePathname } from "next/navigation";
import { useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";

/** Per-route flight path. Each route parks the jet somewhere different. */
const PATHS: Record<string, { pos: [number, number, number]; rot: [number, number, number]; scale: number }> = {
  "/": { pos: [2.1, 0.5, 0], rot: [0.05, -0.5, -0.12], scale: 1 },
  "/about": { pos: [-1.9, 0.7, -1], rot: [0.02, 0.62, 0.16], scale: 0.95 },
  "/projects": { pos: [0, -1.1, -2], rot: [-0.16, -0.1, 0], scale: 0.8 },
  "/open-source": { pos: [2.4, -0.3, -3], rot: [0.04, -0.7, -0.05], scale: 0.7 },
  "/stack": { pos: [-2.3, 1.2, -2.5], rot: [0.12, 0.8, 0.2], scale: 0.75 },
  "/contact": { pos: [1.4, -0.9, 1], rot: [0.1, -0.35, -0.18], scale: 1.05 },
};

const ACCENT = "#3fe0d0";
const BODY = "#18232d";

function JetModel() {
  return (
    <group>
      {/* fuselage */}
      <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
        <coneGeometry args={[0.34, 3.1, 8]} />
        <meshStandardMaterial color={BODY} metalness={0.75} roughness={0.35} />
      </mesh>
      {/* nose probe */}
      <mesh position={[1.72, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.45, 6]} />
        <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.6} />
      </mesh>
      {/* delta wings */}
      <mesh position={[-0.1, 0, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.15, 0.055, 2.5]} />
        <meshStandardMaterial color={BODY} metalness={0.7} roughness={0.4} />
      </mesh>
      {/* wing leading edge glow */}
      <mesh position={[0.5, 0, 0]}>
        <boxGeometry args={[0.04, 0.02, 2.45]} />
        <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={1.1} />
      </mesh>
      {/* tail fin */}
      <mesh position={[-1.15, 0.28, 0]} rotation={[0, 0, 0.22]}>
        <boxGeometry args={[0.5, 0.55, 0.045]} />
        <meshStandardMaterial color={BODY} metalness={0.7} roughness={0.4} />
      </mesh>
      {/* horizontal stabilisers */}
      <mesh position={[-1.2, 0.02, 0]}>
        <boxGeometry args={[0.32, 0.035, 0.85]} />
        <meshStandardMaterial color={BODY} metalness={0.7} roughness={0.4} />
      </mesh>
      {/* canopy */}
      <mesh position={[0.62, 0.19, 0]} scale={[0.62, 0.4, 0.42]}>
        <sphereGeometry args={[0.42, 16, 12]} />
        <meshStandardMaterial
          color="#9ff3ea"
          metalness={0.9}
          roughness={0.08}
          emissive={ACCENT}
          emissiveIntensity={0.25}
        />
      </mesh>
      {/* engine */}
      <mesh position={[-1.5, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.3, 0.5, 10]} />
        <meshStandardMaterial color="#0e1620" metalness={0.9} roughness={0.3} />
      </mesh>
      {/* afterburner */}
      <mesh position={[-1.82, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.22, 0.9, 10, 1, true]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[-1.9, 0, 0]} color={ACCENT} intensity={2.2} distance={3.4} />
    </group>
  );
}

function Jet({ pathname, reduced }: { pathname: string; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const roll = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [rolling, setRolling] = useState(false);
  const { size } = useThree();

  const target = useMemo(() => {
    const key = Object.keys(PATHS).find((k) => (k === "/" ? pathname === "/" : pathname.startsWith(k)));
    return PATHS[key ?? "/"];
  }, [pathname]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    if (!rolling) return;
    const t = setTimeout(() => setRolling(false), 900);
    return () => clearTimeout(t);
  }, [rolling]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(delta, 0.05);
    const narrow = size.width < 900;
    const px = narrow ? target.pos[0] * 0.35 : target.pos[0];
    const py = narrow ? target.pos[1] - 1.15 : target.pos[1];
    const pz = narrow ? target.pos[2] - 1.5 : target.pos[2];

    g.position.x += (px - g.position.x) * Math.min(1, d * 1.4);
    g.position.y += (py + Math.sin(state.clock.elapsedTime * 0.6) * 0.06 - g.position.y) * Math.min(1, d * 1.4);
    g.position.z += (pz - g.position.z) * Math.min(1, d * 1.4);

    if (rolling) roll.current += d * 9;

    const bank = reduced ? 0 : -pointer.current.x * 0.28;
    const pitch = reduced ? 0 : pointer.current.y * 0.14;

    g.rotation.x += (target.rot[0] + pitch - g.rotation.x) * Math.min(1, d * 2);
    g.rotation.y += (target.rot[1] - pointer.current.x * 0.12 - g.rotation.y) * Math.min(1, d * 2);
    g.rotation.z += (target.rot[2] + bank - g.rotation.z) * Math.min(1, d * 2);
    if (rolling) g.rotation.z = roll.current;

    const s = target.scale;
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * Math.min(1, d * 2));
  });

  return (
    <group
      ref={group}
      scale={target.scale}
      onClick={() => setRolling(true)}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "auto")}
    >
      <JetModel />
    </group>
  );
}

export default function JetScene({ reduced }: { reduced: boolean }) {
  const pathname = usePathname();
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 9], fov: 34 }}
      style={{ pointerEvents: "none" }}
      frameloop={reduced ? "demand" : "always"}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#cfe9ff" />
      <directionalLight position={[-6, -3, -4]} intensity={0.6} color={ACCENT} />
      <Jet pathname={pathname} reduced={reduced} />
    </Canvas>
  );
}
