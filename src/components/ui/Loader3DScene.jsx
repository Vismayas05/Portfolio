import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Instantly Visible Architectural Tunnel Frames (Visible from t = 0.0s)
function TunnelPortalFrames({ progress }) {
  const groupRef = useRef();

  const frames = useMemo(() => {
    const list = [];
    for (let i = 0; i < 9; i++) {
      list.push({
        z: 6 - i * 3.8,
        w: 9.0 + i * 0.4,
        h: 6.0 + i * 0.25,
      });
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Continuous smooth forward travel
    groupRef.current.position.z += delta * 2.2;
    if (groupRef.current.position.z > 3.8) {
      groupRef.current.position.z = 0;
    }
  });

  return (
    <group ref={groupRef}>
      {frames.map((f, i) => (
        <group key={i} position={[0, 0, f.z]}>
          {/* Faint Architectural Perimeter — Immediately visible */}
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(f.w, f.h, 0.06)]} />
            <lineBasicMaterial
              color="#C4A477"
              transparent
              opacity={Math.max(0.12, 0.45 - (i / 9) * 0.35)}
            />
          </lineSegments>

          {/* Golden Edge Lighting Markers */}
          <mesh position={[-f.w / 2, f.h / 2, 0]}>
            <boxGeometry args={[0.3, 0.05, 0.05]} />
            <meshStandardMaterial
              color="#DEC097"
              emissive="#C4A477"
              emissiveIntensity={0.6 + Math.min(1, progress * 1.5) * 0.4}
              metalness={0.9}
            />
          </mesh>
          <mesh position={[f.w / 2, f.h / 2, 0]}>
            <boxGeometry args={[0.3, 0.05, 0.05]} />
            <meshStandardMaterial
              color="#DEC097"
              emissive="#C4A477"
              emissiveIntensity={0.6 + Math.min(1, progress * 1.5) * 0.4}
              metalness={0.9}
            />
          </mesh>
          <mesh position={[-f.w / 2, -f.h / 2, 0]}>
            <boxGeometry args={[0.3, 0.05, 0.05]} />
            <meshStandardMaterial
              color="#DEC097"
              emissive="#C4A477"
              emissiveIntensity={0.6}
              metalness={0.9}
            />
          </mesh>
          <mesh position={[f.w / 2, -f.h / 2, 0]}>
            <boxGeometry args={[0.3, 0.05, 0.05]} />
            <meshStandardMaterial
              color="#DEC097"
              emissive="#C4A477"
              emissiveIntensity={0.6}
              metalness={0.9}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 2. Dimensional Metallic Architectural Frame that moves into position (Phase 1.5–2.5s)
function DimensionalCenterFrame({ progress }) {
  const meshRef = useRef();

  // Moves into position between progress 0.45 and 0.85
  const frameAlpha = Math.min(1, Math.max(0, (progress - 0.35) * 3.0));
  const scale = 0.85 + Math.min(0.15, Math.max(0, (progress - 0.35) * 0.4));

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.04;
    meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.4) * 0.03;
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]} scale={scale}>
      {/* Outer Golden Border Frame */}
      <mesh>
        <boxGeometry args={[4.2, 5.6, 0.12]} />
        <meshStandardMaterial
          color="#15161A"
          metalness={0.88}
          roughness={0.25}
          transparent
          opacity={frameAlpha * 0.85}
        />
      </mesh>

      {/* Champagne Gold Outer Trim */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(4.25, 5.65, 0.14)]} />
        <lineBasicMaterial color="#C4A477" transparent opacity={frameAlpha} />
      </lineSegments>

      {/* Solid Beveled Metallic Corners */}
      <mesh position={[-2.1, 2.8, 0.08]}>
        <boxGeometry args={[0.4, 0.08, 0.08]} />
        <meshStandardMaterial color="#DEC097" metalness={0.95} roughness={0.12} transparent opacity={frameAlpha} />
      </mesh>
      <mesh position={[2.1, 2.8, 0.08]}>
        <boxGeometry args={[0.4, 0.08, 0.08]} />
        <meshStandardMaterial color="#DEC097" metalness={0.95} roughness={0.12} transparent opacity={frameAlpha} />
      </mesh>
      <mesh position={[-2.1, -2.8, 0.08]}>
        <boxGeometry args={[0.4, 0.08, 0.08]} />
        <meshStandardMaterial color="#DEC097" metalness={0.95} roughness={0.12} transparent opacity={frameAlpha} />
      </mesh>
      <mesh position={[2.1, -2.8, 0.08]}>
        <boxGeometry args={[0.4, 0.08, 0.08]} />
        <meshStandardMaterial color="#DEC097" metalness={0.95} roughness={0.12} transparent opacity={frameAlpha} />
      </mesh>
    </group>
  );
}

// 3. Subtle Ambient Dust Particles
function FloatingParticles() {
  const count = 160;
  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return [pos];
  }, [count]);

  const pointsRef = useRef();

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posArr = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 2] += delta * 0.7;
      if (posArr[i * 3 + 2] > 7) posArr[i * 3 + 2] = -9;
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
        size={0.034}
        color="#DEC097"
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 4. Sweeping Dynamic Light & Camera Glide
function CinematicLightingAndCamera({ progress }) {
  const lightRef = useRef();

  useFrame((state) => {
    // Light sweeps from left to right across the scene (Phase 1.5–2.5s)
    if (lightRef.current) {
      const sweepX = -8.0 + progress * 16.0;
      lightRef.current.position.x = sweepX;
    }

    // Camera smoothly glides forward: z moves from 10.5 down to 5.5
    let targetZ = 10.5 - progress * 5.0;
    if (progress > 0.82) {
      // Final forward glide into hero
      targetZ -= (progress - 0.82) * 2.5;
    }
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.08);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.65} color="#181820" />
      <directionalLight ref={lightRef} position={[-6, 6, 5]} intensity={2.4} color="#FFF2DC" />
      <directionalLight position={[6, -4, -4]} intensity={1.2} color="#C8D4E5" />
    </>
  );
}

// 5. Complete Loader 3D Canvas
export default function Loader3DScene({ phaseProgress = 0 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10.5], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
    >
      <CinematicLightingAndCamera progress={phaseProgress} />
      <TunnelPortalFrames progress={phaseProgress} />
      <FloatingParticles />
      <DimensionalCenterFrame progress={phaseProgress} />
    </Canvas>
  );
}