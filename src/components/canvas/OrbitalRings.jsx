import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * OrbitalRings creates the multi-axial planetary rings and orbiting
 * satellite nodes for "Vismaya Orbit".
 */
export default function OrbitalRings({ isExploring }) {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const satellitesRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const speed = isExploring ? 1.8 : 1.0;

    // Primary Equatorial Ring rotation
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.12 * speed;
    }

    // Inclined Ecliptic Ring
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.08 * speed;
      ring2Ref.current.rotation.x = Math.PI / 4 + Math.sin(time * 0.4) * 0.05;
    }

    // Distant Heliocentric Ring
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.05 * speed;
      ring3Ref.current.rotation.z += delta * 0.04 * speed;
    }

    // Orbital satellite nodes
    if (satellitesRef.current) {
      satellitesRef.current.rotation.z += delta * 0.22 * speed;
    }
  });

  return (
    <group>
      {/* 1. Primary Equatorial Orbital Ring */}
      <group ref={ring1Ref} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <mesh>
          <ringGeometry args={[2.55, 2.58, 96]} />
          <meshBasicMaterial
            color="#DEC097"
            side={THREE.DoubleSide}
            transparent
            opacity={0.65}
          />
        </mesh>

        <mesh>
          <ringGeometry args={[2.7, 2.72, 96]} />
          <meshBasicMaterial
            color="#9B7560"
            side={THREE.DoubleSide}
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>

      {/* 2. Inclined Ecliptic Orbit with Satellite Anchors */}
      <group ref={ring2Ref} rotation={[Math.PI / 3.2, -0.4, 0.2]}>
        <mesh>
          <ringGeometry args={[3.3, 3.32, 96]} />
          <meshBasicMaterial
            color="#C4A477"
            side={THREE.DoubleSide}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Orbiting Satellite Nodes */}
        <group ref={satellitesRef}>
          {/* Node 1: Full Stack Node */}
          <mesh position={[3.31, 0, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              color="#F4EBDD"
              emissive="#C4A477"
              emissiveIntensity={0.8}
            />
          </mesh>

          {/* Node 2: AI Engineering Node */}
          <mesh position={[-3.31 * 0.5, 3.31 * 0.866, 0]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial
              color="#DEC097"
              emissive="#DEC097"
              emissiveIntensity={0.6}
            />
          </mesh>

          {/* Node 3: Systems Architecture Node */}
          <mesh position={[-3.31 * 0.5, -3.31 * 0.866, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial
              color="#9B7560"
              emissive="#9B7560"
              emissiveIntensity={0.5}
            />
          </mesh>
        </group>
      </group>

      {/* 3. Outer Outer Elliptical Trajectory */}
      <group ref={ring3Ref} rotation={[-Math.PI / 4, 0.6, 0.1]}>
        <mesh>
          <ringGeometry args={[4.2, 4.215, 96]} />
          <meshBasicMaterial
            color="#DEC097"
            side={THREE.DoubleSide}
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>
    </group>
  );
}
