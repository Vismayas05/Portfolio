import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * CelestialCore represents the handcrafted 3D central star / planetary core
 * of the "Vismaya Orbit" universe. Built with multi-layered geometry,
 * subtle Fresnel-like rim glow, and responsive rotation.
 */
export default function CelestialCore({ isExploring, pointer }) {
  const groupRef = useRef();
  const innerCoreRef = useRef();
  const atmosphereRef = useRef();
  const outerCoronaRef = useRef();
  const tiltRef = useRef({ x: 0, z: 0 });

  // Create subtle procedural noise displacement for organic celestial surface
  const [wireframeGeometry, coreMaterial] = useMemo(() => {
    const geom = new THREE.IcosahedronGeometry(1.65, 4);
    
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#3A2A22'),
      emissive: new THREE.Color('#C4A477'),
      emissiveIntensity: 0.25,
      roughness: 0.35,
      metalness: 0.82,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
      reflectivity: 0.9,
      wireframe: false,
    });
    return [geom, mat];
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Base harmonic rotation
      const speedMultiplier = isExploring ? 1.6 : 1.0;
      groupRef.current.rotation.y += delta * 0.18 * speedMultiplier;

      // Smooth mouse parallax tilt without jitter
      const targetTiltX = (pointer.y * 0.35);
      const targetTiltY = (pointer.x * 0.35);
      tiltRef.current.x += (targetTiltX - tiltRef.current.x) * 0.05;
      tiltRef.current.z += (-targetTiltY - tiltRef.current.z) * 0.05;

      groupRef.current.rotation.x = Math.sin(time * 0.25) * 0.08 + tiltRef.current.x;
      groupRef.current.rotation.z = tiltRef.current.z;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.3;
      innerCoreRef.current.rotation.z += delta * 0.1;
      const pulse = Math.sin(time * 1.5) * 0.03 + 1;
      innerCoreRef.current.scale.set(pulse, pulse, pulse);
    }

    if (atmosphereRef.current) {
      const atmoPulse = Math.sin(time * 1.2 + 1.0) * 0.02 + 1.02;
      atmosphereRef.current.scale.set(atmoPulse, atmoPulse, atmoPulse);
    }

    if (outerCoronaRef.current) {
      outerCoronaRef.current.rotation.z -= delta * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Main Dense Celestial Sphere */}
      <mesh geometry={wireframeGeometry} material={coreMaterial} castShadow receiveShadow />

      {/* 2. Geometric Lattice Overcoat (champagne gold geodesic facets) */}
      <mesh>
        <icosahedronGeometry args={[1.68, 2]} />
        <meshStandardMaterial
          color="#DEC097"
          wireframe
          transparent
          opacity={0.22}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* 3. Deep Internal Luminescent Core */}
      <mesh ref={innerCoreRef}>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshBasicMaterial
          color="#C4A477"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* 4. Atmospheric Soft Glow Shell */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[1.82, 36, 36]} />
        <meshStandardMaterial
          color="#9B7560"
          transparent
          opacity={0.16}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* 5. Outer Ethereal Corona (champagne radiance) */}
      <mesh ref={outerCoronaRef}>
        <sphereGeometry args={[2.05, 32, 32]} />
        <meshBasicMaterial
          color="#C4A477"
          transparent
          opacity={0.07}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
