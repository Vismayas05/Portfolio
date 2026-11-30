import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Large Dimensional Architectural Portal Frames
function ArchitecturalFrames({ scrollProgress = 0 }) {
  const groupRef = useRef();

  const frames = useMemo(() => [
    { z: -2.0, w: 14.0, h: 9.0, scale: 1.0, color: '#C4A477', opacity: 0.35 },
    { z: -6.0, w: 16.5, h: 10.5, scale: 1.15, color: '#DEC097', opacity: 0.25 },
    { z: -10.5, w: 19.0, h: 12.0, scale: 1.3, color: '#A38355', opacity: 0.18 },
    { z: -15.0, w: 22.0, h: 14.0, scale: 1.5, color: '#8E9297', opacity: 0.12 },
  ], []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Slow breathing drift
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.05;

    // Camera travel through frames on scroll
    if (scrollProgress > 0) {
      groupRef.current.position.z = scrollProgress * 6.0;
    }
  });

  return (
    <group ref={groupRef}>
      {frames.map((f, i) => (
        <group key={i} position={[0, 0, f.z]}>
          {/* Main Architectural Border */}
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(f.w, f.h, 0.08)]} />
            <lineBasicMaterial
              color={f.color}
              transparent
              opacity={Math.max(0, f.opacity - scrollProgress * 0.4)}
            />
          </lineSegments>

          {/* Solid Metallic Champagne-Gold Corner Brackets */}
          <mesh position={[-f.w / 2, f.h / 2, 0]}>
            <boxGeometry args={[0.35, 0.06, 0.06]} />
            <meshStandardMaterial color="#C4A477" metalness={0.92} roughness={0.15} />
          </mesh>
          <mesh position={[f.w / 2, f.h / 2, 0]}>
            <boxGeometry args={[0.35, 0.06, 0.06]} />
            <meshStandardMaterial color="#C4A477" metalness={0.92} roughness={0.15} />
          </mesh>
          <mesh position={[-f.w / 2, -f.h / 2, 0]}>
            <boxGeometry args={[0.35, 0.06, 0.06]} />
            <meshStandardMaterial color="#C4A477" metalness={0.92} roughness={0.15} />
          </mesh>
          <mesh position={[f.w / 2, -f.h / 2, 0]}>
            <boxGeometry args={[0.35, 0.06, 0.06]} />
            <meshStandardMaterial color="#C4A477" metalness={0.92} roughness={0.15} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 2. Carefully Positioned Beveled Geometric Objects (Complementary, in margins)
function MarginSculptures({ pointer, scrollProgress = 0 }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Gentle rotation
    groupRef.current.children.forEach((child, i) => {
      child.rotation.x += delta * (0.12 + i * 0.04);
      child.rotation.y += delta * (0.16 + i * 0.03);
      child.position.y += Math.sin(t * 0.7 + i) * 0.002;
    });

    // Subtle parallax response to mouse
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      pointer.x * 0.35,
      0.06
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      pointer.y * 0.25,
      0.06
    );
  });

  const fadeOut = Math.max(0, 1.0 - scrollProgress * 3.5);

  return (
    <group ref={groupRef}>
      {/* Upper Far Left: Beveled Metallic Cube with Gold Edges */}
      <mesh position={[-5.8, 2.6, -3.5]} scale={0.65}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#C4A477"
          metalness={0.94}
          roughness={0.14}
          transparent
          opacity={fadeOut}
        />
      </mesh>

      {/* Far Left Mid: Platinum Silver Octahedron */}
      <mesh position={[-6.4, -1.2, -4.0]} scale={0.75}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#CCD3DE"
          metalness={0.96}
          roughness={0.10}
          transparent
          opacity={fadeOut}
        />
      </mesh>

      {/* Far Right High Depth: Deep Titanium Architectural Prism (Away from portrait) */}
      <mesh position={[6.2, 3.2, -5.0]} scale={0.8}>
        <boxGeometry args={[0.6, 1.4, 0.6]} />
        <meshStandardMaterial
          color="#A38355"
          metalness={0.92}
          roughness={0.18}
          transparent
          opacity={fadeOut}
        />
      </mesh>

      {/* Lower Far Right: Chrome Beveled Octahedron */}
      <mesh position={[6.6, -2.8, -4.5]} scale={0.7}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#E2E6EE"
          metalness={0.98}
          roughness={0.08}
          transparent
          opacity={fadeOut}
        />
      </mesh>
    </group>
  );
}

// 3. Subtle Ambient Floating Dust Particles (Not an explosion)
function AmbientDustParticles() {
  const count = 180;
  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return [pos];
  }, [count]);

  const pointsRef = useRef();

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posArr = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 1] += Math.sin(state.clock.elapsedTime * 0.4 + i) * 0.002;
      posArr[i * 3 + 2] += delta * 0.3;
      if (posArr[i * 3 + 2] > 6) posArr[i * 3 + 2] = -6;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color="#DEC097"
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 4. Studio Architectural Lighting
function ArchitecturalLighting() {
  return (
    <>
      {/* Warm champagne key light from high right */}
      <directionalLight position={[7, 9, 7]} intensity={2.6} color="#FFF2DC" />

      {/* Metallic cool rim light from left */}
      <directionalLight position={[-8, 3, -4]} intensity={1.8} color="#C8D4E5" />

      {/* Warm architectural ground accent */}
      <directionalLight position={[0, -5, -4]} intensity={0.9} color="#DEC097" />

      {/* Deep fill ambient light */}
      <ambientLight intensity={0.7} color="#14141A" />
    </>
  );
}

// 5. Complete Hero 3D Scene
export default function Hero3DExperience({
  scrollProgress = 0,
  pointer = { x: 0, y: 0 },
}) {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 7.8], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ArchitecturalLighting />
        <ArchitecturalFrames scrollProgress={scrollProgress} />
        <MarginSculptures pointer={pointer} scrollProgress={scrollProgress} />
        <AmbientDustParticles />
      </Canvas>
    </div>
  );
}