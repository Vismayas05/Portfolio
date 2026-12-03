import React, { useRef, useState, useEffect, Suspense, Component } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import OrangeGuppy from './OrangeGuppy';
import {
  WaterSurface,
  PondFloor,
  SunShafts,
  PondParticles,
} from './PondWaterShader';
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
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-b from-[#07294A] via-[#051B36] to-[#030F21]"
      aria-hidden="true"
    >
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[#38BDF8]/15 blur-[130px]" />
      <div className="absolute bottom-0 right-1/4 w-[650px] h-[450px] rounded-full bg-[#14B8A6]/10 blur-[140px]" />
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

  const curPos = useRef(new THREE.Vector3(0, 0.65, 8.2));
  const curLook = useRef(new THREE.Vector3(0.35, 0.35, -1.0));
  const tgtPos = useRef(new THREE.Vector3());
  const tgtLook = useRef(new THREE.Vector3());
  const bgCol = useRef(new THREE.Color('#072340'));
  const fogCol = useRef(new THREE.Color('#082B4C'));
  const isMobile = size.width < 768;

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const prog = scrollRef.current ? Math.max(0, Math.min(1, scrollRef.current.progress)) : 0;
    const pointer = pointerRef.current || { x: 0, y: 0 };

    // 1. Sample continuous spline for camera position & gaze
    CAMERA_CURVE.getPointAt(prog, tgtPos.current);
    CAMERA_LOOK_CURVE.getPointAt(prog, tgtLook.current);

    if (isMobile) {
      tgtPos.current.z += 1.8;
      tgtPos.current.x *= 0.45;
      tgtLook.current.x *= 0.45;
    }

    // Gentle buoyant water sway & cursor parallax
    if (!prefersReducedMotion) {
      tgtPos.current.x += Math.sin(t * 0.35) * 0.08 + pointer.x * (isMobile ? 0.14 : 0.28);
      tgtPos.current.y += Math.cos(t * 0.42) * 0.06 + pointer.y * (isMobile ? 0.10 : 0.20);
    }

    const lerpF = prefersReducedMotion ? 0.16 : Math.min(clampedDelta * 3.0, 0.16);
    curPos.current.lerp(tgtPos.current, lerpF);
    curLook.current.lerp(tgtLook.current, lerpF);

    camera.position.copy(curPos.current);
    camera.lookAt(curLook.current);

    // 2. Smoothly evolve underwater sapphire-aqua atmosphere & sun intensity with depth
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
      sunLightRef.current.intensity = sunStrength * 1.85;
      sunLightRef.current.position.z = curPos.current.z - 2.0;
    }
  });

  return (
    <>
      <ambientLight intensity={0.78} color="#1E6B94" />
      <directionalLight
        ref={sunLightRef}
        position={[4, 14, 4]}
        intensity={2.4}
        color="#E0F9FF"
      />
      <directionalLight position={[-6, -5, -4]} intensity={0.85} color="#2DD4BF" />
      <hemisphereLight args={['#6EE7FF', '#05172E', 0.95]} />
    </>
  );
}

function PondScene({ scrollRef, pointerRef, prefersReducedMotion }) {
  const { size } = useThree();
  const isMobile = size.width < 768;
  const fogColorRef = useRef(new THREE.Color('#082B4C'));

  return (
    <>
      <color attach="background" args={['#072340']} />
      <fogExp2 attach="fog" args={['#082B4C', 0.024]} />

      <MasterPondController
        scrollRef={scrollRef}
        pointerRef={pointerRef}
        prefersReducedMotion={prefersReducedMotion}
        fogColorRef={fogColorRef}
      />

      <Suspense fallback={null}>
        <WaterSurface
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          isMobile={isMobile}
        />
        <PondFloor
          scrollRef={scrollRef}
          fogColorRef={fogColorRef}
          isMobile={isMobile}
        />
        <SunShafts isMobile={isMobile} />
        <PondParticles
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />
        <OrangeGuppy
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          prefersReducedMotion={prefersReducedMotion}
        />
      </Suspense>
    </>
  );
}

export default function PondCanvas({ scrollRef }) {
  const [webglOk, setWebglOk] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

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
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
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
          camera={{ position: [0, 0.65, 8.2], fov: 48, near: 0.1, far: 150 }}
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
            gl.toneMappingExposure = 1.12;
          }}
        >
          <PondScene
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
