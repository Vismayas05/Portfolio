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
  const { size, camera } = useThree();
  const rootRef = useRef();
  const pecLRef = useRef();
  const pecRRef = useRef();
  const ventralLRef = useRef();
  const ventralRRef = useRef();
  const dorsalRef = useRef();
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
    ventralLRef.current = guppyGroup.getObjectByName('GuppyVentralL');
    ventralRRef.current = guppyGroup.getObjectByName('GuppyVentralR');
    dorsalRef.current = guppyGroup.getObjectByName('GuppyDorsalFin');

    return () => {
      clonedMaterials.forEach((m) => m.dispose());
      scaleBumpTex.dispose();
    };
  }, [guppyGroup, clonedMaterials, scaleBumpTex]);

  const curPos = useRef(new THREE.Vector3(4.2, 0.4, 2.6));
  const curVel = useRef(new THREE.Vector3(0, 0, 0));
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
  const cursorWorldVec = useRef(new THREE.Vector3());
  const rayDirVec = useRef(new THREE.Vector3());
  const camFwdVec = useRef(new THREE.Vector3());
  const toTargetVec = useRef(new THREE.Vector3());
  const desiredVelVec = useRef(new THREE.Vector3());
  const steerAccelVec = useRef(new THREE.Vector3());
  const velDirVec = useRef(new THREE.Vector3());
  const swimSpeedSmooth = useRef(1.0);
  const cursorWeightSmooth = useRef(0.0);
  const flipAngleRef = useRef(0);
  const nextFlipTimeRef = useRef(6.0);
  const activeFlipProgressRef = useRef(-1);
  const prevScrollProgRef = useRef(0);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const scrollProg = scrollRef.current ? scrollRef.current.progress : 0;
    const scrollVel = scrollRef.current ? Math.abs(scrollRef.current.velocity) : 0;
    const pointer = pointerRef.current || { x: 0, y: 0, active: false, lastMoveMs: 0 };

    // 1. Sample pond path at scroll progress
    const p = Math.max(0, Math.min(1, scrollProg));
    GUPPY_CURVE.getPointAt(p, tgtPos.current);
    GUPPY_CURVE.getTangentAt(p, tangent.current).normalize();

    // Responsive initial Hero staging (desktop right sunlit water, mobile upper sunlit water)
    const heroZoneFade = Math.max(0, 1 - p / 0.14);
    if (isMobile) {
      tgtPos.current.x = tgtPos.current.x * 0.18 + heroZoneFade * 0.05;
      tgtPos.current.y += heroZoneFade * 1.48;
      tgtPos.current.z -= 0.75;
    } else {
      tgtPos.current.x -= heroZoneFade * 0.25;
      tgtPos.current.y += heroZoneFade * 0.05;
    }

    // 2. Graceful initial entry + autonomous multi-octave underwater exploration patrol
    const entryMix = prefersReducedMotion ? 1.0 : Math.min(1.0, t / 2.0);
    const entryEase = 1 - Math.pow(1 - entryMix, 3);
    const startOffsetX = (1 - entryEase) * 3.0;
    const startOffsetY = (1 - entryEase) * -0.25;

    // Trigger occasional graceful underwater barrel flip during calm cruising or scrolling transitions
    const scrollDelta = Math.abs(p - prevScrollProgRef.current);
    prevScrollProgRef.current = p;

    if (!prefersReducedMotion && activeFlipProgressRef.current < 0) {
      if (t > nextFlipTimeRef.current || (scrollVel > 0.55 && scrollDelta > 0.012)) {
        activeFlipProgressRef.current = 0;
        nextFlipTimeRef.current = t + 9.0 + Math.random() * 3.5;
      }
    }

    if (activeFlipProgressRef.current >= 0) {
      activeFlipProgressRef.current += clampedDelta * 0.62;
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

    if (!prefersReducedMotion) {
      // Layered organic exploration waves so the Betta naturally swims and wanders even when cursor is stationary
      const radX = isMobile ? 0.65 : 1.15;
      const radY = isMobile ? 0.30 : 0.45;
      const radZ = 0.75;

      const flipArcLift =
        activeFlipProgressRef.current >= 0
          ? Math.sin(activeFlipProgressRef.current * Math.PI) * 0.32
          : 0;

      const roamX =
        Math.sin(t * 0.38) * radX +
        Math.cos(t * 0.21 + 1.1) * (radX * 0.45);
      const roamY =
        Math.sin(t * 0.52) * radY +
        Math.cos(t * 0.23) * (radY * 0.4) +
        flipArcLift;
      const roamZ =
        Math.cos(t * 0.34) * radZ +
        Math.sin(t * 0.17) * (radZ * 0.35);

      tgtPos.current.x += startOffsetX + roamX;
      tgtPos.current.y += startOffsetY + roamY;
      tgtPos.current.z += roamZ;
    }

    // 3. Subtle curious cursor response (never locks or attaches mechanically to the cursor)
    const timeSinceMoveSec = (performance.now() - (pointer.lastMoveMs || 0)) / 1000;
    const cursorEngaged =
      !prefersReducedMotion &&
      pointer.active &&
      scrollVel < 0.25 &&
      timeSinceMoveSec < 3.6;

    // Max 42% attraction weight so the fish still retains autonomous wandering & pond character
    const targetCursorWeight = cursorEngaged ? 0.42 : 0.0;
    cursorWeightSmooth.current = THREE.MathUtils.lerp(
      cursorWeightSmooth.current,
      targetCursorWeight,
      cursorEngaged ? 0.05 : 0.025
    );

    if (cursorWeightSmooth.current > 0.01) {
      cursorWorldVec.current.set(pointer.x, pointer.y, 0.5).unproject(camera);
      rayDirVec.current.subVectors(cursorWorldVec.current, camera.position).normalize();
      camera.getWorldDirection(camFwdVec.current);

      const desiredDepth = isMobile ? 6.8 : 5.8;
      const denom = Math.max(0.25, rayDirVec.current.dot(camFwdVec.current));
      const rayDist = desiredDepth / denom;

      cursorWorldVec.current.copy(camera.position).addScaledVector(rayDirVec.current, rayDist);

      cursorWorldVec.current.y = THREE.MathUtils.clamp(
        cursorWorldVec.current.y,
        tgtPos.current.y - 2.2,
        Math.min(3.0, tgtPos.current.y + 2.2)
      );

      tgtPos.current.lerp(cursorWorldVec.current, cursorWeightSmooth.current);
    }

    // 4. 2nd-Order Biological Swimming Physics (Smooth Acceleration, Arrival Deceleration & Drag)
    if (prefersReducedMotion) {
      curPos.current.lerp(tgtPos.current, 0.16);
      curVel.current.set(0, 0, 0);
    } else {
      toTargetVec.current.subVectors(tgtPos.current, curPos.current);
      const dist = toTargetVec.current.length();
      const maxSwimSpeed = (isMobile ? 3.8 : 4.8) + scrollVel * 3.0;
      const slowRadius = 1.45; // Decelerates naturally as it reaches the cursor/target

      const desiredSpeed =
        dist > 0.04 ? maxSwimSpeed * Math.min(1.0, dist / slowRadius) : 0;

      if (dist > 0.0001) {
        desiredVelVec.current
          .copy(toTargetVec.current)
          .divideScalar(dist)
          .multiplyScalar(desiredSpeed);
      } else {
        desiredVelVec.current.set(0, 0, 0);
      }

      // Smooth acceleration + hydrodynamic steering drag
      steerAccelVec.current.subVectors(desiredVelVec.current, curVel.current).multiplyScalar(3.4);
      curVel.current.addScaledVector(steerAccelVec.current, clampedDelta);

      const speedNow = curVel.current.length();
      if (speedNow > maxSwimSpeed) {
        curVel.current.multiplyScalar(maxSwimSpeed / speedNow);
      }

      curPos.current.addScaledVector(curVel.current, clampedDelta);
    }

    rootRef.current.position.copy(curPos.current);
    fishWorldPosRef.current.copy(curPos.current);

    // 5. Realistic Head Orientation: Turn head smoothly toward velocity vector when swimming,
    // or rest into a graceful three-quarter pose when hovering near a stationary cursor!
    const currentSpeed = curVel.current.length();
    const velX = Math.cos(t * 0.58) * 0.32;
    const velY = Math.cos(t * 1.16) * 0.16;
    const velZ = -Math.sin(t * 0.58) * 0.24;

    swimDirVec.current
      .set(-0.68 + velX, velY * 0.8, -0.45 + velZ)
      .normalize();

    const scrollBias = Math.min(1, p / 0.10 + scrollVel * 0.65);
    blendedDirVec.current.copy(swimDirVec.current).lerp(tangent.current, scrollBias).normalize();

    if (!prefersReducedMotion && currentSpeed > 0.18) {
      velDirVec.current.copy(curVel.current).divideScalar(currentSpeed);
      const speedHeadingBlend = THREE.MathUtils.clamp((currentSpeed - 0.18) / 1.1, 0, 1);
      blendedDirVec.current.lerp(velDirVec.current, speedHeadingBlend).normalize();
    }

    lookMat.current.lookAt(blendedDirVec.current, originVec, upVec);
    tgtQuat.current.setFromRotationMatrix(lookMat.current);

    // Calculate turn rate -> drives realistic lateral body curve & turn banking
    const crossY =
      prevForward.current.x * blendedDirVec.current.z -
      prevForward.current.z * blendedDirVec.current.x;
    prevForward.current.lerp(blendedDirVec.current, 0.18).normalize();

    const targetTurnBend = THREE.MathUtils.clamp(crossY * 8.5, -0.95, 0.95);
    swimUniforms.uTurnBend.value = THREE.MathUtils.lerp(
      swimUniforms.uTurnBend.value,
      prefersReducedMotion ? 0 : targetTurnBend,
      0.10
    );

    bankEuler.current.setFromQuaternion(tgtQuat.current, 'YXZ');
    bankEuler.current.z += targetTurnBend * 0.34 + flipAngleRef.current;
    if (activeFlipProgressRef.current >= 0) {
      bankEuler.current.x += Math.sin(activeFlipProgressRef.current * Math.PI * 2.0) * 0.24;
    }
    heroQuat.current.setFromEuler(bankEuler.current);

    const rotLerp = prefersReducedMotion ? 0.16 : Math.min(clampedDelta * 4.2, 0.20);
    curQuat.current.slerp(heroQuat.current, rotLerp);
    rootRef.current.quaternion.copy(curQuat.current);

    // 6. Tail beat cadence scales dynamically with swim velocity & scroll momentum!
    const desiredRate = prefersReducedMotion
      ? 0
      : 4.4 + Math.min(currentSpeed * 2.1 + scrollVel * 6.5, 8.5);
    swimSpeedSmooth.current = THREE.MathUtils.lerp(swimSpeedSmooth.current, desiredRate, 0.10);
    swimUniforms.uSwimPhase.value += clampedDelta * swimSpeedSmooth.current;
    swimUniforms.uSwimAmp.value = THREE.MathUtils.lerp(
      swimUniforms.uSwimAmp.value,
      prefersReducedMotion ? 0.15 : 0.90 + Math.min(currentSpeed * 0.18 + scrollVel * 0.35, 0.58),
      0.09
    );

    // 7. Delicate independent pectoral, ventral ribbon & dorsal sail fluttering
    if (!prefersReducedMotion) {
      if (pecLRef.current && pecRRef.current) {
        const pecWave = Math.sin(t * (5.6 + currentSpeed * 1.4));
        pecLRef.current.rotation.y = -0.24 + pecWave * 0.36;
        pecLRef.current.rotation.z = -0.14 + Math.cos(t * 5.6) * 0.18;

        pecRRef.current.rotation.y = 0.24 - pecWave * 0.36;
        pecRRef.current.rotation.z = 0.14 - Math.cos(t * 5.6) * 0.18;
      }

      if (ventralLRef.current && ventralRRef.current) {
        const venWave = Math.sin(t * 2.8 + currentSpeed * 0.8);
        ventralLRef.current.rotation.z = 0.08 + venWave * 0.12;
        ventralLRef.current.rotation.x = Math.cos(t * 2.1) * 0.08;

        ventralRRef.current.rotation.z = -0.08 - venWave * 0.12;
        ventralRRef.current.rotation.x = -Math.cos(t * 2.1) * 0.08;
      }

      if (dorsalRef.current) {
        dorsalRef.current.rotation.z = Math.sin(t * 3.1 - 0.5) * 0.06;
      }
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
