import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { GUPPY_CURVE } from './pondSpline';

const MODEL_URL = '/models/orange-guppy.glb';

/**
 * Generates a subtle procedural diamond fish-scale bump texture for realistic wet glints.
 */
function createScaleBumpTexture() {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 6;
      const v = (y / size) * Math.PI * 6;
      const scalePattern = Math.sin(u + Math.sin(v) * 0.6) * Math.cos(v);
      const val = Math.floor(128 + scalePattern * 58);
      const idx = (y * size + x) * 4;
      data[idx] = val;
      data[idx + 1] = val;
      data[idx + 2] = val;
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Injects organic spine & flowing-fin S-wave undulation into MeshPhysicalMaterial
 * while preserving PBR specular, clearcoat, iridescence, and shadows.
 */
function attachSwimShader(material, sharedUniforms, options = { isFin: false }) {
  material.customProgramCacheKey = () =>
    options.isFin ? 'guppy-swim-fin-v2' : 'guppy-swim-body-v2';

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uSwimPhase = sharedUniforms.uSwimPhase;
    shader.uniforms.uSwimAmp = sharedUniforms.uSwimAmp;
    shader.uniforms.uTurnBend = sharedUniforms.uTurnBend;
    shader.uniforms.uIsFin = { value: options.isFin ? 1.0 : 0.0 };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uSwimPhase;
        uniform float uSwimAmp;
        uniform float uTurnBend;
        uniform float uIsFin;

        float guppyWaveOffset(vec3 p) {
          float along = clamp((0.85 - p.z) / 2.90, 0.0, 1.0);
          float env = pow(along, 1.48) * 0.34 * uSwimAmp;
          float headBalance = (1.0 - along) * 0.022 * sin(uSwimPhase);
          float sWave = sin(uSwimPhase - along * 5.4) * env;
          float turnCurve = uTurnBend * pow(along, 1.45) * 0.48;
          return sWave + headBalance + turnCurve;
        }
        `
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        float alongN = clamp((0.85 - position.z) / 2.90, 0.0, 1.0);
        float dWaveDz = cos(uSwimPhase - alongN * 5.4) * (5.4 / 2.90) * pow(alongN, 1.48) * 0.34 * uSwimAmp;
        objectNormal.x -= dWaveDz * 0.65;
        objectNormal = normalize(objectNormal);
        `
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        transformed.x += guppyWaveOffset(position);
        if (uIsFin > 0.5) {
          float radial = length(vec2(position.y, min(0.0, position.z + 0.35)));
          float finDist = clamp((radial - 0.15) / 1.45, 0.0, 1.0);
          // Multi-layered flowing silk wave across tall dorsal, anal, ventral & halfmoon tail veils
          float silkWave = sin(uSwimPhase * 1.25 - radial * 3.6 - position.y * 2.2) * 0.12 * finDist;
          float tipFlutter = cos(uSwimPhase * 1.9 + position.y * 5.2 + radial * 4.4) * 0.045 * pow(finDist, 1.4);
          transformed.x += silkWave + tipFlutter;
          transformed.y += sin(uSwimPhase * 0.9 + radial * 2.5) * 0.032 * finDist;
        }
        `
      );
  };
}

/**
 * Tiny shimmering micro-bubbles released gently behind the guppy as it swims
 */
function WakeBubbles({ fishPosRef, scrollRef, prefersReducedMotion }) {
  const count = 24;
  const pointsRef = useRef();

  const { positions, ages, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ag = new Float32Array(count);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      ag[i] = Math.random() * 2.5;
      pos[i * 3] = 0;
      pos[i * 3 + 1] = -99; // hidden until spawned
      pos[i * 3 + 2] = 0;
      vel[i * 3] = (Math.random() - 0.5) * 0.25;
      vel[i * 3 + 1] = 0.25 + Math.random() * 0.35;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.25;
    }
    return { positions: pos, ages: ag, velocities: vel };
  }, []);

  useFrame((state, delta) => {
    if (prefersReducedMotion || !pointsRef.current || !fishPosRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const scrollVel = scrollRef.current ? Math.abs(scrollRef.current.velocity) : 0;
    const arr = pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      ages[i] += clampedDelta * (0.7 + scrollVel * 1.4);
      if (ages[i] > 2.2) {
        ages[i] = 0;
        // Spawn behind the guppy
        arr[i * 3] = fishPosRef.current.x + (Math.random() - 0.5) * 0.35;
        arr[i * 3 + 1] = fishPosRef.current.y + (Math.random() - 0.5) * 0.2;
        arr[i * 3 + 2] = fishPosRef.current.z + (Math.random() - 0.5) * 0.35;
      } else {
        arr[i * 3] += velocities[i * 3] * clampedDelta;
        arr[i * 3 + 1] += velocities[i * 3 + 1] * clampedDelta;
        arr[i * 3 + 2] += velocities[i * 3 + 2] * clampedDelta;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  useEffect(() => {
    return () => {
      if (pointsRef.current?.geometry) pointsRef.current.geometry.dispose();
    };
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#C2F5FF"
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function OrangeGuppy({ scrollRef, pointerRef, prefersReducedMotion }) {
  const { scene } = useGLTF(MODEL_URL);
  const { size } = useThree();
  const rootRef = useRef();
  const pecLRef = useRef();
  const pecRRef = useRef();
  const fishWorldPosRef = useRef(new THREE.Vector3(1.5, 0.35, 2.2));

  const isMobile = size.width < 768;

  const swimUniforms = useMemo(
    () => ({
      uSwimPhase: { value: 0 },
      uSwimAmp: { value: 1.0 },
      uTurnBend: { value: 0.0 },
    }),
    []
  );

  const scaleBumpTex = useMemo(() => createScaleBumpTexture(), []);

  const { guppyGroup, clonedMaterials } = useMemo(() => {
    const clone = scene.clone(true);
    const mats = [];

    const bodyMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.22,
      metalness: 0.15,
      bumpMap: scaleBumpTex,
      bumpScale: 0.014,
      clearcoat: 0.95,
      clearcoatRoughness: 0.07,
      emissive: new THREE.Color('#D94B06'),
      emissiveIntensity: 0.24,
      sheen: 0.5,
      sheenColor: new THREE.Color('#FFB25C'),
    });
    attachSwimShader(bodyMat, swimUniforms, { isFin: false });
    mats.push(bodyMat);

    const finMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.30,
      metalness: 0.05,
      clearcoat: 0.35,
      emissive: new THREE.Color('#E85B0A'),
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 0.90,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    attachSwimShader(finMat, swimUniforms, { isFin: true });
    mats.push(finMat);

    const pecMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.3,
      metalness: 0.04,
      emissive: new THREE.Color('#FF6D24'),
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    mats.push(pecMat);

    const irisMat = new THREE.MeshPhysicalMaterial({
      color: '#E09A48',
      roughness: 0.2,
      metalness: 0.82,
      clearcoat: 1.0,
    });
    const pupilMat = new THREE.MeshPhysicalMaterial({
      color: '#040508',
      roughness: 0.03,
      metalness: 0.3,
      clearcoat: 1.0,
    });
    attachSwimShader(irisMat, swimUniforms, { isFin: false });
    attachSwimShader(pupilMat, swimUniforms, { isFin: false });
    mats.push(irisMat, pupilMat);

    clone.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = !isMobile;
      obj.receiveShadow = true;

      if (obj.name === 'GuppyBody') {
        obj.material = bodyMat;
      } else if (
        obj.name === 'GuppyTailFin' ||
        obj.name === 'GuppyDorsalFin' ||
        obj.name === 'GuppyAnalFin' ||
        obj.name === 'GuppyVentralL' ||
        obj.name === 'GuppyVentralR'
      ) {
        obj.material = finMat;
        obj.renderOrder = 2;
      } else if (obj.name === 'GuppyPectoralL' || obj.name === 'GuppyPectoralR') {
        obj.material = pecMat;
        obj.renderOrder = 3;
      } else if (obj.name.startsWith('GuppyIris')) {
        obj.material = irisMat;
      } else if (obj.name.startsWith('GuppyPupil')) {
        obj.material = pupilMat;
      }
    });

    return { guppyGroup: clone, clonedMaterials: mats };
  }, [scene, swimUniforms, scaleBumpTex, isMobile]);

  useEffect(() => {
    pecLRef.current = guppyGroup.getObjectByName('GuppyPectoralL');
    pecRRef.current = guppyGroup.getObjectByName('GuppyPectoralR');

    return () => {
      clonedMaterials.forEach((m) => m.dispose());
      scaleBumpTex.dispose();
    };
  }, [guppyGroup, clonedMaterials, scaleBumpTex]);

  const curPos = useRef(new THREE.Vector3(4.2, 0.4, 2.6));
  const curQuat = useRef(new THREE.Quaternion());
  const prevForward = useRef(new THREE.Vector3(-0.78, 0.05, -0.62).normalize());
  const tgtPos = useRef(new THREE.Vector3());
  const tangent = useRef(new THREE.Vector3());
  const lookMat = useRef(new THREE.Matrix4());
  const tgtQuat = useRef(new THREE.Quaternion());
  const heroQuat = useRef(new THREE.Quaternion());
  const bankEuler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const upVec = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const originVec = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const swimDirVec = useRef(new THREE.Vector3());
  const blendedDirVec = useRef(new THREE.Vector3());
  const swimSpeedSmooth = useRef(1.0);
  const flipAngleRef = useRef(0);
  const nextFlipTimeRef = useRef(5.2);
  const activeFlipProgressRef = useRef(-1);
  const prevScrollProgRef = useRef(0);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const scrollProg = scrollRef.current ? scrollRef.current.progress : 0;
    const scrollVel = scrollRef.current ? Math.abs(scrollRef.current.velocity) : 0;
    const pointer = pointerRef.current || { x: 0, y: 0 };

    // 1. Sample pond path at scroll progress
    const p = Math.max(0, Math.min(1, scrollProg));
    GUPPY_CURVE.getPointAt(p, tgtPos.current);
    GUPPY_CURVE.getTangentAt(p, tangent.current).normalize();

    // Clean framing: full fish + billowing halfmoon veil visible inside viewport
    const heroZoneFade = Math.max(0, 1 - p / 0.14);
    if (isMobile) {
      tgtPos.current.x = tgtPos.current.x * 0.18 + heroZoneFade * 0.05;
      tgtPos.current.y += heroZoneFade * 1.48;
      tgtPos.current.z -= 0.75;
    } else {
      tgtPos.current.x -= heroZoneFade * 0.25;
      tgtPos.current.y += heroZoneFade * 0.05;
    }

    // 2. Smooth entrance glide + wide, engaging figure-8 swim + periodic graceful underwater flips
    const entryMix = prefersReducedMotion ? 1.0 : Math.min(1.0, t / 2.2);
    const entryEase = 1 - Math.pow(1 - entryMix, 3);
    const startOffsetX = (1 - entryEase) * 3.4;
    const startOffsetY = (1 - entryEase) * -0.25;

    // Trigger graceful 360-degree silk barrel flip periodically OR on active section scroll transitions
    const scrollDelta = Math.abs(p - prevScrollProgRef.current);
    prevScrollProgRef.current = p;

    if (!prefersReducedMotion && activeFlipProgressRef.current < 0) {
      if (t > nextFlipTimeRef.current || (scrollVel > 0.45 && scrollDelta > 0.008)) {
        activeFlipProgressRef.current = 0;
        nextFlipTimeRef.current = t + 7.2 + Math.random() * 2.5;
      }
    }

    if (activeFlipProgressRef.current >= 0) {
      activeFlipProgressRef.current += clampedDelta * 0.62; // ~1.6s smooth silk flip
      if (activeFlipProgressRef.current >= 1) {
        activeFlipProgressRef.current = -1;
        flipAngleRef.current = 0;
      } else {
        const ft = activeFlipProgressRef.current;
        const smoothFt = ft * ft * (3 - 2 * ft);
        flipAngleRef.current = smoothFt * Math.PI * 2.0;
      }
    } else {
      flipAngleRef.current = 0;
    }

    let loopDx = 0;
    let loopDy = 0;
    let loopDz = 0;

    if (!prefersReducedMotion) {
      const patrolFreq = 0.62;
      const radiusX = isMobile ? 0.55 : 0.85;
      const radiusY = isMobile ? 0.22 : 0.34;
      const radiusZ = 0.62;

      // Extra corkscrew arc lift during flips
      const flipArcLift =
        activeFlipProgressRef.current >= 0
          ? Math.sin(activeFlipProgressRef.current * Math.PI) * 0.38
          : 0;

      loopDx = Math.sin(t * patrolFreq) * radiusX + pointer.x * (isMobile ? 0.14 : 0.30);
      loopDy = Math.sin(t * patrolFreq * 2.0) * radiusY + flipArcLift + pointer.y * (isMobile ? 0.10 : 0.22);
      loopDz = Math.cos(t * patrolFreq) * radiusZ;

      tgtPos.current.x += startOffsetX + loopDx;
      tgtPos.current.y += startOffsetY + loopDy;
      tgtPos.current.z += loopDz;
    }

    // Smooth positional glide
    const posLerp = prefersReducedMotion ? 0.18 : Math.min(clampedDelta * 3.0, 0.16);
    curPos.current.lerp(tgtPos.current, posLerp);
    rootRef.current.position.copy(curPos.current);
    fishWorldPosRef.current.copy(curPos.current);

    // 3. Natural swimming heading: blends active figure-8 velocity with spline tangent on scroll
    const velX = Math.cos(t * 0.62) * 0.85 * 0.62;
    const velY = Math.cos(t * 1.24) * 0.34 * 1.24;
    const velZ = -Math.sin(t * 0.62) * 0.62 * 0.62;

    swimDirVec.current
      .set(-0.62 + velX * 1.45, velY * 0.9, -0.38 + velZ * 1.45)
      .normalize();

    const scrollBias = Math.min(1, p / 0.10 + scrollVel * 0.72);
    const blendedDir = blendedDirVec.current
      .copy(swimDirVec.current)
      .lerp(tangent.current, scrollBias)
      .normalize();

    if (!prefersReducedMotion) {
      blendedDir.x += pointer.x * 0.09;
      blendedDir.y += pointer.y * 0.07;
      blendedDir.normalize();
    }

    lookMat.current.lookAt(blendedDir, originVec, upVec);
    tgtQuat.current.setFromRotationMatrix(lookMat.current);

    const crossY = prevForward.current.x * blendedDir.z - prevForward.current.z * blendedDir.x;
    prevForward.current.lerp(blendedDir, 0.15).normalize();

    const targetTurnBend = THREE.MathUtils.clamp(crossY * 7.2, -0.85, 0.85);
    swimUniforms.uTurnBend.value = THREE.MathUtils.lerp(
      swimUniforms.uTurnBend.value,
      prefersReducedMotion ? 0 : targetTurnBend,
      0.09
    );

    bankEuler.current.setFromQuaternion(tgtQuat.current, 'YXZ');
    // Combine natural turn bank + smooth 360-degree underwater barrel flip
    bankEuler.current.z += targetTurnBend * 0.30 + flipAngleRef.current;
    // Slight graceful pitch nod during flips
    if (activeFlipProgressRef.current >= 0) {
      bankEuler.current.x += Math.sin(activeFlipProgressRef.current * Math.PI * 2.0) * 0.24;
    }
    heroQuat.current.setFromEuler(bankEuler.current);

    const rotLerp = prefersReducedMotion ? 0.15 : Math.min(clampedDelta * 3.2, 0.15);
    curQuat.current.slerp(heroQuat.current, rotLerp);
    rootRef.current.quaternion.copy(curQuat.current);

    // 4. Advance swim tail-beat phase (accelerates smoothly during page transitions)
    const desiredRate = prefersReducedMotion ? 0 : 4.8 + Math.min(scrollVel * 10.5, 7.2);
    swimSpeedSmooth.current = THREE.MathUtils.lerp(swimSpeedSmooth.current, desiredRate, 0.08);
    swimUniforms.uSwimPhase.value += clampedDelta * swimSpeedSmooth.current;
    swimUniforms.uSwimAmp.value = THREE.MathUtils.lerp(
      swimUniforms.uSwimAmp.value,
      prefersReducedMotion ? 0.15 : 0.96 + Math.min(scrollVel * 0.65, 0.5),
      0.08
    );

    // 5. Delicate pectoral fin feathering
    if (!prefersReducedMotion && pecLRef.current && pecRRef.current) {
      const pecWave = Math.sin(t * 6.2 + scrollVel * 2.5);
      pecLRef.current.rotation.y = -0.24 + pecWave * 0.36;
      pecLRef.current.rotation.z = -0.14 + Math.cos(t * 6.2) * 0.18;

      pecRRef.current.rotation.y = 0.24 - pecWave * 0.36;
      pecRRef.current.rotation.z = 0.14 - Math.cos(t * 6.2) * 0.18;
    }
  });

  const guppyScale = isMobile ? 0.56 : 0.76;

  return (
    <>
      <group ref={rootRef} scale={guppyScale}>
        <pointLight position={[0.4, 0.9, 0.8]} intensity={1.9} color="#FFE8D1" distance={5.5} />
        <primitive object={guppyGroup} />
      </group>
      <WakeBubbles
        fishPosRef={fishWorldPosRef}
        scrollRef={scrollRef}
        prefersReducedMotion={prefersReducedMotion}
      />
    </>
  );
}

useGLTF.preload(MODEL_URL);
