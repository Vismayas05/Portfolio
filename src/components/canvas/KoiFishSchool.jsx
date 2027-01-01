import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { KOI_PRIMARY_CURVE } from './pondSpline';

export const KOI_MODEL_URL = '/models/koi-fish.glb';

/**
 * Injects natural spine undulation, turn curvature, and gentle pectoral sculling
 * into the koi GLB's original PBR material while preserving all original textures
 * (diffuse map, normalMap, roughnessMap, metalnessMap).
 *
 * Geometry bounds verified on /models/koi-fish.glb:
 *   Z: +0.956 (snout/head) -> -0.951 (caudal tail fin tip)
 *   X: -0.586 .. +0.587 (pectoral fins)
 *   Y: -0.578 .. +0.582 (ventral -> dorsal crest)
 */
function attachKoiSwimShader(material, sharedUniforms, cacheSuffix = 'base') {
  material.customProgramCacheKey = () => `koi-swim-shader-${cacheSuffix}`;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uSwimPhase = sharedUniforms.uSwimPhase;
    shader.uniforms.uSwimAmp = sharedUniforms.uSwimAmp;
    shader.uniforms.uTurnBend = sharedUniforms.uTurnBend;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uSwimPhase;
        uniform float uSwimAmp;
        uniform float uTurnBend;

        float koiSpineOffset(vec3 p) {
          float along = clamp((0.956 - p.z) / 1.908, 0.0, 1.0);
          float env = pow(along, 1.55) * 0.24 * uSwimAmp;
          float headCounter = (1.0 - along) * 0.015 * sin(uSwimPhase);
          float sWave = sin(uSwimPhase - along * 5.0) * env;
          float turnArc = uTurnBend * pow(along, 1.50) * 0.42;
          return sWave + headCounter + turnArc;
        }
        `
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        float alongN = clamp((0.956 - position.z) / 1.908, 0.0, 1.0);
        float dWaveDz = cos(uSwimPhase - alongN * 5.0) * (5.0 / 1.908) * pow(alongN, 1.55) * 0.24 * uSwimAmp;
        objectNormal.x -= dWaveDz * 0.55;
        objectNormal = normalize(objectNormal);
        `
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        transformed.x += koiSpineOffset(position);

        // Subtle pectoral fin sculling for natural living motion
        float pecMask = smoothstep(0.18, 0.52, abs(position.x))
                      * smoothstep(-0.22, 0.08, position.z)
                      * smoothstep(0.55, 0.25, position.z);
        transformed.y += sin(uSwimPhase * 0.85 + sign(position.x) * 0.45) * 0.036 * pecMask;
        `
      );
  };
}

/**
 * Single realistic 3D Koi Fish instance with:
 * - AnimationMixer support if GLB contains clips, plus procedural spine swim shader
 * - 2nd-order biological steering physics (smooth acceleration, drag, turn banking)
 * - Natural curved patrol + optional subtle cursor curiosity
 */
function KoiFish({
  scene,
  animations,
  scrollRef,
  pointerRef,
  rippleQueueRef,
  prefersReducedMotion,
  config,
}) {
  const { camera } = useThree();
  const rootRef = useRef();
  const mixerRef = useRef(null);
  const lastWakeTime = useRef(0);

  const swimUniforms = useMemo(
    () => ({
      uSwimPhase: { value: config.phaseOffset },
      uSwimAmp: { value: 1.0 },
      uTurnBend: { value: 0.0 },
    }),
    [config.phaseOffset]
  );

  // Clone GLB scene & materials cleanly so each koi has independent swim shader uniforms
  const { koiGroup, clonedMaterials } = useMemo(() => {
    const clone = scene.clone(true);
    const mats = [];

    clone.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;

      if (obj.material) {
        const clonedMat = obj.material.clone();
        // Preserve original PBR textures (map, normalMap, roughnessMap, metalnessMap)
        if (config.tint) {
          clonedMat.color = new THREE.Color(config.tint);
        }
        // Subtle wet-scale specular polish without plastic gloss
        clonedMat.roughness = clonedMat.roughness !== undefined ? Math.min(clonedMat.roughness, 0.72) : 0.45;
        clonedMat.envMapIntensity = 0.85;
        attachKoiSwimShader(clonedMat, swimUniforms, config.id);
        clonedMat.needsUpdate = true;
        obj.material = clonedMat;
        mats.push(clonedMat);
      }
    });

    return { koiGroup: clone, clonedMaterials: mats };
  }, [scene, swimUniforms, config.id, config.tint]);

  // Inspect & bind AnimationMixer if the GLB carries embedded animation clips
  useEffect(() => {
    if (animations && animations.length > 0) {
      const mixer = new THREE.AnimationMixer(koiGroup);
      const preferredClip =
        animations.find((c) => /swim|idle|move/i.test(c.name)) || animations[0];
      if (preferredClip) {
        const action = mixer.clipAction(preferredClip);
        action.play();
      }
      mixerRef.current = mixer;
    }

    return () => {
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
        mixerRef.current = null;
      }
      clonedMaterials.forEach((m) => m.dispose());
    };
  }, [koiGroup, animations, clonedMaterials]);

  // Steering & orientation state (pre-allocated to avoid GC churn inside useFrame)
  const curPos = useRef(new THREE.Vector3(...config.initialPos));
  const curVel = useRef(new THREE.Vector3(0, 0, 0));
  const curQuat = useRef(new THREE.Quaternion());
  const prevForward = useRef(new THREE.Vector3(0, 0, -1));
  const tgtPos = useRef(new THREE.Vector3());
  const curveTangent = useRef(new THREE.Vector3());
  const toTargetVec = useRef(new THREE.Vector3());
  const desiredVelVec = useRef(new THREE.Vector3());
  const steerAccelVec = useRef(new THREE.Vector3());
  const velDirVec = useRef(new THREE.Vector3());
  const lookMat = useRef(new THREE.Matrix4());
  const tgtQuat = useRef(new THREE.Quaternion());
  const bankEuler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const finalQuat = useRef(new THREE.Quaternion());
  const upVec = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const originVec = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const ndcVec = useMemo(() => new THREE.Vector2(), []);
  const waterPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const cursorHitVec = useRef(new THREE.Vector3());
  const swimSpeedSmooth = useRef(1.0);
  const cursorWeightSmooth = useRef(0.0);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (mixerRef.current && !prefersReducedMotion) {
      mixerRef.current.update(clampedDelta);
    }

    const scrollProg = scrollRef.current ? Math.max(0, Math.min(1, scrollRef.current.progress)) : 0;
    const scrollVel = scrollRef.current ? Math.abs(scrollRef.current.velocity) : 0;
    const pointer = pointerRef.current || { x: 0, y: 0, active: false, lastMoveMs: 0 };

    // 1. Base path along the pond synchronized with camera scroll clearing
    KOI_PRIMARY_CURVE.getPointAt(scrollProg, tgtPos.current);
    KOI_PRIMARY_CURVE.getTangentAt(scrollProg, curveTangent.current).normalize();

    tgtPos.current.x += config.offset[0];
    tgtPos.current.y = config.baseDepth + Math.sin(t * config.depthFreq + config.phaseOffset) * config.depthAmp;
    tgtPos.current.z += config.offset[2];

    // 2. Natural curved exploration patrol (figure-8 / elliptical pond drift)
    if (!prefersReducedMotion) {
      const s = t * config.roamSpeed + config.phaseOffset;
      const roamX = Math.sin(s) * config.roamRadius[0] + Math.cos(s * 0.55) * (config.roamRadius[0] * 0.35);
      const roamZ = Math.cos(s * 0.85) * config.roamRadius[1] + Math.sin(s * 0.42) * (config.roamRadius[1] * 0.3);
      tgtPos.current.x += roamX;
      tgtPos.current.z += roamZ;
    }

    // 3. Gentle cursor curiosity for the primary koi (never locks mechanically)
    if (config.respondsToCursor) {
      const timeSinceMoveSec = (performance.now() - (pointer.lastMoveMs || 0)) / 1000;
      const engaged = !prefersReducedMotion && pointer.active && scrollVel < 0.2 && timeSinceMoveSec < 3.5;
      cursorWeightSmooth.current = THREE.MathUtils.lerp(
        cursorWeightSmooth.current,
        engaged ? 0.38 : 0.0,
        engaged ? 0.04 : 0.02
      );

      if (cursorWeightSmooth.current > 0.01) {
        ndcVec.set(pointer.x, pointer.y);
        raycaster.setFromCamera(ndcVec, camera);
        if (raycaster.ray.intersectPlane(waterPlane, cursorHitVec.current)) {
          cursorHitVec.current.y = config.baseDepth + 0.12;
          tgtPos.current.lerp(cursorHitVec.current, cursorWeightSmooth.current);
        }
      }
    }

    // 4. 2nd-Order Biological Swimming Physics
    if (prefersReducedMotion) {
      curPos.current.lerp(tgtPos.current, 0.12);
      curVel.current.set(0, 0, 0);
    } else {
      toTargetVec.current.subVectors(tgtPos.current, curPos.current);
      const dist = toTargetVec.current.length();
      const maxSpeed = config.maxSpeed + scrollVel * 2.4;
      const slowRadius = 1.6;
      const desiredSpeed = dist > 0.05 ? maxSpeed * Math.min(1.0, dist / slowRadius) : 0;

      if (dist > 0.0001) {
        desiredVelVec.current.copy(toTargetVec.current).divideScalar(dist).multiplyScalar(desiredSpeed);
      } else {
        desiredVelVec.current.set(0, 0, 0);
      }

      steerAccelVec.current.subVectors(desiredVelVec.current, curVel.current).multiplyScalar(2.6);
      curVel.current.addScaledVector(steerAccelVec.current, clampedDelta);

      const speedNow = curVel.current.length();
      if (speedNow > maxSpeed) {
        curVel.current.multiplyScalar(maxSpeed / speedNow);
      }
      curPos.current.addScaledVector(curVel.current, clampedDelta);
    }

    rootRef.current.position.copy(curPos.current);

    // Subtle surface wake ripple when primary koi swims close to the surface
    if (
      config.emitsWake &&
      !prefersReducedMotion &&
      rippleQueueRef?.current &&
      curPos.current.y > -0.95 &&
      t - lastWakeTime.current > 1.35 &&
      curVel.current.length() > 0.45
    ) {
      lastWakeTime.current = t;
      rippleQueueRef.current.push({
        x: curPos.current.x,
        z: curPos.current.z,
        strength: 0.24,
      });
    }

    // 5. Smooth nose-first orientation + subtle natural banking into turns
    const currentSpeed = curVel.current.length();
    if (!prefersReducedMotion && currentSpeed > 0.10) {
      velDirVec.current.copy(curVel.current).divideScalar(currentSpeed);
    } else {
      velDirVec.current.copy(curveTangent.current);
    }

    lookMat.current.lookAt(velDirVec.current, originVec, upVec);
    tgtQuat.current.setFromRotationMatrix(lookMat.current);

    // Lateral turn curvature
    const crossY =
      prevForward.current.x * velDirVec.current.z -
      prevForward.current.z * velDirVec.current.x;
    prevForward.current.lerp(velDirVec.current, 0.14).normalize();

    const targetTurnBend = THREE.MathUtils.clamp(crossY * 7.5, -0.85, 0.85);
    swimUniforms.uTurnBend.value = THREE.MathUtils.lerp(
      swimUniforms.uTurnBend.value,
      prefersReducedMotion ? 0 : targetTurnBend,
      0.08
    );

    bankEuler.current.setFromQuaternion(tgtQuat.current, 'YXZ');
    bankEuler.current.z += targetTurnBend * 0.24;
    finalQuat.current.setFromEuler(bankEuler.current);

    const rotLerp = prefersReducedMotion ? 0.12 : Math.min(clampedDelta * 3.4, 0.15);
    curQuat.current.slerp(finalQuat.current, rotLerp);
    rootRef.current.quaternion.copy(curQuat.current);

    // 6. Tail beat cadence scales smoothly with swim velocity
    const desiredCadence = prefersReducedMotion
      ? 0
      : 3.8 + Math.min(currentSpeed * 2.2 + scrollVel * 4.5, 6.8);
    swimSpeedSmooth.current = THREE.MathUtils.lerp(swimSpeedSmooth.current, desiredCadence, 0.08);
    swimUniforms.uSwimPhase.value += clampedDelta * swimSpeedSmooth.current;
    swimUniforms.uSwimAmp.value = THREE.MathUtils.lerp(
      swimUniforms.uSwimAmp.value,
      prefersReducedMotion ? 0.12 : 0.72 + Math.min(currentSpeed * 0.22 + scrollVel * 0.25, 0.50),
      0.08
    );
  });

  return (
    <group ref={rootRef} scale={config.scale}>
      <primitive object={koiGroup} />
    </group>
  );
}

export default function KoiFishSchool({
  scrollRef,
  pointerRef,
  rippleQueueRef,
  isMobile,
  prefersReducedMotion,
}) {
  const { scene, animations } = useGLTF(KOI_MODEL_URL);

  const schoolConfigs = useMemo(() => {
    const base = [
      {
        id: 'hero-sanke',
        scale: isMobile ? 0.58 : 0.74,
        tint: null, // Original Sanke koi white/vermilion/sumi textures
        initialPos: [1.1, -0.95, -0.4],
        offset: [0.0, 0.0, 0.0],
        baseDepth: -0.92,
        depthFreq: 0.42,
        depthAmp: 0.16,
        roamSpeed: 0.34,
        roamRadius: isMobile ? [1.1, 0.9] : [1.85, 1.35],
        maxSpeed: isMobile ? 2.1 : 2.6,
        phaseOffset: 0.0,
        respondsToCursor: true,
        emitsWake: true,
      },
      {
        id: 'warm-kohaku',
        scale: isMobile ? 0.46 : 0.56,
        tint: '#FFDDBA', // Subtle warm golden-pearl tone
        initialPos: [-1.8, -1.35, -2.2],
        offset: [-0.95, 0.0, -1.4],
        baseDepth: -1.35,
        depthFreq: 0.35,
        depthAmp: 0.18,
        roamSpeed: 0.27,
        roamRadius: isMobile ? [1.3, 1.1] : [2.25, 1.65],
        maxSpeed: isMobile ? 1.8 : 2.1,
        phaseOffset: 2.35,
        respondsToCursor: false,
        emitsWake: false,
      },
    ];

    if (!isMobile) {
      base.push({
        id: 'deep-cruiser',
        scale: 0.48,
        tint: '#E8F0EA', // Subtle cool pearl emerald-lit sheen at greater depth
        initialPos: [2.2, -1.75, -3.2],
        offset: [1.15, 0.0, -2.2],
        baseDepth: -1.72,
        depthFreq: 0.29,
        depthAmp: 0.20,
        roamSpeed: 0.23,
        roamRadius: [2.45, 1.85],
        maxSpeed: 1.9,
        phaseOffset: 4.5,
        respondsToCursor: false,
        emitsWake: false,
      });
    }

    return base;
  }, [isMobile]);

  return (
    <group>
      {schoolConfigs.map((cfg) => (
        <KoiFish
          key={cfg.id}
          scene={scene}
          animations={animations}
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          rippleQueueRef={rippleQueueRef}
          prefersReducedMotion={prefersReducedMotion}
          config={cfg}
        />
      ))}
    </group>
  );
}

useGLTF.preload(KOI_MODEL_URL);
