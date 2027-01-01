import React, { useRef, useState, useEffect, Suspense, Component } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import KoiFishSchool from './KoiFishSchool';
import { WaterSurface, PondFloor, PondParticles } from './PondWaterShader';
import { FloatingPondFlora, UnderwaterFlora } from './PondEnvironment';
import {
  CAMERA_CURVE,
  CAMERA_LOOK_CURVE,
  sampleDepthAtmosphere,
} from './pondSpline';

function isWebGLSupported() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function PondFallbackBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-b from-[#082419] via-[#051811] to-[#030F0A]"
      aria-hidden="true"
    >
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[820px] h-[460px] rounded-full bg-[#1C5E42]/20 blur-[140px]" />
      <div className="absolute bottom-0 right-1/4 w-[620px] h-[420px] rounded-full bg-[#D4A853]/10 blur-[150px]" />
    </div>
  );
}

function MasterPondController({
  scrollRef,
  pointerRef,
  prefersReducedMotion,
  fogColorRef,
}) {
  const { camera, scene, size } = useThree();
  const sunLightRef = useRef();

  const curPos = useRef(new THREE.Vector3(0.0, 6.7, 5.2));
  const curLook = useRef(new THREE.Vector3(0.15, -0.5, -1.6));
  const tgtPos = useRef(new THREE.Vector3());
  const tgtLook = useRef(new THREE.Vector3());
  const bgCol = useRef(new THREE.Color('#061E16'));
  const fogCol = useRef(new THREE.Color('#07231A'));
  const isMobile = size.width < 768;

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const prog = scrollRef.current ? Math.max(0, Math.min(1, scrollRef.current.progress)) : 0;
    const pointer = pointerRef.current || { x: 0, y: 0 };

    // 1. Sample smooth overhead pond camera spline
    CAMERA_CURVE.getPointAt(prog, tgtPos.current);
    CAMERA_LOOK_CURVE.getPointAt(prog, tgtLook.current);

    if (isMobile) {
      tgtPos.current.y += 1.1;
      tgtPos.current.z += 0.9;
      tgtPos.current.x *= 0.4;
      tgtLook.current.x *= 0.4;
    }

    // Subtle organic breathing & cursor parallax
    if (!prefersReducedMotion) {
      tgtPos.current.x += Math.sin(t * 0.25) * 0.09 + pointer.x * (isMobile ? 0.14 : 0.34);
      tgtPos.current.y += Math.cos(t * 0.32) * 0.05 + pointer.y * (isMobile ? 0.08 : 0.18);
    }

    const lerpF = prefersReducedMotion ? 0.14 : Math.min(clampedDelta * 3.0, 0.14);
    curPos.current.lerp(tgtPos.current, lerpF);
    curLook.current.lerp(tgtLook.current, lerpF);

    camera.position.copy(curPos.current);
    camera.lookAt(curLook.current);

    // 2. Smoothly evolve emerald-forest atmosphere & warm sun intensity
    const sunStrength = sampleDepthAtmosphere(prog, bgCol.current, fogCol.current);
    if (scene.background && scene.background.isColor) {
      scene.background.lerp(bgCol.current, 0.08);
    }
    if (scene.fog) {
      scene.fog.color.lerp(fogCol.current, 0.08);
    }
    if (fogColorRef.current) {
      fogColorRef.current.copy(fogCol.current);
    }
    if (sunLightRef.current) {
      sunLightRef.current.intensity = sunStrength * 2.1;
      sunLightRef.current.position.set(4.5, 11.5, curPos.current.z - 2.0);
      if (sunLightRef.current.target) {
        sunLightRef.current.target.position.set(0, -3.5, curPos.current.z - 6.5);
        sunLightRef.current.target.updateMatrixWorld();
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} color="#7CB395" />
      <directionalLight
        ref={sunLightRef}
        position={[4.5, 11.5, 3.0]}
        intensity={2.4}
        color="#FFF3DB"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={34}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-5, 5, 4]} intensity={0.65} color="#A6D9BC" />
      <hemisphereLight args={['#B8DFC6', '#051A12', 0.95]} />
    </>
  );
}

function PondScene({ scrollRef, pointerRef, prefersReducedMotion, onModelError }) {
  const { size } = useThree();
  const isMobile = size.width < 768;
  const fogColorRef = useRef(new THREE.Color('#07231A'));
  const floatingGroupRef = useRef();
  const rippleQueueRef = useRef([]);

  return (
    <>
      <color attach="background" args={['#061E16']} />
      <fogExp2 attach="fog" args={['#07231A', 0.022]} />

      <MasterPondController
        scrollRef={scrollRef}
        pointerRef={pointerRef}
        prefersReducedMotion={prefersReducedMotion}
        fogColorRef={fogColorRef}
      />

      <PondFloor
        scrollRef={scrollRef}
        fogColorRef={fogColorRef}
        isMobile={isMobile}
      />

      {/* Soft Shadow Catcher over Pond Bed for Lily Pad & Koi Depth Shadows */}
      {!isMobile && (
        <mesh
          position={[0, -3.52, -40]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[125, 165]} />
          <shadowMaterial transparent opacity={0.34} color="#020B07" />
        </mesh>
      )}

      <UnderwaterFlora
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
      />

      <PondParticles
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
      />

      <ModelErrorBoundary onError={onModelError}>
        <Suspense fallback={null}>
          <KoiFishSchool
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            rippleQueueRef={rippleQueueRef}
            isMobile={isMobile}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Suspense>
      </ModelErrorBoundary>

      <WaterSurface
        scrollRef={scrollRef}
        pointerRef={pointerRef}
        rippleQueueRef={rippleQueueRef}
        floatingGroupRef={floatingGroupRef}
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
      />

      <FloatingPondFlora
        floatingGroupRef={floatingGroupRef}
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
      />
    </>
  );
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    if (this.props.onError) this.props.onError(err);
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export default function PondCanvas({ scrollRef, onModelError }) {
  const [webglOk, setWebglOk] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerRef = useRef({
    x: 0,
    y: 0,
    active: false,
    justMoved: false,
    clickPending: false,
    lastMoveMs: 0,
  });

  useEffect(() => {
    setWebglOk(isWebGLSupported());

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const updatePointer = (clientX, clientY, isClick = false) => {
      pointerRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.active = true;
      pointerRef.current.justMoved = true;
      if (isClick) pointerRef.current.clickPending = true;
      pointerRef.current.lastMoveMs = performance.now();
    };

    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY, false);
    const onPointerDown = (e) => updatePointer(e.clientX, e.clientY, true);
    const onTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    };
    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, false);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [prefersReducedMotion]);

  if (!webglOk) {
    return <PondFallbackBackdrop />;
  }

  return (
    <CanvasErrorBoundary fallback={<PondFallbackBackdrop />}>
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <Canvas
          shadows="soft"
          camera={{ position: [0, 6.7, 5.2], fov: 44, near: 0.2, far: 135 }}
          dpr={[1, Math.min(window.devicePixelRatio || 1, 1.6)]}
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
          <PondScene
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            prefersReducedMotion={prefersReducedMotion}
            onModelError={onModelError}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
