"use client";

import { Float, Line, MeshTransmissionMaterial, PerformanceMonitor, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

function HologramCore() {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    return Array.from({ length: 32 }, (_, index) => {
      const angle = (index / 32) * Math.PI * 2;
      const radius = 1.7 + Math.sin(index * 1.7) * 0.4;
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(index * 0.9) * 0.9,
        Math.sin(angle) * radius
      );
    });
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.12 + pointer.x * 0.22;
    group.current.rotation.x = pointer.y * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.55}>
        <mesh>
          <icosahedronGeometry args={[1.05, 4]} />
          <MeshTransmissionMaterial
            backside
            samples={6}
            thickness={0.45}
            chromaticAberration={0.06}
            anisotropy={0.2}
            distortion={0.2}
            distortionScale={0.28}
            temporalDistortion={0.08}
            color="#9eeeff"
            attenuationColor="#f6b35a"
            attenuationDistance={0.8}
            roughness={0.18}
          />
        </mesh>
      </Float>

      {nodes.map((node, index) => (
        <mesh key={index} position={node}>
          <sphereGeometry args={[0.035 + (index % 3) * 0.01, 16, 16]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#22d3ee" : "#f59e0b"}
            emissive={index % 2 === 0 ? "#0891b2" : "#b45309"}
            emissiveIntensity={1.2}
          />
        </mesh>
      ))}

      {nodes.map((node, index) => {
        const next = nodes[(index + 5) % nodes.length];
        return (
          <Line
            key={`line-${index}`}
            points={[node, next]}
            color="#67e8f9"
            lineWidth={0.65}
            transparent
            opacity={0.18}
          />
        );
      })}
    </group>
  );
}

function FloatingPanels() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.position.x = pointer.x * 0.35;
    group.current.position.y = pointer.y * 0.18;
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.4) * 0.04;
  });

  return (
    <group ref={group}>
      {[
        [-2.8, 0.9, -0.7, "#22d3ee"],
        [2.7, -0.45, -0.45, "#f59e0b"],
        [0.3, -1.8, -0.9, "#a7f3d0"]
      ].map(([x, y, z, color], index) => (
        <Float key={index} speed={1 + index * 0.2} floatIntensity={0.35}>
          <mesh position={[Number(x), Number(y), Number(z)]} rotation={[0.28, 0.2, -0.12]}>
            <boxGeometry args={[1.18, 0.62, 0.035]} />
            <meshStandardMaterial
              color={String(color)}
              emissive={String(color)}
              emissiveIntensity={0.35}
              transparent
              opacity={0.36}
              roughness={0.18}
              metalness={0.45}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const [dpr, setDpr] = useState(1.5);

  return (
    <div className="absolute inset-0 [&_canvas]:!h-full [&_canvas]:!w-full">
      <Canvas
        className="h-full w-full"
        style={{ height: "100%", width: "100%" }}
        dpr={dpr}
        camera={{ position: [0, 0.2, 5.5], fov: 45 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true
        }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr(1.75)}
        />
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 5]} intensity={4.2} color="#22d3ee" />
        <pointLight position={[-4, -2, 3]} intensity={2.6} color="#f59e0b" />
        <spotLight position={[0, 4, 4]} angle={0.35} penumbra={0.8} intensity={2.4} />
        <HologramCore />
        <FloatingPanels />
        <Stars radius={70} depth={40} count={900} factor={2.3} fade speed={0.35} />
      </Canvas>
    </div>
  );
}
