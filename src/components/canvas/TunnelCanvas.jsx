import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import ArchitecturalTunnel from './ArchitecturalTunnel';

/**
 * Camera waypoints for 6 portfolio destinations.
 * Camera looks straight down the tunnel axis — Z is the depth axis.
 * Slight X/Y offsets create a subtle organic weave as the visitor scrolls.
 */
const WAYPOINTS = [
  // 0 — Hero (Entrance)
  { pos: new THREE.Vector3(0,     0,     6.0),  look: new THREE.Vector3(0, 0, -20) },
  // 1 — About
  { pos: new THREE.Vector3(0.12,  0.04, -13.0), look: new THREE.Vector3(0, 0, -33) },
  // 2 — Skills
  { pos: new THREE.Vector3(-0.10, 0.08, -31.0), look: new THREE.Vector3(0, 0, -51) },
  // 3 — Projects
  { pos: new THREE.Vector3(0.08, -0.04, -49.0), look: new THREE.Vector3(0, 0, -69) },
  // 4 — Experience
  { pos: new THREE.Vector3(-0.08, 0.04, -67.0), look: new THREE.Vector3(0, 0, -83) },
  // 5 — Contact (Terminus)
  { pos: new THREE.Vector3(0,     0,    -83.0), look: new THREE.Vector3(0, 0, -96) },
];

function CameraController({ scrollProgress, pointer, prefersReducedMotion }) {
  const { camera, size } = useThree();
  const curPos    = useRef(new THREE.Vector3(0, 0, 6.0));
  const curLook   = useRef(new THREE.Vector3(0, 0, -20));
  const tgtPos    = useRef(new THREE.Vector3());
  const tgtLook   = useRef(new THREE.Vector3());
  const isMobile  = size.width < 768;

  useFrame((state, delta) => {
    const t    = state.clock.getElapsedTime();
    const prog = Math.max(0, Math.min(1, scrollProgress));
    const segs = WAYPOINTS.length - 1;
    const sc   = prog * segs;
    const idx  = Math.min(Math.floor(sc), segs - 1);
    const lt   = sc - idx;
    // Smooth-step easing
    const st   = lt * lt * (3 - 2 * lt);

    const a = WAYPOINTS[idx];
    const b = WAYPOINTS[idx + 1];

    tgtPos.current.lerpVectors(a.pos, b.look ? a.pos : b.pos, 0); // reset
    tgtPos.current.lerpVectors(a.pos, b.pos, st);
    tgtLook.current.lerpVectors(a.look, b.look, st);

    // Idle hero drift (very subtle)
    if (prog < 0.04 && !prefersReducedMotion) {
      tgtPos.current.z += Math.sin(t * 0.55) * 0.10;
    }

    // Mobile pull-back
    if (isMobile) {
      tgtPos.current.z  += 1.5;
      tgtPos.current.y  += 0.1;
    }

    // Cursor parallax (skip on reduced motion)
    if (!prefersReducedMotion) {
      tgtPos.current.x += pointer.x * (isMobile ? 0.10 : 0.18);
      tgtPos.current.y += pointer.y * (isMobile ? 0.06 : 0.12);
    }

    // Cinematic damping — clamp delta to avoid frame-rate spikes
    const lerpF = Math.min(delta * 3.2, 0.22);
    curPos.current.lerp(tgtPos.current, lerpF);
    curLook.current.lerp(tgtLook.current, lerpF);

    camera.position.copy(curPos.current);
    camera.lookAt(curLook.current);
  });

  return null;
}

export default function TunnelCanvas({ scrollProgress = 0 }) {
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
        x: (e.clientX / window.innerWidth)  * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReducedMotion]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55, near: 0.1, far: 115 }}
        dpr={[1, Math.min(window.devicePixelRatio, 1.75)]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
        }}
      >
        <color attach="background" args={['#060607']} />
        {/* Linear fog — fades distant frames into the void elegantly */}
        <fog attach="fog" args={['#060607', 10, 54]} />

        {/* Scene lighting */}
        <ambientLight  color="#14141A" intensity={0.65} />
        <directionalLight position={[0,  5, 10]} intensity={1.0} color="#F0F0F5" />
        <directionalLight position={[0, -2, -8]} intensity={0.35} color="#C4A477" />

        <Suspense fallback={null}>
          <CameraController
            scrollProgress={scrollProgress}
            pointer={pointer}
            prefersReducedMotion={prefersReducedMotion}
          />
          <ArchitecturalTunnel scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
