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
  const bgCol = useRef(new THREE.Color('#09325A'));
  const fogCol = useRef(new THREE.Color('#0B3D6B'));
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
      sunLightRef.current.position.set(4, 14, curPos.current.z - 2.0);
      if (sunLightRef.current.target) {
        sunLightRef.current.target.position.set(0, -4.5, curPos.current.z - 5.5);
        sunLightRef.current.target.updateMatrixWorld();
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#7AC6F5" />
      <directionalLight
        ref={sunLightRef}
        position={[4, 14, 4]}
        intensity={2.6}
        color="#FFF9F0"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={38}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-6, -4, 4]} intensity={0.9} color="#9BE6FF" />
      <hemisphereLight args={['#8BE8FF', '#092B4F', 1.1]} />
    </>
  );
}

function PondScene({ scrollRef, pointerRef, prefersReducedMotion }) {
  const { size } = useThree();
  const isMobile = size.width < 768;
  const fogColorRef = useRef(new THREE.Color('#0B3D6B'));

  return (
    <>
      <color attach="background" args={['#09325A']} />
      <fogExp2 attach="fog" args={['#0B3D6B', 0.017]} />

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
        {/* Soft Shadow Catcher over Pond Floor for Realistic Depth */}
        {!isMobile && (
          <mesh
            position={[0, -4.92, -42]}
            rotation={[-Math.PI / 2, 0, 0]}
            receiveShadow
          >
            <planeGeometry args={[150, 230]} />
            <shadowMaterial transparent opacity={0.30} color="#020D1C" />
          </mesh>
        )}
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
  const pointerRef = useRef({ x: 0, y: 0, active: false, lastMoveMs: 0 });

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

    const updatePointer = (clientX, clientY) => {
      pointerRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.active = true;
      pointerRef.current.lastMoveMs = performance.now();
    };

    const onMouseMove = (e) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouch = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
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
