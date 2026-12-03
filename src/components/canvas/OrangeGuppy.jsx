import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { GUPPY_CURVE } from './pondSpline';

const MODEL_URL = '/models/orange-guppy.glb';

/**
 * Injects organic spine & flowing-fin S-wave undulation into MeshPhysicalMaterial
 * while preserving PBR specular, clearcoat, iridescence, and shadows.
 */
function attachSwimShader(material, sharedUniforms, options = { isFin: false }) {
  material.customProgramCacheKey = () =>
    options.isFin ? 'guppy-swim-fin-v1' : 'guppy-swim-body-v1';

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
          // Normalize position along fish length: nose (+0.85) -> tail tip (-2.05)
          float along = clamp((0.85 - p.z) / 2.90, 0.0, 1.0);
          // Minimal yaw at snout, graceful S-wave accelerating through caudal veil
          float env = pow(along, 1.48) * 0.34 * uSwimAmp;
          float headBalance = (1.0 - along) * 0.024 * sin(uSwimPhase);
          float sWave = sin(uSwimPhase - along * 5.2) * env;
          // Natural body curvature during turns
          float turnCurve = uTurnBend * pow(along, 1.45) * 0.45;
          return sWave + headBalance + turnCurve;
        }
        `
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        float alongN = clamp((0.85 - position.z) / 2.90, 0.0, 1.0);
        float dWaveDz = cos(uSwimPhase - alongN * 5.2) * (5.2 / 2.90) * pow(alongN, 1.48) * 0.34 * uSwimAmp;
        objectNormal.x -= dWaveDz * 0.65;
        objectNormal = normalize(objectNormal);
        `
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        transformed.x += guppyWaveOffset(position);
        if (uIsFin > 0.5) {
          float finDist = clamp((-0.45 - position.z) / 1.60, 0.0, 1.0);
          // Delicate silk flutter along fin perimeter
          float flutter = sin(uSwimPhase * 1.35 - position.y * 4.5 - finDist * 3.0) * 0.045 * finDist;
          transformed.x += flutter;
          transformed.y += cos(uSwimPhase * 0.9 + finDist * 2.5) * 0.015 * finDist;
        }
        `
      );
  };
}

export default function OrangeGuppy({ scrollRef, pointerRef, prefersReducedMotion }) {
  const { scene } = useGLTF(MODEL_URL);
  const { size } = useThree();
  const rootRef = useRef();
  const pecLRef = useRef();
  const pecRRef = useRef();

  const isMobile = size.width < 768;

  // Shared GPU uniforms updated inside useFrame without React re-renders
  const swimUniforms = useMemo(
    () => ({
      uSwimPhase: { value: 0 },
      uSwimAmp: { value: 1.0 },
      uTurnBend: { value: 0.0 },
    }),
    []
  );

  // Clone model & upgrade materials with wet iridescent clearcoat + swim shader
  const { guppyGroup, clonedMaterials } = useMemo(() => {
    const clone = scene.clone(true);
    const mats = [];

    const bodyMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.24,
      metalness: 0.10,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color('#FF4B08'),
      emissiveIntensity: 0.22,
      sheen: 0.4,
      sheenColor: new THREE.Color('#FF9F4D'),
    });
    attachSwimShader(bodyMat, swimUniforms, { isFin: false });
    mats.push(bodyMat);

    const finMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.30,
      metalness: 0.04,
      clearcoat: 0.45,
      emissive: new THREE.Color('#FF5A12'),
      emissiveIntensity: 0.26,
      transparent: true,
      opacity: 0.86,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    attachSwimShader(finMat, swimUniforms, { isFin: true });
    mats.push(finMat);

    const pecMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.32,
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
      color: '#D88C3A',
      roughness: 0.20,
      metalness: 0.82,
      clearcoat: 1.0,
    });
    const pupilMat = new THREE.MeshPhysicalMaterial({
      color: '#040508',
      roughness: 0.03,
      metalness: 0.30,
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
        obj.name === 'GuppyAnalFin'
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
  }, [scene, swimUniforms, isMobile]);

  // Grab pectoral fin references for independent fluttering
  useEffect(() => {
    pecLRef.current = guppyGroup.getObjectByName('GuppyPectoralL');
    pecRRef.current = guppyGroup.getObjectByName('GuppyPectoralR');

    return () => {
      clonedMaterials.forEach((m) => m.dispose());
    };
  }, [guppyGroup, clonedMaterials]);

  // Smooth interpolation state vectors
  const curPos = useRef(new THREE.Vector3(4.6, 0.3, 2.8)); // Starts off-right for graceful Hero entrance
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
  const heroDirVec = useRef(new THREE.Vector3());
  const blendedDirVec = useRef(new THREE.Vector3());
  const swimSpeedSmooth = useRef(1.0);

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

    // Responsive framing adjustment:
    // On desktop Hero, shift guppy gracefully right so left text is untouched;
    // On mobile Hero, position guppy in upper sunlit water above hero text.
    const heroZoneFade = Math.max(0, 1 - p / 0.14);
    if (isMobile) {
      tgtPos.current.x = tgtPos.current.x * 0.25 + heroZoneFade * 0.15;
      tgtPos.current.y += heroZoneFade * 1.45;
      tgtPos.current.z -= 0.7;
    } else {
      tgtPos.current.x += heroZoneFade * 0.65;
    }

    // 2. Graceful initial Hero entrance (first ~2.6s) + serene figure-8 idle swim
    const entryMix = prefersReducedMotion ? 1.0 : Math.min(1.0, t / 2.6);
    const entryEase = 1 - Math.pow(1 - entryMix, 3);
    const startOffsetX = (1 - entryEase) * 3.6;
    const startOffsetY = (1 - entryEase) * -0.35;

    if (!prefersReducedMotion) {
      // Gentle biological figure-8 patrol near the anchor waypoint
      const idleScale = 1.0 - Math.min(1.0, scrollVel * 1.5) * 0.45;
      const figX = Math.sin(t * 0.48) * 0.36 * idleScale;
      const figY = Math.sin(t * 0.96) * 0.14 * idleScale;
      const figZ = Math.cos(t * 0.48) * 0.28 * idleScale;

      tgtPos.current.x += startOffsetX + figX + pointer.x * (isMobile ? 0.12 : 0.28);
      tgtPos.current.y += startOffsetY + figY + pointer.y * (isMobile ? 0.08 : 0.22);
      tgtPos.current.z += figZ;
    }

    // Smooth positional glide
    const posLerp = prefersReducedMotion ? 0.18 : Math.min(clampedDelta * 2.6, 0.14);
    curPos.current.lerp(tgtPos.current, posLerp);
    rootRef.current.position.copy(curPos.current);

    // 3. Compute orientation: showcase three-quarter side profile in Hero, then follow spline tangent
    // Hero showcase tangent points left-forward (-0.82, 0.04, -0.57) so side profile + fan tail shine
    heroDirVec.current
      .set(
        -0.84 + Math.cos(t * 0.48) * 0.14,
        0.03 + Math.cos(t * 0.96) * 0.06,
        -0.52 - Math.sin(t * 0.48) * 0.18
      )
      .normalize();

    const heroBlend = Math.max(0, Math.min(1, p / 0.10));
    const blendedDir = blendedDirVec.current
      .copy(heroDirVec.current)
      .lerp(tangent.current, heroBlend)
      .normalize();

    // Pointer subtle heading curiosity
    if (!prefersReducedMotion) {
      blendedDir.x += pointer.x * 0.09;
      blendedDir.y += pointer.y * 0.07;
      blendedDir.normalize();
    }

    // Look matrix (+Z is nose forward in our GLB!)
    lookMat.current.lookAt(blendedDir, originVec, upVec);
    tgtQuat.current.setFromRotationMatrix(lookMat.current);

    // Turn banking & curvature bend
    const crossY = prevForward.current.x * blendedDir.z - prevForward.current.z * blendedDir.x;
    prevForward.current.lerp(blendedDir, 0.15).normalize();

    const targetTurnBend = THREE.MathUtils.clamp(crossY * 6.5, -0.75, 0.75);
    swimUniforms.uTurnBend.value = THREE.MathUtils.lerp(
      swimUniforms.uTurnBend.value,
      prefersReducedMotion ? 0 : targetTurnBend,
      0.08
    );

    // Bank into turn cleanly
    bankEuler.current.setFromQuaternion(tgtQuat.current, 'YXZ');
    bankEuler.current.z += targetTurnBend * 0.25;
    heroQuat.current.setFromEuler(bankEuler.current);

    const rotLerp = prefersReducedMotion ? 0.15 : Math.min(clampedDelta * 3.0, 0.14);
    curQuat.current.slerp(heroQuat.current, rotLerp);
    rootRef.current.quaternion.copy(curQuat.current);

    // 4. Advance swim tail-beat phase (faster during active scrolling, serene during reading)
    const desiredRate = prefersReducedMotion ? 0 : 4.2 + Math.min(scrollVel * 9.0, 6.5);
    swimSpeedSmooth.current = THREE.MathUtils.lerp(swimSpeedSmooth.current, desiredRate, 0.08);
    swimUniforms.uSwimPhase.value += clampedDelta * swimSpeedSmooth.current;
    swimUniforms.uSwimAmp.value = THREE.MathUtils.lerp(
      swimUniforms.uSwimAmp.value,
      prefersReducedMotion ? 0.15 : 0.92 + Math.min(scrollVel * 0.6, 0.45),
      0.08
    );

    // 5. Independent delicate pectoral fin fluttering
    if (!prefersReducedMotion && pecLRef.current && pecRRef.current) {
      const pecWave = Math.sin(t * 5.8 + scrollVel * 2.0);
      pecLRef.current.rotation.y = -0.25 + pecWave * 0.34;
      pecLRef.current.rotation.z = -0.15 + Math.cos(t * 5.8) * 0.16;

      pecRRef.current.rotation.y = 0.25 - pecWave * 0.34;
      pecRRef.current.rotation.z = 0.15 - Math.cos(t * 5.8) * 0.16;
    }
  });

  // Scale slightly smaller on mobile so it fits gracefully beside hero text
  const guppyScale = isMobile ? 0.76 : 1.08;

  return (
    <group ref={rootRef} scale={guppyScale}>
      {/* Soft warm rim light following the guppy so its tangerine scales glow cleanly */}
      <pointLight position={[0.4, 0.9, 0.8]} intensity={1.8} color="#FFE8D1" distance={5.5} />
      <primitive object={guppyGroup} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);
