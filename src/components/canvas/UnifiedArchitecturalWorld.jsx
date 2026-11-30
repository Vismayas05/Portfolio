import React, { useRef, useState, useEffect, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import ArchitecturalTunnel from './ArchitecturalTunnel';

/**
 * Architectural Centerpiece Sculpture
 * An imposing, museum-grade sculptural monument in the entrance hall.
 * Features:
 * - Multi-tiered stepped basalt plinth with champagne-gold trim
 * - Crystalline faceted obelisk in brushed champagne gold & titanium
 * - Flanking architectural wing pylons
 * - Embossed illuminated 'VS' emblem
 * - Slender hovering architectural halo ring
 * - Sweeping dramatic light beam
 */
function ArchitecturalCenterpiece({ scrollProgress = 0, isIntro = false, introProgress = 0 }) {
  const groupRef = useRef();
  const sweepLightRef = useRef();
  const haloRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Gentle breathing hover on the upper monument
    if (haloRef.current) {
      haloRef.current.rotation.y += delta * 0.2;
    }

    // Dynamic light sweep during Scene B (introProgress 0.25 to 0.7)
    if (sweepLightRef.current) {
      if (isIntro) {
        const sweepX = -6.0 + introProgress * 12.0;
        sweepLightRef.current.position.x = sweepX;
        sweepLightRef.current.intensity = 2.2 + Math.sin(introProgress * Math.PI) * 1.5;
      } else {
        sweepLightRef.current.position.x = Math.sin(t * 0.4) * 4.0;
        sweepLightRef.current.intensity = 2.0;
      }
    }

    // On scroll: sculpture glides down as visitor travels through the tunnel
    if (scrollProgress > 0) {
      groupRef.current.position.y = -1.2 - scrollProgress * 12.0;
      const fadeAlpha = Math.max(0, 1.0 - scrollProgress * 4.0);
      groupRef.current.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.transparent = true;
          child.material.opacity = fadeAlpha;
        }
      });
    } else {
      groupRef.current.position.y = -1.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.2, 0]}>
      {/* Dynamic Key Spotlight Sweeping Across Facets */}
      <spotLight
        ref={sweepLightRef}
        position={[-4, 6, 5]}
        target-position={[0, 1.2, 0]}
        intensity={2.8}
        color="#FFF4E0"
        angle={0.65}
        penumbra={0.8}
        distance={25}
      />

      {/* 1. Multi-Tiered Stepped Basalt Plinth */}
      {/* Tier 1 (Lower Basalt Slab) */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[4.6, 0.24, 3.2]} />
        <meshStandardMaterial color="#0E0F12" metalness={0.85} roughness={0.35} />
      </mesh>
      {/* Tier 1 Gold Rim */}
      <lineSegments position={[0, 0.12, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(4.62, 0.25, 3.22)]} />
        <lineBasicMaterial color="#C4A477" transparent opacity={0.4} />
      </lineSegments>

      {/* Tier 2 (Middle Stepped Plinth) */}
      <mesh position={[0, 0.36, 0]}>
        <boxGeometry args={[3.6, 0.24, 2.4]} />
        <meshStandardMaterial color="#14151A" metalness={0.9} roughness={0.25} />
      </mesh>
      <lineSegments position={[0, 0.36, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(3.62, 0.25, 2.42)]} />
        <lineBasicMaterial color="#DEC097" transparent opacity={0.6} />
      </lineSegments>

      {/* Tier 3 (Upper Polished Plinth) */}
      <mesh position={[0, 0.58, 0]}>
        <boxGeometry args={[2.6, 0.2, 1.8]} />
        <meshStandardMaterial color="#1C1D24" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* 2. Central Crystalline Tapered Obelisk (Brushed Champagne Gold) */}
      <mesh position={[0, 2.3, 0]}>
        <cylinderGeometry args={[0.75, 1.25, 3.2, 6]} />
        <meshStandardMaterial
          color="#C4A477"
          metalness={0.94}
          roughness={0.16}
        />
      </mesh>
      {/* Facet Edges Highlight */}
      <lineSegments position={[0, 2.3, 0]}>
        <edgesGeometry args={[new THREE.CylinderGeometry(0.75, 1.25, 3.2, 6)]} />
        <lineBasicMaterial color="#DEC097" transparent opacity={0.7} />
      </lineSegments>

      {/* 3. Flanking Chamfered Titanium Wing Pylons (Left & Right) */}
      <mesh position={[-1.75, 1.9, 0]}>
        <boxGeometry args={[0.16, 2.8, 0.65]} />
        <meshStandardMaterial color="#CCD3DE" metalness={0.96} roughness={0.12} />
      </mesh>
      <lineSegments position={[-1.75, 1.9, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(0.16, 2.8, 0.65)]} />
        <lineBasicMaterial color="#FFFFFF" transparent opacity={0.5} />
      </lineSegments>

      <mesh position={[1.75, 1.9, 0]}>
        <boxGeometry args={[0.16, 2.8, 0.65]} />
        <meshStandardMaterial color="#CCD3DE" metalness={0.96} roughness={0.12} />
      </mesh>
      <lineSegments position={[1.75, 1.9, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(0.16, 2.8, 0.65)]} />
        <lineBasicMaterial color="#FFFFFF" transparent opacity={0.5} />
      </lineSegments>

      {/* 4. Embossed Illuminated 'VS' Monogram Emblem on Obelisk Face */}
      <group position={[0, 2.2, 0.95]}>
        <mesh>
          <planeGeometry args={[0.85, 0.85]} />
          <meshStandardMaterial
            color="#08080A"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(0.85, 0.85)]} />
          <lineBasicMaterial color="#DEC097" />
        </lineSegments>
        {/* Glowing Gold Core Badge */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.7, 0.7]} />
          <meshStandardMaterial
            color="#C4A477"
            emissive="#B8935C"
            emissiveIntensity={0.65}
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* 5. Hovering Architectural Halo Ring (Rotates slowly) */}
      <group ref={haloRef} position={[0, 3.4, 0]} rotation={[Math.PI / 12, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.5, 0.018, 16, 72]} />
          <meshStandardMaterial
            color="#DEC097"
            emissive="#C4A477"
            emissiveIntensity={0.4}
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* 6. Polished Reflective Dark Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial
          color="#060608"
          roughness={0.28}
          metalness={0.88}
        />
      </mesh>
    </group>
  );
}

// Subtle Ambient Micro-Dust Particles
function AmbientDust() {
  const count = 160;
  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = Math.random() * 7 - 1;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    return [pos];
  }, [count]);

  const pointsRef = useRef();

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posArr = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 2] += delta * 0.4;
      if (posArr[i * 3 + 2] > 12) posArr[i * 3 + 2] = -12;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.032} color="#DEC097" transparent opacity={0.35} depthWrite={false} />
    </points>
  );
}

// 6 Architectural Waypoints for Continuous Scroll Journey
const SCROLL_WAYPOINTS = [
  // 0 — Hero Destination (At entrance looking past sculpture into tunnel)
  { pos: new THREE.Vector3(0, 0.1, 6.2), look: new THREE.Vector3(0, 0, -20) },
  // 1 — About Section (Down the tunnel corridor)
  { pos: new THREE.Vector3(0.12, 0.04, -13.0), look: new THREE.Vector3(0, 0, -33) },
  // 2 — Skills Section
  { pos: new THREE.Vector3(-0.10, 0.08, -31.0), look: new THREE.Vector3(0, 0, -51) },
  // 3 — Projects Section
  { pos: new THREE.Vector3(0.08, -0.04, -49.0), look: new THREE.Vector3(0, 0, -69) },
  // 4 — Experience Section
  { pos: new THREE.Vector3(-0.08, 0.04, -67.0), look: new THREE.Vector3(0, 0, -83) },
  // 5 — Contact Section (Terminus)
  { pos: new THREE.Vector3(0, 0, -83.0), look: new THREE.Vector3(0, 0, -96) },
];

// Master Cinematic Camera Controller:
// Governs both the Opening Film Sequence (Scenes A -> B -> C -> D)
// AND the Continuous Scroll Traversal
function MasterCameraController({
  isIntro,
  introProgress,
  scrollProgress,
  pointer,
  prefersReducedMotion,
}) {
  const { camera, size } = useThree();
  const curPos = useRef(new THREE.Vector3(0, 1.2, 14.0));
  const curLook = useRef(new THREE.Vector3(0, 0.4, 0));
  const isMobile = size.width < 768;

  useFrame((state, delta) => {
    const tgtPos = new THREE.Vector3();
    const tgtLook = new THREE.Vector3();

    if (isIntro && !prefersReducedMotion) {
      // 4-Scene Opening Film Sequence
      // Scene A (0.0 - 0.28): Camera starts at distance, architectural space visible immediately
      // Scene B (0.28 - 0.65): Camera approaches sculpture, reveals faceted details
      // Scene C (0.65 - 0.88): Camera glides past sculpture toward tunnel
      // Scene D (0.88 - 1.0): Camera settles into Hero vantage point
      if (introProgress < 0.35) {
        const t = introProgress / 0.35;
        tgtPos.lerpVectors(new THREE.Vector3(0, 1.2, 14.0), new THREE.Vector3(0.6, 0.7, 9.2), t);
        tgtLook.set(0, 0.6, 0);
      } else if (introProgress < 0.75) {
        const t = (introProgress - 0.35) / 0.4;
        tgtPos.lerpVectors(new THREE.Vector3(0.6, 0.7, 9.2), new THREE.Vector3(-0.4, 0.3, 6.8), t);
        tgtLook.set(0, 0.8, 0);
      } else {
        const t = (introProgress - 0.75) / 0.25;
        tgtPos.lerpVectors(new THREE.Vector3(-0.4, 0.3, 6.8), new THREE.Vector3(0, 0.1, 6.2), t);
        tgtLook.lerpVectors(new THREE.Vector3(0, 0.8, 0), new THREE.Vector3(0, 0, -20), t);
      }
    } else {
      // Continuous Scroll Controller through the 6 destinations
      const prog = Math.max(0, Math.min(1, scrollProgress));
      const segs = SCROLL_WAYPOINTS.length - 1;
      const sc = prog * segs;
      const idx = Math.min(Math.floor(sc), segs - 1);
      const lt = sc - idx;
      const st = lt * lt * (3 - 2 * lt); // smooth-step easing

      const a = SCROLL_WAYPOINTS[idx];
      const b = SCROLL_WAYPOINTS[idx + 1];

      tgtPos.lerpVectors(a.pos, b.pos, st);
      tgtLook.lerpVectors(a.look, b.look, st);

      // Mobile pull-back
      if (isMobile) {
        tgtPos.z += 1.4;
        tgtPos.y += 0.1;
      }

      // Gentle cursor parallax
      if (!prefersReducedMotion) {
        tgtPos.x += pointer.x * (isMobile ? 0.08 : 0.16);
        tgtPos.y += pointer.y * (isMobile ? 0.05 : 0.10);
      }
    }

    const lerpF = Math.min(delta * 3.5, 0.2);
    curPos.current.lerp(tgtPos, lerpF);
    curLook.current.lerp(tgtLook, lerpF);

    camera.position.copy(curPos.current);
    camera.lookAt(curLook.current);
  });

  return null;
}

// Master Canvas Component
export default function UnifiedArchitecturalWorld({
  isIntro = false,
  introProgress = 0,
  scrollProgress = 0,
}) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e) => {
      setPointer({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 1.2, 14], fov: 50, near: 0.1, far: 120 }}
        dpr={[1, Math.min(window.devicePixelRatio, 1.75)]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
        }}
      >
        <color attach="background" args={['#060608']} />
        <fog attach="fog" args={['#060608', 12, 60]} />

        {/* Global Studio & Volumetric Lighting */}
        <ambientLight intensity={0.6} color="#14141B" />
        <directionalLight position={[6, 8, 8]} intensity={1.8} color="#FFF2DC" />
        <directionalLight position={[-7, -3, -6]} intensity={0.9} color="#CCD3DE" />

        <Suspense fallback={null}>
          <MasterCameraController
            isIntro={isIntro}
            introProgress={introProgress}
            scrollProgress={scrollProgress}
            pointer={pointer}
            prefersReducedMotion={prefersReducedMotion}
          />

          {/* 1. The Majestic Architectural Centerpiece Sculpture at Z = 0 */}
          <ArchitecturalCenterpiece
            scrollProgress={scrollProgress}
            isIntro={isIntro}
            introProgress={introProgress}
          />

          {/* 2. The Infinite Architectural Tunnel (Spans Z = 10 to -96) */}
          <ArchitecturalTunnel scrollProgress={scrollProgress} />

          {/* 3. Subtle Ambient Dust Particles in the Light Cones */}
          <AmbientDust />
        </Suspense>
      </Canvas>
    </div>
  );
}