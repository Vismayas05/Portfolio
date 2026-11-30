import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import OrbitalPortraitSculpture from './OrbitalPortraitSculpture';

// 1. Procedural Chess Piece Geometries
function createPawnGeometry() {
  const pts = [];
  pts.push(new THREE.Vector2(0.58, 0));
  pts.push(new THREE.Vector2(0.58, 0.08));
  pts.push(new THREE.Vector2(0.50, 0.16));
  pts.push(new THREE.Vector2(0.40, 0.26));
  pts.push(new THREE.Vector2(0.38, 0.36));
  pts.push(new THREE.Vector2(0.24, 0.85));
  pts.push(new THREE.Vector2(0.34, 1.0));
  pts.push(new THREE.Vector2(0.20, 1.1));
  // Spherical head
  for (let a = -Math.PI / 2; a <= Math.PI / 2; a += Math.PI / 12) {
    pts.push(new THREE.Vector2(0.30 * Math.cos(a), 1.42 + 0.30 * Math.sin(a)));
  }
  return new THREE.LatheGeometry(pts, 36);
}

function createQueenGeometry() {
  const pts = [];
  pts.push(new THREE.Vector2(0.72, 0));
  pts.push(new THREE.Vector2(0.72, 0.12));
  pts.push(new THREE.Vector2(0.62, 0.24));
  pts.push(new THREE.Vector2(0.48, 0.38));
  pts.push(new THREE.Vector2(0.44, 0.52));
  pts.push(new THREE.Vector2(0.28, 1.35));
  pts.push(new THREE.Vector2(0.42, 1.55));
  pts.push(new THREE.Vector2(0.50, 1.85));
  pts.push(new THREE.Vector2(0.44, 1.92));
  pts.push(new THREE.Vector2(0.26, 2.05));
  pts.push(new THREE.Vector2(0.14, 2.2));
  pts.push(new THREE.Vector2(0, 2.25));
  return new THREE.LatheGeometry(pts, 36);
}

function createRookGeometry() {
  const pts = [];
  pts.push(new THREE.Vector2(0.65, 0));
  pts.push(new THREE.Vector2(0.65, 0.14));
  pts.push(new THREE.Vector2(0.54, 0.26));
  pts.push(new THREE.Vector2(0.42, 0.38));
  pts.push(new THREE.Vector2(0.38, 1.25));
  pts.push(new THREE.Vector2(0.48, 1.45));
  pts.push(new THREE.Vector2(0.52, 1.85));
  pts.push(new THREE.Vector2(0.45, 1.85));
  pts.push(new THREE.Vector2(0.45, 1.7));
  pts.push(new THREE.Vector2(0, 1.7));
  return new THREE.LatheGeometry(pts, 32);
}

// 2. Individual Floating 3D Object with dynamic physics
function FloatingSculpture({
  geometry,
  materialProps,
  initialPos,
  rotationSpeed = [0.2, 0.3, 0.1],
  floatSpeed = 1.0,
  floatAmplitude = 0.15,
  scale = 1.0,
  pointer,
  scrollProgress = 0,
  depthParallax = 1.0,
  isForeground = false,
}) {
  const meshRef = useRef();
  const initY = initialPos[1];
  const initZ = initialPos[2];
  const initX = initialPos[0];

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * floatSpeed;

    // Rotation
    meshRef.current.rotation.x += delta * rotationSpeed[0];
    meshRef.current.rotation.y += delta * rotationSpeed[1];
    meshRef.current.rotation.z += delta * rotationSpeed[2];

    // Subtle floating bob
    const bob = Math.sin(t) * floatAmplitude;
    const mouseShiftX = pointer.x * 0.45 * depthParallax;
    const mouseShiftY = pointer.y * 0.35 * depthParallax;

    // Scroll dispersion effect
    let scrollDisplacementZ = 0;
    let scrollDisplacementX = 0;
    let scrollDisplacementY = 0;
    let scrollAlpha = 1.0;

    if (scrollProgress > 0) {
      if (isForeground) {
        // Foreground objects rush past the camera very quickly
        scrollDisplacementZ = scrollProgress * 18.0;
        scrollDisplacementX = Math.sign(initX) * scrollProgress * 6.0;
        scrollAlpha = Math.max(0, 1 - scrollProgress * 4.5);
      } else {
        // Background sculptures disperse outward
        scrollDisplacementZ = -scrollProgress * 8.0;
        scrollDisplacementX = Math.sign(initX) * scrollProgress * 5.0;
        scrollDisplacementY = scrollProgress * 3.0;
        scrollAlpha = Math.max(0, 1 - scrollProgress * 3.5);
      }
    }

    meshRef.current.position.x = initX + mouseShiftX + scrollDisplacementX;
    meshRef.current.position.y = initY + bob + mouseShiftY + scrollDisplacementY;
    meshRef.current.position.z = initZ + scrollDisplacementZ;

    if (meshRef.current.material) {
      meshRef.current.material.opacity = scrollAlpha;
      meshRef.current.material.transparent = scrollAlpha < 0.99;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={initialPos}
      scale={scale}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial {...materialProps} />
    </mesh>
  );
}

// 3. Typography Particle Dispersion System
function TypographyParticles({ scrollProgress = 0, pointer }) {
  const pointsRef = useRef();

  const { positions, velocities, originalPositions, count } = useMemo(() => {
    const particleCount = 1400;
    const pos = new Float32Array(particleCount * 3);
    const orig = new Float32Array(particleCount * 3);
    const vel = new Float32Array(particleCount * 3);

    // Letter bounding zones representing "VISMAYA" spread out horizontally
    const letterZones = [
      { x: -4.4, w: 1.1 }, // V
      { x: -3.0, w: 0.4 }, // I
      { x: -2.0, w: 1.0 }, // S
      { x: -0.2, w: 1.6 }, // M (behind portrait)
      { x:  1.8, w: 1.1 }, // A
      { x:  3.2, w: 1.0 }, // Y
      { x:  4.5, w: 1.1 }, // A
    ];

    for (let i = 0; i < particleCount; i++) {
      const zone = letterZones[Math.floor(Math.random() * letterZones.length)];
      const px = zone.x + (Math.random() - 0.5) * zone.w;
      const py = (Math.random() - 0.5) * 1.8;
      const pz = -0.6 + (Math.random() - 0.5) * 0.3;

      pos[i * 3]     = px;
      pos[i * 3 + 1] = py;
      pos[i * 3 + 2] = pz;

      orig[i * 3]     = px;
      orig[i * 3 + 1] = py;
      orig[i * 3 + 2] = pz;

      // Velocities: outward explosive dispersion forward toward camera
      vel[i * 3]     = (px / 4.0) * (1.2 + Math.random() * 2.0);
      vel[i * 3 + 1] = (py / 1.5) * (1.2 + Math.random() * 2.0);
      vel[i * 3 + 2] = 4.0 + Math.random() * 8.0; // Rush forward!
    }

    return { positions: pos, velocities: vel, originalPositions: orig, count: particleCount };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const t = state.clock.getElapsedTime();
    const prog = Math.min(1, Math.max(0, scrollProgress));

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const ox = originalPositions[idx];
      const oy = originalPositions[idx + 1];
      const oz = originalPositions[idx + 2];

      const vx = velocities[idx];
      const vy = velocities[idx + 1];
      const vz = velocities[idx + 2];

      // Idle breathing shimmer
      const shimmer = Math.sin(t * 2.0 + i) * 0.04;

      // When scrollProgress > 0: explode forward and outward
      const dispFactor = Math.pow(prog * 5.0, 1.4); // Accelerate smoothly
      posAttr.array[idx]     = ox + pointer.x * 0.15 + vx * dispFactor;
      posAttr.array[idx + 1] = oy + shimmer + pointer.y * 0.12 + vy * dispFactor;
      posAttr.array[idx + 2] = oz + vz * dispFactor;
    }
    posAttr.needsUpdate = true;

    // Fade particles as they rush past
    if (pointsRef.current.material) {
      pointsRef.current.material.opacity = Math.max(0, 1 - prog * 3.0);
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
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        color="#DEC097"
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 4. Studio Environment & Lighting
function StudioEnvironment() {
  return (
    <>
      {/* Warm champagne key light from high right */}
      <directionalLight
        position={[6, 8, 5]}
        intensity={2.8}
        color="#FFF4E0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Cool metallic rim light from low left */}
      <directionalLight
        position={[-7, 3, -3]}
        intensity={2.0}
        color="#C8D4E5"
      />

      {/* Warm golden accent rim light from behind */}
      <directionalLight
        position={[0, -4, -5]}
        intensity={1.2}
        color="#DEC097"
      />

      {/* Soft studio ambient fill */}
      <ambientLight intensity={0.9} color="#EDEFEF" />

      {/* Soft ground plane to receive realistic contact shadows */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.6, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.25} />
      </mesh>
    </>
  );
}

// 5. Main Hero3DExperience Scene
export default function Hero3DExperience({ scrollProgress = 0, pointer = { x: 0, y: 0 } }) {
  // Geometries memoized
  const geometries = useMemo(() => ({
    pawn: createPawnGeometry(),
    queen: createQueenGeometry(),
    rook: createRookGeometry(),
    prism: new THREE.IcosahedronGeometry(0.55, 0),
    torus: new THREE.TorusGeometry(0.65, 0.12, 16, 48),
  }), []);

  // Materials: Glossy Obsidian, Platinum Chrome, Champagne Gold
  const materials = useMemo(() => ({
    obsidian: {
      color: '#0A0A0D',
      roughness: 0.12,
      metalness: 0.94,
    },
    chrome: {
      color: '#E2E6EE',
      roughness: 0.08,
      metalness: 0.98,
    },
    champagneGold: {
      color: '#C4A477',
      roughness: 0.18,
      metalness: 0.88,
    },
    graphiteMatte: {
      color: '#1A1A20',
      roughness: 0.35,
      metalness: 0.70,
    },
  }), []);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      <Canvas
        shadows
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <StudioEnvironment />

        {/* 0. Central 3D Orbital Portrait Sculpture Installation */}
        <OrbitalPortraitSculpture
          scrollProgress={scrollProgress}
          pointer={pointer}
        />

        {/* 1. Background Queen/King Sculpture — Mid Right */}
        <FloatingSculpture
          geometry={geometries.queen}
          materialProps={materials.obsidian}
          initialPos={[3.4, 0.3, -2.2]}
          rotationSpeed={[0.15, 0.28, 0.08]}
          floatSpeed={0.8}
          floatAmplitude={0.18}
          scale={1.25}
          pointer={pointer}
          scrollProgress={scrollProgress}
          depthParallax={0.65}
        />

        {/* 2. Chrome Rook/Knight Sculpture — Mid Left */}
        <FloatingSculpture
          geometry={geometries.rook}
          materialProps={materials.chrome}
          initialPos={[-3.3, -0.2, -1.8]}
          rotationSpeed={[-0.12, 0.22, 0.14]}
          floatSpeed={0.9}
          floatAmplitude={0.15}
          scale={1.15}
          pointer={pointer}
          scrollProgress={scrollProgress}
          depthParallax={0.75}
        />

        {/* 3. Champagne Gold Prism / Geometric Polyhedron — High Left */}
        <FloatingSculpture
          geometry={geometries.prism}
          materialProps={materials.champagneGold}
          initialPos={[-2.4, 2.0, -1.4]}
          rotationSpeed={[0.25, 0.35, -0.15]}
          floatSpeed={1.1}
          floatAmplitude={0.14}
          scale={0.9}
          pointer={pointer}
          scrollProgress={scrollProgress}
          depthParallax={0.85}
        />

        {/* 4. Obsidian Pawn — Near Plinth / Lower Right */}
        <FloatingSculpture
          geometry={geometries.pawn}
          materialProps={materials.obsidian}
          initialPos={[2.1, -1.2, 0.2]}
          rotationSpeed={[0.18, -0.22, 0.1]}
          floatSpeed={1.0}
          floatAmplitude={0.12}
          scale={1.0}
          pointer={pointer}
          scrollProgress={scrollProgress}
          depthParallax={1.1}
        />

        {/* 5. Chrome Torus / Architectural Ring — Floating High Right */}
        <FloatingSculpture
          geometry={geometries.torus}
          materialProps={materials.chrome}
          initialPos={[2.8, 2.2, -1.6]}
          rotationSpeed={[0.12, 0.18, 0.25]}
          floatSpeed={0.85}
          floatAmplitude={0.16}
          scale={0.85}
          pointer={pointer}
          scrollProgress={scrollProgress}
          depthParallax={0.8}
        />

        {/* 6. DRAMATIC FOREGROUND PIECE 1: Large Obsidian Pawn Tumbling Bottom Left (Extreme Depth of Field) */}
        <FloatingSculpture
          geometry={geometries.pawn}
          materialProps={materials.obsidian}
          initialPos={[-2.7, -2.1, 3.8]}
          rotationSpeed={[0.3, 0.45, 0.2]}
          floatSpeed={1.2}
          floatAmplitude={0.22}
          scale={1.65}
          pointer={pointer}
          scrollProgress={scrollProgress}
          depthParallax={1.8}
          isForeground={true}
        />

        {/* 7. DRAMATIC FOREGROUND PIECE 2: Tumbling Chrome Prism Bottom Right */}
        <FloatingSculpture
          geometry={geometries.prism}
          materialProps={materials.chrome}
          initialPos={[2.9, -2.2, 3.4]}
          rotationSpeed={[-0.35, 0.4, 0.25]}
          floatSpeed={1.3}
          floatAmplitude={0.2}
          scale={1.4}
          pointer={pointer}
          scrollProgress={scrollProgress}
          depthParallax={1.7}
          isForeground={true}
        />

        {/* 8. The Explosive Typography Particle Dispersion Cloud */}
        <TypographyParticles
          scrollProgress={scrollProgress}
          pointer={pointer}
        />
      </Canvas>
    </div>
  );
}