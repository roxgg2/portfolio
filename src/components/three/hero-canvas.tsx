"use client";

import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";

const COUNT = 1400;

function ParticleField({ dark }: { dark: boolean }) {
  const pointsRef = React.useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const pointer = React.useRef({ x: 0, y: 0 });

  const { positions } = React.useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i += 1) {
      const radius = 3.2 + Math.random() * 5.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.55;
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.6;
    }
    return { positions };
  }, []);

  React.useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;
    points.rotation.y += delta * 0.045;
    points.rotation.x = THREE.MathUtils.lerp(
      points.rotation.x,
      pointer.current.y * 0.16,
      0.04,
    );
    points.position.x = THREE.MathUtils.lerp(
      points.position.x,
      pointer.current.x * 0.5,
      0.04,
    );
    points.position.y =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.14 + viewport.height * 0;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={dark ? 0.032 : 0.028}
        sizeAttenuation
        transparent
        opacity={dark ? 0.85 : 0.6}
        depthWrite={false}
        color={dark ? "#7dd3fc" : "#2563EB"}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GlowRing({ dark }: { dark: boolean }) {
  const ref = React.useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 0.06;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.28;
  });
  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <torusGeometry args={[4.2, 0.012, 16, 128]} />
      <meshBasicMaterial
        color={dark ? "#8B5CF6" : "#06B6D4"}
        transparent
        opacity={dark ? 0.55 : 0.4}
      />
    </mesh>
  );
}

export default function HeroCanvas() {
  const { resolvedTheme } = useTheme();
  const [reduced, setReduced] = React.useState(false);
  const dark = resolvedTheme === "dark";

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) return null;

  return (
    <Canvas
      aria-hidden="true"
      className="!absolute inset-0"
      dpr={[1, 1.6]}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0, 9], fov: 55 }}
      frameloop="always"
    >
      <ParticleField dark={dark} />
      <GlowRing dark={dark} />
    </Canvas>
  );
}
