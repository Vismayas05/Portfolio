import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import CelestialCore from './CelestialCore';
import OrbitalRings from './OrbitalRings';

// 1. About Waypoint: The Celestial Astrolabe Artifact
function AstrolabeArtifact({ position = [3.8, -0.6, -3.5] }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.15;
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.2;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.18;
  });

  return (
    <group ref={groupRef} position={position}>
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[1.5, 0.02, 16, 64]} />
          <meshStandardMaterial color="#C4A477" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>
      <group ref={ring2Ref} rotation={[Math.PI / 3, 0.4, 0]}>
        <mesh>
          <torusGeometry args={[1.25, 0.018, 16, 64]} />
          <meshStandardMaterial color="#DEC097" metalness={0.85} roughness={0.3} />
        </mesh>
      </group>
      <mesh>
        <octahedronGeometry args={[0.45, 0]} />
        <meshPhysicalMaterial
          color="#34251F"
          emissive="#C4A477"
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.9}
          clearcoat={0.8}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshBasicMaterial color="#F4EBDD" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

// 2. Projects Waypoint: The 3D Project Milestone Artifacts in Space
function ProjectArtifacts({ position = [-3.8, -0.6, -11] }) {
  const vaultRef = useRef();
  const polyRef = useRef();
  const synRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (vaultRef.current) {
      vaultRef.current.rotation.y += delta * 0.3;
      vaultRef.current.rotation.x += delta * 0.15;
    }
    if (polyRef.current) {
      polyRef.current.rotation.y -= delta * 0.25;
      polyRef.current.rotation.z += delta * 0.2;
    }
    if (synRef.current) {
      synRef.current.rotation.z += delta * 0.2;
      const pulse = Math.sin(time * 2.0) * 0.08 + 1.0;
      synRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group position={position}>
      {/* Artifact A: StockMate 2.0 Data Vault */}
      <group ref={vaultRef} position={[0, 1.8, 0]}>
        <mesh>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshPhysicalMaterial
            color="#3A2820"
            emissive="#C4A477"
            emissiveIntensity={0.4}
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[1.45, 1.45, 1.45]} />
          <meshBasicMaterial color="#DEC097" wireframe transparent opacity={0.35} />
        </mesh>
      </group>

      {/* Artifact B: Ordo Task Polyhedron */}
      <group ref={polyRef} position={[1.4, -0.5, 1]}>
        <mesh>
          <octahedronGeometry args={[0.9, 0]} />
          <meshPhysicalMaterial
            color="#2A3423"
            emissive="#DEC097"
            emissiveIntensity={0.35}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.3, 0.02, 16, 48]} />
          <meshStandardMaterial color="#C4A477" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Artifact C: AKO Neural Synapse */}
      <group ref={synRef} position={[-1.2, -2.2, 0.5]}>
        <mesh>
          <sphereGeometry args={[0.7, 24, 24]} />
          <meshPhysicalMaterial
            color="#3A1D3A"
            emissive="#C4A477"
            emissiveIntensity={0.6}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#DEC097" wireframe transparent opacity={0.4} />
        </mesh>
      </group>
    </group>
  );
}

// 3. Beyond Code Waypoint: The Stellar Constellation Web
function BeyondCodeConstellation({ position = [2.2, 2.6, -18] }) {
  const groupRef = useRef();

  const [nodes, linePositions] = useMemo(() => {
    const rawNodes = [
      [0, 1.2, 0], [1.2, 0.6, 0.3], [-1.0, 0.8, -0.2],
      [1.6, -0.6, -0.4], [-1.4, -0.4, 0.4], [0.4, -1.2, 0.2],
      [-0.5, -1.5, -0.3], [0, 0, 0.8], [0.8, 1.8, -0.4], [-0.8, 1.9, 0.3]
    ];
    const points = [];
    for (let i = 0; i < rawNodes.length; i++) {
      for (let j = i + 1; j < rawNodes.length; j++) {
        const p1 = rawNodes[i];
        const p2 = rawNodes[j];
        const dist = Math.hypot(p1[0] - p2[0], p1[1] - p2[1], p1[2] - p2[2]);
        if (dist < 1.9) {
          points.push(...p1, ...p2);
        }
      }
    }
    return [rawNodes, new Float32Array(points)];
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
      groupRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#C4A477" transparent opacity={0.35} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#F4EBDD" : "#DEC097"}
            emissive="#C4A477"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.015, 16, 64]} />
        <meshBasicMaterial color="#9B7560" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

// 4. Contact Waypoint: The Gravitational Horizon Singularity
function GravitationalHorizon({ position = [0, -1.5, -27] }) {
  const coreRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (coreRef.current) {
      const pulse = Math.sin(time * 1.6) * 0.05 + 1.0;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.15;
      ringRef.current.rotation.x = Math.sin(time * 0.4) * 0.2;
    }
  });

  return (
    <group position={position}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshPhysicalMaterial
          color="#34251F"
          emissive="#C4A477"
          emissiveIntensity={0.65}
          roughness={0.25}
          metalness={0.9}
          clearcoat={0.9}
        />
      </mesh>

      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.35, 0.02, 16, 80]} />
          <meshStandardMaterial color="#DEC097" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.75, 0.018, 16, 80]} />
          <meshStandardMaterial color="#9B7560" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      <mesh>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#F4EBDD" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

// 5. Global Cosmic Dust Field Spanning Entire Camera Path
function ContinuousStarfield({ count = 500 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const ivory = new THREE.Color('#F4EBDD');
    const gold = new THREE.Color('#C4A477');
    const bronze = new THREE.Color('#9B7560');

    for (let i = 0; i < count; i++) {
      // Spread across camera trajectory: Z from +8 down to -32
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = 8 - Math.random() * 40;

      const choice = Math.random();
      const c = choice > 0.6 ? ivory : (choice > 0.3 ? gold : bronze);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015;
      pointsRef.current.rotation.x += delta * 0.008;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function UnifiedWorld({ pointer }) {
  return (
    <group>
      {/* Sector 01: Home Celestial Core & Planetary Orbits at Origin */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <CelestialCore isExploring={false} pointer={pointer} />
        <OrbitalRings isExploring={false} />
      </Float>

      {/* Sector 02: About Astrolabe Milestone */}
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.35}>
        <AstrolabeArtifact />
      </Float>

      {/* Sector 03: Projects 3D Artifacts Milestone */}
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.3}>
        <ProjectArtifacts />
      </Float>

      {/* Sector 04: Beyond Code Stellar Constellation */}
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.25}>
        <BeyondCodeConstellation />
      </Float>

      {/* Sector 05: Contact Singularity Horizon */}
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.3}>
        <GravitationalHorizon />
      </Float>

      {/* Global continuous cosmic dust volume */}
      <ContinuousStarfield count={500} />
    </group>
  );
}
