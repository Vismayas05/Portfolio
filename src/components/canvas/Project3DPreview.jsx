import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../../hooks/useInView';

// 1. StockMate 2.0: Inventory Vault & Storage Matrix
function InventoryMatrix({ isHovered }) {
  const meshRef = useRef();
  const wireRef = useRef();

  useFrame((state, delta) => {
    const speed = isHovered ? 1.8 : 0.8;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4 * speed;
      meshRef.current.rotation.x += delta * 0.2 * speed;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.2 * speed;
      wireRef.current.rotation.z += delta * 0.15 * speed;
    }
  });

  return (
    <group>
      {/* Central Solid Data Box */}
      <mesh ref={meshRef}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshPhysicalMaterial
          color="#3A2820"
          emissive="#C4A477"
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.85}
          clearcoat={0.6}
        />
      </mesh>

      {/* Outer Wireframe Grid Cage */}
      <mesh ref={wireRef}>
        <boxGeometry args={[1.9, 1.9, 1.9]} />
        <meshBasicMaterial
          color="#DEC097"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Orbiting Inventory Shards */}
      <mesh position={[1.4, 0.8, 0]}>
        <boxGeometry args={[0.25, 0.25, 0.25]} />
        <meshStandardMaterial color="#F4EBDD" emissive="#DEC097" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[-1.4, -0.6, 0.4]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#DEC097" emissive="#9B7560" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// 2. Ordo: Adaptive Task Polyhedron & Time Horizon
function TaskPolyhedron({ isHovered }) {
  const polyRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    const speed = isHovered ? 2.0 : 0.9;
    if (polyRef.current) {
      polyRef.current.rotation.y += delta * 0.35 * speed;
      polyRef.current.rotation.z += delta * 0.25 * speed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.3 * speed;
      ringRef.current.rotation.y += delta * 0.15 * speed;
    }
  });

  return (
    <group>
      {/* Faceted Octahedron representing structured tasks */}
      <mesh ref={polyRef}>
        <octahedronGeometry args={[1.3, 0]} />
        <meshPhysicalMaterial
          color="#2F382A"
          emissive="#DEC097"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.9}
          clearcoat={0.7}
        />
      </mesh>

      {/* Concentric Horizon Ring */}
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.8, 0.025, 16, 80]} />
          <meshStandardMaterial color="#C4A477" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Golden Priority Marker */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#F4EBDD" />
      </mesh>
    </group>
  );
}

// 3. AKO: Neural Synapse Core with Cognitive Pulses
function NeuralSynapse({ isHovered }) {
  const coreRef = useRef();
  const outerRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const speed = isHovered ? 2.2 : 1.0;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.3 * speed;
      const pulse = Math.sin(time * 2.5) * 0.08 + 1.0;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }

    if (outerRef.current) {
      outerRef.current.rotation.z -= delta * 0.25 * speed;
      outerRef.current.rotation.x += delta * 0.15 * speed;
    }
  });

  return (
    <group>
      {/* Central Synapse Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.95, 32, 32]} />
        <meshPhysicalMaterial
          color="#3A1D3A"
          emissive="#C4A477"
          emissiveIntensity={0.65}
          roughness={0.3}
          metalness={0.8}
          clearcoat={0.9}
        />
      </mesh>

      {/* Geodesic Neural Lattice */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial
          color="#DEC097"
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Synaptic Beacons */}
      <mesh position={[1.3, 0.8, 0.5]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#F4EBDD" emissive="#DEC097" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-1.2, -0.9, -0.4]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#C4A477" emissive="#C4A477" emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}

export default function Project3DPreview({ visualType, isHovered }) {
  const [containerRef, isInView] = useInView({ threshold: 0.1, rootMargin: '100px' });

  return (
    <div ref={containerRef} className="w-full h-56 sm:h-64 md:h-72 relative">
      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, Math.min(window.devicePixelRatio || 1, 2)]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight color="#34251F" intensity={1.2} />
        <directionalLight position={[4, 5, 4]} color="#F4EBDD" intensity={2.2} />
        <directionalLight position={[-4, -3, -3]} color="#C4A477" intensity={1.4} />
        <pointLight position={[0, -2, -3]} color="#9B7560" intensity={1.8} />

        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          {visualType === 'inventory-matrix' && <InventoryMatrix isHovered={isHovered} />}
          {visualType === 'task-polyhedron' && <TaskPolyhedron isHovered={isHovered} />}
          {visualType === 'neural-synapse' && <NeuralSynapse isHovered={isHovered} />}
        </Float>
      </Canvas>
    </div>
  );
}
