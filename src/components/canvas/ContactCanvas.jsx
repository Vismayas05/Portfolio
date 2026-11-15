import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../../hooks/useInView';

function GravitationalSingularity() {
  const portalRef = useRef();
  const innerRingRef = useRef();
  const outerRingRef = useRef();
  const coreMeshRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (portalRef.current) {
      portalRef.current.rotation.z += delta * 0.15;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = Math.sin(time * 0.5) * 0.25;
      innerRingRef.current.rotation.y += delta * 0.3;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.y -= delta * 0.2;
      outerRingRef.current.rotation.x = Math.cos(time * 0.4) * 0.2;
    }

    if (coreMeshRef.current) {
      const pulse = Math.sin(time * 1.8) * 0.06 + 1.0;
      coreMeshRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group ref={portalRef}>
      {/* 1. Luminous Core Singularity */}
      <mesh ref={coreMeshRef}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshPhysicalMaterial
          color="#34251F"
          emissive="#C4A477"
          emissiveIntensity={0.6}
          roughness={0.25}
          metalness={0.9}
          clearcoat={0.9}
        />
      </mesh>

      {/* 2. Concentric Singularity Rings */}
      <group ref={innerRingRef}>
        <mesh>
          <torusGeometry args={[1.4, 0.02, 16, 96]} />
          <meshStandardMaterial
            color="#DEC097"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>

      <group ref={outerRingRef} rotation={[Math.PI / 3, 0.5, 0]}>
        <mesh>
          <torusGeometry args={[1.8, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#9B7560"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* 3. Outer Geodesic Halo */}
      <mesh>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial
          color="#F4EBDD"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* 4. Surrounding Micro-Beacons */}
      <mesh position={[1.4, 0.5, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color="#F4EBDD" />
      </mesh>
      <mesh position={[-1.4, -0.4, 0.3]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#DEC097" />
      </mesh>
      <mesh position={[0, 1.5, -0.3]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#9B7560" />
      </mesh>
    </group>
  );
}

export default function ContactCanvas() {
  const [containerRef, isInView] = useInView({ threshold: 0.1, rootMargin: '100px' });

  return (
    <div ref={containerRef} className="w-full h-72 sm:h-80 md:h-96 relative pointer-events-none">
      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0, 0, 4.6], fov: 45 }}
        dpr={[1, Math.min(window.devicePixelRatio || 1, 2)]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight color="#34251F" intensity={1.2} />
        <directionalLight position={[4, 5, 4]} color="#F4EBDD" intensity={2.2} />
        <directionalLight position={[-4, -3, -3]} color="#C4A477" intensity={1.4} />
        <pointLight position={[0, -2, -3]} color="#DEC097" intensity={1.8} />

        <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.35}>
          <GravitationalSingularity />
        </Float>
      </Canvas>
    </div>
  );
}
