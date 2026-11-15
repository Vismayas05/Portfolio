import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import UnifiedWorld from './UnifiedWorld';

// Camera Waypoints along the continuous cosmic scroll
const WAYPOINTS = [
  // 0. HOME
  {
    pos: new THREE.Vector3(0, 0, 7.5),
    lookAt: new THREE.Vector3(0, 0, 0),
  },
  // 1. ABOUT
  {
    pos: new THREE.Vector3(2.8, 0.4, 1.8),
    lookAt: new THREE.Vector3(3.8, -0.6, -3.5),
  },
  // 2. PROJECTS
  {
    pos: new THREE.Vector3(-2.2, -0.2, -6.2),
    lookAt: new THREE.Vector3(-3.8, -0.6, -11),
  },
  // 3. BEYOND CODE
  {
    pos: new THREE.Vector3(1.0, 1.8, -13.2),
    lookAt: new THREE.Vector3(2.2, 2.6, -18),
  },
  // 4. CONTACT
  {
    pos: new THREE.Vector3(0, -0.8, -22.2),
    lookAt: new THREE.Vector3(0, -1.5, -27),
  },
];

function CameraController({ scrollProgress, pointer }) {
  const { camera, size } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 7.5));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  const isMobile = size.width < 768;

  useFrame((_, delta) => {
    // 1. Map progress (0 to 1) into waypoint segment
    const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
    const totalSegments = WAYPOINTS.length - 1;
    const scaled = clampedProgress * totalSegments;
    const index = Math.min(Math.floor(scaled), totalSegments - 1);
    const localT = scaled - index;

    // Smooth cubic easing for organic cinematic transition
    const smoothT = localT * localT * (3 - 2 * localT);

    const wpA = WAYPOINTS[index];
    const wpB = WAYPOINTS[index + 1];

    // Interpolate base camera trajectory
    targetPos.current.lerpVectors(wpA.pos, wpB.pos, smoothT);
    targetLookAt.current.lerpVectors(wpA.lookAt, wpB.lookAt, smoothT);

    // Responsive Z & X offset for mobile screens
    if (isMobile) {
      targetPos.current.z += 1.8;
      targetPos.current.x *= 0.6;
    }

    // Gentle mouse parallax
    const parallaxX = pointer.x * (isMobile ? 0.2 : 0.45);
    const parallaxY = pointer.y * (isMobile ? 0.2 : 0.35);

    targetPos.current.x += parallaxX;
    targetPos.current.y += parallaxY;

    // Smooth camera damping
    currentPos.current.lerp(targetPos.current, delta * 3.2);
    currentLookAt.current.lerp(targetLookAt.current, delta * 3.2);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

export default function UnifiedCanvas({ scrollProgress }) {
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
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        dpr={[1, Math.min(window.devicePixelRatio || 1, 2)]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          {/* Deep ambient cosmic glow */}
          <ambientLight color="#34251F" intensity={1.1} />

          {/* Key celestial light: warm ivory */}
          <directionalLight position={[6, 8, 6]} color="#F4EBDD" intensity={2.2} />

          {/* Fill celestial light: champagne gold */}
          <directionalLight position={[-6, -4, -4]} color="#C4A477" intensity={1.3} />

          {/* Deep rim light: bronze edge */}
          <pointLight position={[0, -5, -15]} color="#DEC097" intensity={2.5} distance={35} />

          {/* The Single Unified 3D World */}
          <UnifiedWorld pointer={pointer} />

          {/* Continuous Camera Controller along scroll path */}
          <CameraController scrollProgress={scrollProgress} pointer={pointer} />
        </Suspense>
      </Canvas>
    </div>
  );
}
