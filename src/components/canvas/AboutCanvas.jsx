import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../../hooks/useInView';

function Astrolabe() {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.25;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.18;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.4;
      coreRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer Meridian Ring */}
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[1.8, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#C4A477"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Inclined Ecliptic Ring */}
      <group ref={ring2Ref} rotation={[Math.PI / 3.5, 0.4, 0]}>
        <mesh>
          <torusGeometry args={[1.5, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#DEC097"
            metalness={0.85}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* Inner Horizon Ring */}
      <group ref={ring3Ref} rotation={[-Math.PI / 4, 0.6, 0.2]}>
        <mesh>
          <torusGeometry args={[1.2, 0.018, 16, 64]} />
          <meshStandardMaterial
            color="#9B7560"
            metalness={0.8}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* Central Academic Geometrical Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshPhysicalMaterial
          color="#34251F"
          emissive="#C4A477"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.9}
          clearcoat={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Geodesic Wireframe Shell around Core */}
      <mesh>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial
          color="#F4EBDD"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

export default function AboutCanvas() {
  const [containerRef, isInView] = useInView({ threshold: 0.1, rootMargin: '100px' });

  return (
    <div ref={containerRef} className="w-full h-80 sm:h-96 md:h-[450px] relative pointer-events-none">
      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, Math.min(window.devicePixelRatio || 1, 2)]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight color="#34251F" intensity={1.2} />
        <directionalLight position={[4, 5, 4]} color="#F4EBDD" intensity={2.0} />
        <directionalLight position={[-4, -3, -3]} color="#C4A477" intensity={1.2} />
        <pointLight position={[0, -2, -3]} color="#9B7560" intensity={1.5} />

        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
          <Astrolabe />
        </Float>
      </Canvas>
    </div>
  );
}
