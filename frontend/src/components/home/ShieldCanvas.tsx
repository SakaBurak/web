"use client";

import {
  ContactShadows,
  Float,
  RoundedBox,
  Sparkles,
  useTexture,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as React from "react";
import * as THREE from "three";

/**
 * 3D rendering of the KaleSec brand mark itself: a slim rounded-square block
 * with the logo texture mapped onto both faces. We deliberately avoid HDR
 * environments and clearcoat/chrome materials so we don't get the noisy
 * reflections that make the shape feel detached from the page.
 */
function LogoBlock() {
  const tex = useTexture("/images/brand/logo-1024.png") as THREE.Texture;

  React.useEffect(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
  }, [tex]);

  const W = 1.75;
  const H = 1.75;
  const D = 0.24;

  return (
    <group>
      {/* Outer rounded body — provides the bevelled silhouette + side faces */}
      <RoundedBox
        args={[W, H, D]}
        radius={0.17}
        smoothness={6}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0a0a0c" metalness={0.45} roughness={0.55} />
      </RoundedBox>

      {/* Front face — full logo */}
      <mesh position={[0, 0, D / 2 + 0.0025]}>
        <planeGeometry args={[W * 0.93, H * 0.93]} />
        <meshStandardMaterial
          map={tex}
          toneMapped={false}
          metalness={0.18}
          roughness={0.55}
        />
      </mesh>

      {/* Back face — same logo, mirrored so it reads correctly while spinning */}
      <mesh position={[0, 0, -D / 2 - 0.0025]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[W * 0.93, H * 0.93]} />
        <meshStandardMaterial
          map={tex}
          toneMapped={false}
          metalness={0.18}
          roughness={0.55}
        />
      </mesh>
    </group>
  );
}

function Spinner() {
  const groupRef = React.useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      <LogoBlock />
    </group>
  );
}

function SceneFallback() {
  return (
    <mesh>
      <circleGeometry args={[1.5, 48]} />
      <meshBasicMaterial color="#0a0a0c" />
    </mesh>
  );
}

export function ShieldCanvas({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0.05, 4.4], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        shadows
      >
        <React.Suspense fallback={<SceneFallback />}>
          {/* Studio lighting — keeps the front face readable, side rim adds drama */}
          <ambientLight intensity={0.42} />
          <directionalLight
            position={[3, 4, 5]}
            intensity={1.55}
            color="#ffffff"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-3.5, -1, 2.5]} intensity={0.55} color="#3B82F6" />
          <pointLight position={[0, 0, 3.5]} intensity={0.7} color="#cfd3da" />

          <Float
            speed={1.2}
            rotationIntensity={0.18}
            floatIntensity={0.5}
            floatingRange={[-0.06, 0.06]}
          >
            <Spinner />
          </Float>

          <ContactShadows
            position={[0, -1.45, 0]}
            opacity={0.45}
            scale={5}
            blur={2.4}
            far={3}
            resolution={512}
            color="#000000"
          />

          <Sparkles
            count={28}
            scale={[5, 5, 2]}
            size={2.2}
            speed={0.3}
            opacity={0.5}
            color="#E8E8E8"
          />
        </React.Suspense>
      </Canvas>
    </div>
  );
}
