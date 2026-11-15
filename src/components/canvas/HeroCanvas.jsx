import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import CelestialCore from './CelestialCore';
import OrbitalRings from './OrbitalRings';
import StellarParticles from './StellarParticles';
import { useInView } from '../../hooks/useInView';

/**
 * CameraRig dynamically manages camera position, zoom, and mouse parallax
 * with smooth spherical interpolation.
 */
function CameraRig({ isExploring, pointer }) {
  const { camera, size } = useThree();
  const vec = useRef(new THREE.Vector3());

  // Determine responsive base camera distance
  const isMobile = size.width < 768;
  const isTablet = size.width >= 768 && size.width < 1024;
  
  const baseZ = isMobile ? 9.8 : (isTablet ? 8.6 : 7.6);
  const targetZ = isExploring ? (isMobile ? 7.2 : 5.8) : baseZ;
  
  // Slight camera X offset on desktop so 3D celestial object balances the editorial typography
  const baseXOffset = isMobile ? 0 : 0.8;
  const targetXOffset = isExploring ? 0 : baseXOffset;

  useFrame((_, delta) => {
    // Parallax factor
    const parallaxX = pointer.x * (isMobile ? 0.3 : 0.6);
    const parallaxY = pointer.y * (isMobile ? 0.3 : 0.5);

    const destX = targetXOffset + parallaxX;
    const destY = parallaxY;
    const destZ = targetZ;

    vec.current.set(destX, destY, destZ);
    camera.position.lerp(vec.current, delta * 2.5);

    // Subtle look-at lerp
    camera.lookAt(targetXOffset * 0.4, 0, 0);
  });

  return null;
}

export default function HeroCanvas({ isExploring }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [containerRef, isInView] = useInView({ threshold: 0.05, rootMargin: '150px' });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalized device coordinates (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPointer({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-auto">
      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0.8, 0, 7.6], fov: 45 }}
        dpr={[1, Math.min(window.devicePixelRatio || 1, 2)]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          {/* Ambient space illumination in warm espresso */}
          <ambientLight color="#34251F" intensity={0.9} />

          {/* Key light: warm ivory / sunlight */}
          <directionalLight
            position={[5, 6, 6]}
            color="#F4EBDD"
            intensity={2.4}
            castShadow
          />

          {/* Fill light: champagne gold reflection */}
          <directionalLight
            position={[-6, -3, -3]}
            color="#C4A477"
            intensity={1.2}
          />

          {/* Rim light: muted bronze edge luminescence */}
          <pointLight
            position={[0, -5, -6]}
            color="#DEC097"
            intensity={2.8}
            distance={20}
          />

          {/* Gentle float wrapper for organic zero-gravity movement */}
          <Float
            speed={1.6}
            rotationIntensity={0.25}
            floatIntensity={0.35}
            floatingRange={[-0.1, 0.1]}
          >
            <CelestialCore isExploring={isExploring} pointer={pointer} />
            <OrbitalRings isExploring={isExploring} />
          </Float>

          {/* Depth stellar dust particles */}
          <StellarParticles pointer={pointer} count={350} />

          {/* Responsive Camera Rig */}
          <CameraRig isExploring={isExploring} pointer={pointer} />
        </Suspense>
      </Canvas>
    </div>
  );
}
