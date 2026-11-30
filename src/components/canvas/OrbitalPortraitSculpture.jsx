import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Orbital Ring Mesh with Metallic Material
function MetallicOrbitalRing({
  radius = 2.2,
  tube = 0.025,
  color = '#C4A477',
  metalness = 0.94,
  roughness = 0.14,
  tilt = [0, 0, 0],
  rotSpeed = 0.2,
  scrollProgress = 0,
}) {
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.y += delta * rotSpeed;
    ringRef.current.rotation.z += delta * (rotSpeed * 0.4);
  });

  const scaleMultiplier = 1.0 + scrollProgress * 1.5;
  const opacity = Math.max(0, 1.0 - scrollProgress * 4.0);

  return (
    <group rotation={tilt} scale={scaleMultiplier}>
      <mesh ref={ringRef}>
        <torusGeometry args={[radius, tube, 16, 96]} />
        <meshStandardMaterial
          color={color}
          metalness={metalness}
          roughness={roughness}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

// 2. Satellite Object that Orbits Along an Inclined Ring Path
function OrbitingSatellite({
  radius = 2.2,
  tilt = [0, 0, 0],
  orbitSpeed = 0.6,
  type = 'cube', // 'cube' | 'sphere' | 'octa'
  color = '#FFFFFF',
  size = 0.14,
  initialAngle = 0,
  scrollProgress = 0,
}) {
  const meshRef = useRef();
  const euler = useMemo(() => new THREE.Euler(tilt[0], tilt[1], tilt[2]), [tilt]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * orbitSpeed + initialAngle;

    // Calculate position along circular orbit on XY plane, then apply 3D tilt
    const localPos = new THREE.Vector3(radius * Math.cos(t), radius * Math.sin(t), 0);
    localPos.applyEuler(euler);

    // Expand outward on scroll
    const scaleFactor = 1.0 + scrollProgress * 2.0;
    localPos.multiplyScalar(scaleFactor);

    meshRef.current.position.copy(localPos);

    // Self-tumbling
    meshRef.current.rotation.x += 0.02;
    meshRef.current.rotation.y += 0.03;
  });

  const opacity = Math.max(0, 1.0 - scrollProgress * 4.0);

  return (
    <mesh ref={meshRef}>
      {type === 'cube' && <boxGeometry args={[size, size, size]} />}
      {type === 'sphere' && <sphereGeometry args={[size * 0.65, 16, 16]} />}
      {type === 'octa' && <octahedronGeometry args={[size * 0.75, 0]} />}
      <meshStandardMaterial
        color={color}
        metalness={0.96}
        roughness={0.08}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

// 3. Golden Particle Trail along an Orbit
function OrbitalParticleTrail({ radius = 2.2, tilt = [0, 0, 0], speed = 0.5, count = 60 }) {
  const pointsRef = useRef();
  const euler = useMemo(() => new THREE.Euler(tilt[0], tilt[1], tilt[2]), [tilt]);

  const [positions, offsets] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const offs = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      offs[i] = (i / count) * Math.PI * 2;
    }
    return [pos, offs];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    const posArr = pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const angle = t + offsets[i];
      const p = new THREE.Vector3(radius * Math.cos(angle), radius * Math.sin(angle), 0);
      p.applyEuler(euler);

      posArr[i * 3]     = p.x;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = p.z;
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
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 4. Portrait Texture Plane in 3D Space
function PortraitPlane({ textureUrl = '/portrait-cutout.png', scrollProgress = 0 }) {
  const texture = useLoader(THREE.TextureLoader, textureUrl);
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    // Subtle breathing float
    meshRef.current.position.y = -0.15 + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.035;

    // Scroll fade & glide down
    if (scrollProgress > 0) {
      meshRef.current.position.y -= scrollProgress * 1.8;
      if (meshRef.current.material) {
        meshRef.current.material.opacity = Math.max(0, 1.0 - scrollProgress * 3.5);
      }
    }
  });

  return (
    <group>
      {/* Soft Golden Halo Backlight behind portrait */}
      <mesh position={[0, -0.1, -0.06]}>
        <planeGeometry args={[3.2, 4.2]} />
        <meshBasicMaterial
          color="#C4A477"
          transparent
          opacity={Math.max(0, 0.12 - scrollProgress * 0.4)}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Real High-Resolution Portrait Plane */}
      <mesh ref={meshRef} position={[0, -0.15, 0]}>
        <planeGeometry args={[2.95, 3.87]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.02}
          depthWrite={true}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// 5. Complete Orbital Sculpture Installation
export default function OrbitalPortraitSculpture({
  scrollProgress = 0,
  pointer = { x: 0, y: 0 },
}) {
  const groupRef = useRef();

  useFrame(() => {
    if (!groupRef.current) return;
    // Smooth 3D mouse parallax response
    const targetRotX = -pointer.y * 0.18;
    const targetRotY = pointer.x * 0.22;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);

    // Subtle position translation with mouse
    const targetPosX = pointer.x * 0.25;
    const targetPosY = pointer.y * 0.18;
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPosX, 0.08);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosY, 0.08);
  });

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      {/* 1. Real Photograph at Orbital Center */}
      <React.Suspense fallback={null}>
        <PortraitPlane textureUrl="/portrait-cutout.png" scrollProgress={scrollProgress} />
      </React.Suspense>

      {/* 2. Ring 1: Primary Champagne Gold Ring (Tilted, loops in front of chest & behind head) */}
      <MetallicOrbitalRing
        radius={2.3}
        tube={0.026}
        color="#C4A477"
        metalness={0.94}
        roughness={0.14}
        tilt={[Math.PI / 3, Math.PI / 9, 0]}
        rotSpeed={0.24}
        scrollProgress={scrollProgress}
      />
      {/* Satellite 1: Beveled Metallic Cube */}
      <OrbitingSatellite
        radius={2.3}
        tilt={[Math.PI / 3, Math.PI / 9, 0]}
        orbitSpeed={0.55}
        type="cube"
        color="#FFFFFF"
        size={0.15}
        initialAngle={0}
        scrollProgress={scrollProgress}
      />
      {/* Golden Particle Trail along Ring 1 */}
      <OrbitalParticleTrail
        radius={2.3}
        tilt={[Math.PI / 3, Math.PI / 9, 0]}
        speed={0.55}
        count={55}
      />

      {/* 3. Ring 2: Platinum Chrome Ring (Counter-tilted, loops around shoulders) */}
      <MetallicOrbitalRing
        radius={1.9}
        tube={0.022}
        color="#CCD3DE"
        metalness={0.96}
        roughness={0.1}
        tilt={[-Math.PI / 4, 0, Math.PI / 6]}
        rotSpeed={-0.3}
        scrollProgress={scrollProgress}
      />
      {/* Satellite 2: Polished Chrome Sphere */}
      <OrbitingSatellite
        radius={1.9}
        tilt={[-Math.PI / 4, 0, Math.PI / 6]}
        orbitSpeed={-0.65}
        type="sphere"
        color="#DEC097"
        size={0.13}
        initialAngle={Math.PI / 2}
        scrollProgress={scrollProgress}
      />

      {/* 4. Ring 3: Deep Bronze / Titanium Equatorial Ring (Revolves around lower plinth) */}
      <MetallicOrbitalRing
        radius={2.65}
        tube={0.018}
        color="#A38355"
        metalness={0.88}
        roughness={0.22}
        tilt={[Math.PI / 10, -Math.PI / 4, 0]}
        rotSpeed={0.18}
        scrollProgress={scrollProgress}
      />
      {/* Satellite 3: Faceted Octahedron */}
      <OrbitingSatellite
        radius={2.65}
        tilt={[Math.PI / 10, -Math.PI / 4, 0]}
        orbitSpeed={0.42}
        type="octa"
        color="#FFFFFF"
        size={0.14}
        initialAngle={Math.PI}
        scrollProgress={scrollProgress}
      />

      {/* 5. Ring 4: Outer Fine Golden Orbit Track */}
      <MetallicOrbitalRing
        radius={2.95}
        tube={0.012}
        color="#C4A477"
        metalness={0.92}
        roughness={0.2}
        tilt={[-Math.PI / 8, Math.PI / 5, Math.PI / 12]}
        rotSpeed={0.12}
        scrollProgress={scrollProgress}
      />
      {/* Satellite 4: Miniature Gyro Torus */}
      <OrbitingSatellite
        radius={2.95}
        tilt={[-Math.PI / 8, Math.PI / 5, Math.PI / 12]}
        orbitSpeed={-0.35}
        type="cube"
        color="#C4A477"
        size={0.11}
        initialAngle={Math.PI * 1.5}
        scrollProgress={scrollProgress}
      />
    </group>
  );
}