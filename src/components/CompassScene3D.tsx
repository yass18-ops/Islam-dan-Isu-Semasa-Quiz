"use client";

import React, { Component, Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type CompassMood = "idle" | "active" | "correct" | "wrong" | "victory";

interface CompassSceneProps {
  mood: CompassMood;
  progress: number; // 0 to 1
  accentHex?: string;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function StardustField({
  count,
  color,
  spread,
  size,
  speed,
}: {
  count: number;
  color: string;
  spread: [number, number, number];
  size: number;
  speed: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread for consistent visual balance
      const s1 = Math.sin(i * 12.9898 + count) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + count * 2) * 43758.5453;
      const s3 = Math.sin(i * 39.425 + count * 3) * 43758.5453;
      const r1 = s1 - Math.floor(s1) - 0.5;
      const r2 = s2 - Math.floor(s2) - 0.5;
      const r3 = s3 - Math.floor(s3) - 0.5;
      positions[i * 3] = r1 * spread[0];
      positions[i * 3 + 1] = r2 * spread[1];
      positions[i * 3 + 2] = r3 * spread[2];
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count, spread]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * speed * 0.09;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.08;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function AstrolabeSculpture({ mood, progress, accentHex }: CompassSceneProps) {
  const floatRef = useRef<THREE.Group>(null);
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const starCoreRef = useRef<THREE.Group>(null);
  const glowMaterialRef = useRef<THREE.MeshStandardMaterial>(null);

  const cardinalNodes = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      pts.push([Math.cos(a) * 2.25, Math.sin(a) * 2.25, 0]);
    }
    return pts;
  }, []);

  const dataNodes = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0]);
    }
    return pts;
  }, []);

  const targetCoreColor = useMemo(() => {
    if (mood === "correct") return new THREE.Color("#2EE6B8");
    if (mood === "wrong") return new THREE.Color("#F26D5B");
    if (mood === "victory") return new THREE.Color(accentHex || "#F5C76A");
    if (mood === "active") return new THREE.Color("#45DFC6");
    return new THREE.Color("#E8B954");
  }, [mood, accentHex]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // Gentle buoyant levitation
    if (floatRef.current) {
      floatRef.current.position.y = 0.15 + Math.sin(t * 1.15) * 0.18;
      floatRef.current.rotation.z = Math.sin(t * 0.6) * 0.04;
    }

    // Responsive pointer parallax + mood reaction
    if (rootRef.current) {
      const targetRotY = state.pointer.x * 0.45;
      const targetRotX = -state.pointer.y * 0.34;
      const wobble = mood === "wrong" ? Math.sin(t * 24) * 0.09 : 0;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY + wobble,
        dt * 3.5
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 3.5
      );

      const targetScale =
        mood === "correct"
          ? 1.12
          : mood === "victory"
          ? 1.16
          : mood === "wrong"
          ? 0.94
          : 1.0;

      const s = THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, dt * 4);
      rootRef.current.scale.setScalar(s);
    }

    const speedBoost =
      mood === "correct" || mood === "victory"
        ? 1.85
        : mood === "wrong"
        ? 0.45
        : 1.0;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.14 * speedBoost;
      outerRingRef.current.rotation.x = Math.sin(t * 0.35) * 0.18 + 0.25;
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.z -= dt * 0.26 * speedBoost;
      midRingRef.current.rotation.y =
        Math.cos(t * 0.4) * 0.35 + progress * Math.PI * 0.6;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.38 * speedBoost;
      innerRingRef.current.rotation.y -= dt * 0.24 * speedBoost;
    }

    if (starCoreRef.current) {
      starCoreRef.current.rotation.y += dt * 0.55 * speedBoost;
      starCoreRef.current.rotation.x = Math.sin(t * 0.8) * 0.25;
    }

    if (glowMaterialRef.current) {
      glowMaterialRef.current.emissive.lerp(targetCoreColor, dt * 4.5);
      glowMaterialRef.current.color.lerp(targetCoreColor, dt * 4.5);
    }
  });

  return (
    <group ref={floatRef} position={[0, 0.15, 0]}>
      <group ref={rootRef}>
        {/* Outer Songket Gold Astrolabe Ring */}
        <group ref={outerRingRef}>
          <mesh>
            <torusGeometry args={[2.25, 0.045, 20, 96]} />
            <meshStandardMaterial
              color="#E5B654"
              metalness={0.85}
              roughness={0.2}
              emissive="#8F6319"
              emissiveIntensity={0.28}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[2.08, 0.014, 12, 96]} />
            <meshStandardMaterial
              color="#F5D993"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          {/* 8 Cardinal Gold & Teal Gems */}
          {cardinalNodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <octahedronGeometry args={[idx % 2 === 0 ? 0.1 : 0.06, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#F7D98B" : "#38D3B8"}
                metalness={0.8}
                roughness={0.2}
                emissive={idx % 2 === 0 ? "#D9A441" : "#1F9D88"}
                emissiveIntensity={0.5}
              />
            </mesh>
          ))}
        </group>

        {/* Middle Luminous Digital Teal Ring */}
        <group ref={midRingRef} rotation={[0.5, 0.4, 0]}>
          <mesh>
            <torusGeometry args={[1.72, 0.028, 16, 84]} />
            <meshStandardMaterial
              color="#38D3B8"
              metalness={0.65}
              roughness={0.25}
              emissive="#1EA896"
              emissiveIntensity={0.6}
            />
          </mesh>
          {dataNodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.036, 10, 10]} />
              <meshStandardMaterial
                color="#8CF3E2"
                emissive="#38D3B8"
                emissiveIntensity={0.9}
              />
            </mesh>
          ))}
        </group>

        {/* Inner Calibrating Vernier Ring */}
        <group ref={innerRingRef} rotation={[1.1, 0.2, 0.5]}>
          <mesh>
            <torusGeometry args={[1.18, 0.022, 16, 72]} />
            <meshStandardMaterial
              color="#F4C76E"
              metalness={0.85}
              roughness={0.22}
              emissive="#B87E22"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>

        {/* Central 8-Point Rub el Hizb Sculpted Star Core */}
        <group ref={starCoreRef}>
          <mesh>
            <octahedronGeometry args={[0.62, 0]} />
            <meshStandardMaterial
              ref={glowMaterialRef}
              color="#E8B954"
              emissive="#E8B954"
              emissiveIntensity={0.75}
              metalness={0.4}
              roughness={0.18}
            />
          </mesh>
          {/* Interlocking rotated star wireframe cage */}
          <mesh rotation={[0, Math.PI / 4, Math.PI / 4]}>
            <octahedronGeometry args={[0.82, 0]} />
            <meshStandardMaterial
              color="#F5D993"
              wireframe
              emissive="#D9A441"
              emissiveIntensity={0.5}
            />
          </mesh>
          {/* Compass Needle Axis */}
          <mesh>
            <coneGeometry args={[0.12, 1.8, 4]} />
            <meshStandardMaterial
              color="#F8E1A6"
              metalness={0.9}
              roughness={0.15}
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.12, 1.8, 4]} />
            <meshStandardMaterial
              color="#38D3B8"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.72}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function CompassScene3D({
  mood,
  progress,
  accentHex,
}: CompassSceneProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Rich Nusantara midnight radial backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 24%, rgba(28, 72, 118, 0.42) 0%, rgba(7, 22, 43, 0.92) 52%, #040D1B 100%)",
        }}
      />

      <WebGLErrorBoundary>
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 7.2], fov: 44 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
          >
            <ambientLight intensity={0.45} color="#B8D8F8" />
            <directionalLight
              position={[5, 6, 5]}
              intensity={1.7}
              color="#FCE2A6"
            />
            <pointLight
              position={[-5, -3, 4]}
              intensity={1.35}
              color="#38D3B8"
            />
            <pointLight position={[0, 4, -4]} intensity={0.9} color="#D9A441" />

            <AstrolabeSculpture
              mood={mood}
              progress={progress}
              accentHex={accentHex}
            />

            <StardustField
              count={85}
              color="#F5D383"
              spread={[12, 8, 6]}
              size={0.075}
              speed={0.65}
            />
            <StardustField
              count={55}
              color="#38D3B8"
              spread={[11, 7, 5]}
              size={0.065}
              speed={-0.5}
            />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>

      {/* Subtle vignette so foreground quiz text always pops with maximum legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 28%, rgba(4, 13, 27, 0.65) 100%)",
        }}
      />
    </div>
  );
}
