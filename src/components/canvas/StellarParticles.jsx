import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * StellarParticles generates subtle, warm cosmic dust particles in ivory
 * and champagne gold to provide depth and cinematic atmosphere.
 */
export default function StellarParticles({ count = 320, pointer }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const ivory = new THREE.Color('#F4EBDD');
    const gold = new THREE.Color('#C4A477');
    const bronze = new THREE.Color('#9B7560');

    for (let i = 0; i < count; i++) {
      // Distribute in a spherical cloud around the orbit
      const r = 3.5 + Math.random() * 7.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Color variation
      const choice = Math.random();
      const c = choice > 0.6 ? ivory : (choice > 0.3 ? gold : bronze);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
      pointsRef.current.rotation.x += delta * 0.008;

      // Gentle response to mouse pointer
      pointsRef.current.position.x += (pointer.x * 0.5 - pointsRef.current.position.x) * 0.02;
      pointsRef.current.position.y += (pointer.y * 0.5 - pointsRef.current.position.y) * 0.02;
    }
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
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
