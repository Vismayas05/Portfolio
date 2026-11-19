import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import ArchitecturalTunnel from './ArchitecturalTunnel';

// 6 Discrete Destinations along the Continuous Infinite Tunnel
const TUNNEL_WAYPOINTS = [
  // 0. Hero: Entrance looking into the depth of the tunnel
  {
    pos: new THREE.Vector3(0, 0, 6.0),
    lookAt: new THREE.Vector3(0, 0, -25),
  },
  // 1. About: Deepening into the architectural corridor
  {
    pos: new THREE.Vector3(0.15, 0.05, -12.0),
    lookAt: new THREE.Vector3(0, 0, -35),
  },
  // 2. Skills: Approaching structural framework panels
  {
    pos: new THREE.Vector3(-0.15, 0.1, -30.0),
    lookAt: new THREE.Vector3(0, 0, -52),
  },
  // 3. Projects: Centered along the project showcase bays
  {
    pos: new THREE.Vector3(0.1, -0.05, -48.0),
    lookAt: new THREE.Vector3(0, 0, -70),
  },
  // 4. Experience: Gliding past chronological milestone pylons
  {
    pos: new THREE.Vector3(-0.1, 0.05, -66.0),
    lookAt: new THREE.Vector3(0, 0, -84),
  },
  // 5. Contact: Arriving at the illuminated gateway endpoint
  {
    pos: new THREE.Vector3(0, 0, -84.0),
    lookAt: new THREE.Vector3(0, 0, -96),
  },
];

function TunnelCameraController({ scrollProgress, pointer }) {
  const { camera, size } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 6.0));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, -25));
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  const isMobile = size.width < 768;

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // 1. Map normalized scroll progress (0.0 to 1.0) into the 5 segments across 6 waypoints
    const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
    const totalSegments = TUNNEL_WAYPOINTS.length - 1;
    const scaled = clampedProgress * totalSegments;
    const index = Math.min(Math.floor(scaled), totalSegments - 1);
    const localT = scaled - index;

    // Smooth cubic easing for cinematic deceleration at each destination
    const smoothT = localT * localT * (3 - 2 * localT);

    const wpA = TUNNEL_WAYPOINTS[index];
    const wpB = TUNNEL_WAYPOINTS[index + 1];

    // Interpolate base camera position and target
    targetPos.current.lerpVectors(wpA.pos, wpB.pos, smoothT);
    targetLookAt.current.lerpVectors(wpA.lookAt, wpB.lookAt, smoothT);

    // Subtle forward camera drift when resting at Hero
    if (clampedProgress < 0.05) {
      const idleDrift = Math.sin(time * 0.6) * 0.12;
      targetPos.current.z += idleDrift;
    }

    // Responsive framing for mobile viewports
    if (isMobile) {
      targetPos.current.z += 1.5;
      targetPos.current.y += 0.15;
    }

    // Soft cursor parallax (gentle and natural)
    const parallaxX = pointer.x * (isMobile ? 0.12 : 0.22);
    const parallaxY = pointer.y * (isMobile ? 0.08 : 0.16);

    targetPos.current.x += parallaxX;
    targetPos.current.y += parallaxY;

    // Cinematic lerp damping (delta * 3.4)
    currentPos.current.lerp(targetPos.current, Math.min(delta * 3.4, 0.25));
    currentLookAt.current.lerp(targetLookAt.current, Math.min(delta * 3.4, 0.25));

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

export default function TunnelCanvas({ scrollProgress = 0 }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPointer({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
      style={{ willChange: 'transform' }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 54, near: 0.1, far: 110 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        {/* Deep black/graphite background with realistic architectural depth fog */}
        <color attach="background" args={['#060607']} />
        <fog attach="fog" args={['#060607', 9, 52]} />

        {/* Ambient & Directional Key Lighting */}
        <ambientLight color="#181820" intensity={0.7} />
        <directionalLight position={[0, 4, 12]} intensity={1.1} color="#F5F5F7" />
        <directionalLight position={[0, -2, -10]} intensity={0.4} color="#C4A477" />

        <Suspense fallback={null}>
          <TunnelCameraController scrollProgress={scrollProgress} pointer={pointer} />
          <ArchitecturalTunnel scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
