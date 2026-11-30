import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Faint Architectural Tunnel Frames for Loader
function TunnelFrames({ progress }) {
  const groupRef = useRef();

  const frames = useMemo(() => {
    const list = [];
    for (let i = 0; i < 12; i++) {
      list.push({
        z: 8 - i * 3.5,
        scale: 1.0 + i * 0.05,
      });
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Slow camera advance illusion
    groupRef.current.position.z += delta * 1.8;
    if (groupRef.current.position.z > 3.5) {
      groupRef.current.position.z = 0;
    }
  });

  return (
    <group ref={groupRef}>
      {frames.map((f, i) => (
        <group key={i} position={[0, 0, f.z]}>
          {/* Rectangular Portal Frame */}
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(7.5 * f.scale, 5.0 * f.scale, 0.05)]} />
            <lineBasicMaterial
              color="#C4A477"
              transparent
              opacity={Math.min(0.35, Math.max(0.04, (1 - (i / 12)) * 0.4))}
            />
          </lineSegments>

          {/* Corner Accent Brackets */}
          <mesh position={[-3.75 * f.scale, 2.5 * f.scale, 0]}>
            <boxGeometry args={[0.2, 0.04, 0.04]} />
            <meshBasicMaterial color="#DEC097" transparent opacity={0.5} />
          </mesh>
          <mesh position={[3.75 * f.scale, 2.5 * f.scale, 0]}>
            <boxGeometry args={[0.2, 0.04, 0.04]} />
            <meshBasicMaterial color="#DEC097" transparent opacity={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 2. Floating Geometric Objects (Cubes, Octahedrons, Prisms)
function GeometricDrift({ phaseProgress }) {
  const groupRef = useRef();

  const items = useMemo(() => [
    { type: 'cube', pos: [-2.6, 1.4, 2.0], rot: [0.3, 0.4, 0.1], scale: 0.35, color: '#C4A477' },
    { type: 'octa', pos: [2.8, -1.2, 1.0], rot: [-0.2, 0.5, 0.3], scale: 0.42, color: '#CCD3DE' },
    { type: 'cube', pos: [2.2, 1.8, -1.5], rot: [0.4, -0.3, 0.2], scale: 0.28, color: '#DEC097' },
    { type: 'octa', pos: [-2.4, -1.6, -1.0], rot: [-0.3, 0.2, -0.4], scale: 0.38, color: '#E2E6EE' },
    { type: 'cube', pos: [-1.8, 2.2, -4.0], rot: [0.2, 0.3, 0.2], scale: 0.45, color: '#A38355' },
    { type: 'octa', pos: [2.0, -2.0, -3.5], rot: [0.3, -0.4, 0.1], scale: 0.4, color: '#CCD3DE' },
  ], []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      child.rotation.x += delta * (0.3 + i * 0.1);
      child.rotation.y += delta * (0.4 + i * 0.08);
      child.position.y += Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.003;
    });
  });

  const visibleOpacity = Math.min(1, Math.max(0, (phaseProgress - 0.15) * 2.5));

  return (
    <group ref={groupRef}>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos} scale={it.scale}>
          {it.type === 'cube' ? (
            <boxGeometry args={[1, 1, 1]} />
          ) : (
            <octahedronGeometry args={[1, 0]} />
          )}
          <meshStandardMaterial
            color={it.color}
            metalness={0.92}
            roughness={0.15}
            transparent
            opacity={visibleOpacity}
          />
        </mesh>
      ))}
    </group>
  );
}

// 3. Multi-Axis Metallic Orbital Rings with Gold Light Trail
function AssemblingOrbitalRings({ phaseProgress }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  // Phase 3 triggers ring expansion & assembly (progress 0.35 to 1.0)
  const assemblyScale = Math.min(1, Math.max(0, (phaseProgress - 0.32) * 2.8));
  const ringOpacity = Math.min(1, Math.max(0, (phaseProgress - 0.30) * 3.0));

  useFrame((state, delta) => {
    if (ring1.current) ring1.current.rotation.y += delta * 0.55;
    if (ring2.current) ring2.current.rotation.x -= delta * 0.45;
    if (ring3.current) ring3.current.rotation.z += delta * 0.65;
  });

  return (
    <group scale={assemblyScale}>
      {/* Ring 1: Primary Champagne Gold Ring */}
      <group ref={ring1} rotation={[Math.PI / 3, Math.PI / 8, 0]}>
        <mesh>
          <torusGeometry args={[2.2, 0.028, 16, 80]} />
          <meshStandardMaterial
            color="#C4A477"
            metalness={0.95}
            roughness={0.12}
            transparent
            opacity={ringOpacity}
          />
        </mesh>
        {/* Orbiting Satellite Node */}
        <mesh position={[2.2, 0, 0]}>
          <boxGeometry args={[0.14, 0.14, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.98} roughness={0.05} />
        </mesh>
      </group>

      {/* Ring 2: Platinum Silver Counter-Rotating Ring */}
      <group ref={ring2} rotation={[-Math.PI / 4, 0, Math.PI / 6]}>
        <mesh>
          <torusGeometry args={[1.8, 0.022, 16, 72]} />
          <meshStandardMaterial
            color="#CCD3DE"
            metalness={0.94}
            roughness={0.14}
            transparent
            opacity={ringOpacity}
          />
        </mesh>
        <mesh position={[0, 1.8, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#DEC097" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Ring 3: Equatorial Track */}
      <group ref={ring3} rotation={[Math.PI / 10, -Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[2.55, 0.016, 16, 84]} />
          <meshStandardMaterial
            color="#DEC097"
            metalness={0.92}
            roughness={0.18}
            transparent
            opacity={ringOpacity * 0.85}
          />
        </mesh>
        <mesh position={[0, 0, 2.55]}>
          <octahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.95} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}

// 4. Floating Dust Particles
function DustParticles() {
  const count = 280;
  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return [pos];
  }, []);

  const pointsRef = useRef();

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posArr = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 2] += delta * 0.6;
      if (posArr[i * 3 + 2] > 8) {
        posArr[i * 3 + 2] = -8;
      }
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
        size={0.035}
        color="#DEC097"
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 5. Camera Motion Controller for Cinematic sequence
function IntroCameraController({ phaseProgress }) {
  useFrame((state) => {
    // Camera glides forward through tunnel as progress advances
    // Frame 1-2: z moves from 11.5 down to 6.8
    // Frame 5: camera moves forward through structure down to 3.8
    let targetZ = 11.5 - phaseProgress * 5.5;
    if (phaseProgress > 0.85) {
      // Final forward glide into hero
      const endT = (phaseProgress - 0.85) / 0.15;
      targetZ = 6.8 - endT * 2.8;
    }

    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.08);
    state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    state.camera.position.y = Math.cos(state.clock.elapsedTime * 0.35) * 0.12;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

// 6. Complete Loader Scene
export default function Loader3DScene({ phaseProgress = 0 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 11.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
    >
      {/* Studio Lighting */}
      <ambientLight intensity={0.5 + phaseProgress * 0.4} color="#15151B" />
      <directionalLight position={[5, 7, 6]} intensity={1.8 + phaseProgress * 1.0} color="#FFF2DC" />
      <directionalLight position={[-6, -3, -4]} intensity={1.2} color="#CCD3DE" />
      <pointLight position={[0, 0, 1]} intensity={phaseProgress * 1.5} color="#C4A477" distance={6} />

      <IntroCameraController phaseProgress={phaseProgress} />
      <TunnelFrames progress={phaseProgress} />
      <DustParticles />
      <GeometricDrift phaseProgress={phaseProgress} />
      <AssemblingOrbitalRings phaseProgress={phaseProgress} />
    </Canvas>
  );
}