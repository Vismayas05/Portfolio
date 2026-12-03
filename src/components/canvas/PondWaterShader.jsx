import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ============================================================================
 * 1. CUSTOM GLSL OVERHEAD WATER SURFACE (Ripples, Snell's Window & Sun Glints)
 * ============================================================================ */
const WATER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying vec2 vUv;

  float waveHeight(vec2 p, float t) {
    float w1 = sin(p.x * 0.42 + t * 1.05) * cos(p.y * 0.36 + t * 0.85) * 0.16;
    float w2 = sin((p.x * 0.72 - p.y * 0.58) + t * 1.45) * 0.08;
    float w3 = cos((p.x * 1.35 + p.y * 1.15) - t * 1.95) * 0.04;
    return w1 + w2 + w3;
  }

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float h = waveHeight(worldPos.xz, uTime);

    // Subtle localized ripple near pointer projection
    vec2 pDiff = worldPos.xz - vec2(uPointer.x * 6.0, -uPointer.y * 5.0);
    float pDist = length(pDiff);
    h += sin(pDist * 2.2 - uTime * 3.5) * exp(-pDist * 0.22) * 0.09;

    worldPos.y += h;

    // Approximate perturbed normal via finite difference
    float eps = 0.18;
    float hx = waveHeight(worldPos.xz + vec2(eps, 0.0), uTime) - h;
    float hz = waveHeight(worldPos.xz + vec2(0.0, eps), uTime) - h;
    vNormalW = normalize(vec3(-hx / eps, 1.0, -hz / eps));

    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSunIntensity;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    // Viewing water from beneath -> invert normal for underwater internal reflection
    vec3 n = normalize(vec3(vNormalW.x * 0.65, -abs(vNormalW.y), vNormalW.z * 0.65));

    // Snell's window & Fresnel grazing angle
    float cosTheta = clamp(dot(viewDir, -n), 0.0, 1.0);
    float snellWindow = smoothstep(0.18, 0.72, cosTheta);

    // Subtle sunlit directional reflection
    vec3 sunDir = normalize(vec3(0.28, 0.92, -0.22));
    vec3 halfVec = normalize(sunDir + viewDir);
    float spec = pow(max(dot(-n, halfVec), 0.0), 48.0) * 1.45 * uSunIntensity;
    float shimmer = pow(max(dot(-n, halfVec), 0.0), 12.0) * 0.35 * uSunIntensity;

    // Surface ripple highlight
    float rippleRing = sin(vWorldPos.x * 0.9 + uTime * 1.1) * cos(vWorldPos.z * 0.8 - uTime * 0.9);
    vec3 col = mix(uDeepColor, uShallowColor, snellWindow * 0.85 + rippleRing * 0.06);
    col += vec3(0.55, 0.92, 1.0) * shimmer;
    col += vec3(1.0, 0.96, 0.88) * spec;

    // Soft distance fade into luminous pond horizon
    float dist = length(cameraPosition - vWorldPos);
    float alpha = clamp(0.90 - smoothstep(26.0, 95.0, dist) * 0.78, 0.08, 0.92);

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ============================================================================
 * 2. CUSTOM GLSL POND FLOOR WITH REALISTIC ANIMATED CAUSTICS
 * ============================================================================ */
const FLOOR_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    // Gentle organic riverbed sand dunes
    wp.y += sin(wp.x * 0.22) * cos(wp.z * 0.18) * 0.55
          + sin(wp.x * 0.55 + wp.z * 0.42) * 0.18;
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FLOOR_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSunIntensity;
  uniform vec3 uFogColor;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  // Multi-wave interference caustic field (fast, sharp, organic)
  float causticLayer(vec2 uv, float time) {
    vec2 p = mod(uv * 6.2831853, 6.2831853) - 250.0;
    vec2 i = vec2(p);
    float c = 1.0;
    float inten = 0.005;

    for (int n = 0; n < 4; n++) {
      float t = time * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(
        cos(t - i.x) + sin(t + i.y),
        sin(t - i.y) + cos(t + i.x)
      );
      c += 1.0 / length(vec2(
        p.x / (sin(i.x + t) / inten),
        p.y / (cos(i.y + t) / inten)
      ));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    return pow(abs(c), 8.0);
  }

  void main() {
    // Organic sandy-sapphire riverbed substrate
    float sandGrain = sin(vWorldPos.x * 1.4 + vWorldPos.z * 1.1) * 0.5 + 0.5;
    vec3 substrate = mix(
      vec3(0.025, 0.105, 0.205),
      vec3(0.055, 0.215, 0.345),
      sandGrain * 0.65
    );

    // Animated caustic web projected onto riverbed
    vec2 cUv = vWorldPos.xz * 0.045;
    float c1 = causticLayer(cUv, uTime * 0.26);
    float c2 = causticLayer(cUv * 1.35 + vec2(0.37, 0.61), -uTime * 0.20);
    float caustic = clamp((c1 + c2 * 0.7) * 0.85, 0.0, 1.4) * uSunIntensity;

    vec3 causticColor = mix(vec3(0.18, 0.78, 0.92), vec3(0.75, 0.97, 1.0), clamp(caustic, 0.0, 1.0));
    vec3 col = substrate + causticColor * caustic * 0.52;

    // Underwater exponential distance fog
    float dist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(dist * 0.017, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ============================================================================
 * 3. CUSTOM GLSL VOLUMETRIC SUNBEAMS (GOD RAYS)
 * ============================================================================ */
const RAY_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RAY_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uSeed;
  varying vec2 vUv;

  void main() {
    // Soft horizontal bell curve & smooth top/bottom fade
    float horiz = sin(vUv.x * 3.14159265);
    horiz = pow(max(horiz, 0.0), 2.4);

    float vert = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
    float streaks = 0.65 + 0.35 * sin(vUv.x * 14.0 + uTime * 0.55 + uSeed)
                  * cos(vUv.x * 7.0 - uTime * 0.38);

    float alpha = horiz * vert * streaks * uOpacity;
    vec3 rayCol = mix(vec3(0.22, 0.82, 0.96), vec3(0.82, 0.97, 1.0), vUv.y);

    gl_FragColor = vec4(rayCol, alpha);
  }
`;

export function WaterSurface({ scrollRef, pointerRef, isMobile }) {
  const matRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uSunIntensity: { value: 1.35 },
      uShallowColor: { value: new THREE.Color('#5CE1FF') },
      uDeepColor: { value: new THREE.Color('#093561') },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    if (pointerRef.current) {
      matRef.current.uniforms.uPointer.value.set(pointerRef.current.x, pointerRef.current.y);
    }
    const prog = scrollRef.current ? scrollRef.current.progress : 0;
    const brightness = 1.15 + 0.45 * Math.cos(prog * Math.PI * 2.0) * 0.5 + prog * 0.35;
    matRef.current.uniforms.uSunIntensity.value = brightness;
  });

  const segs = isMobile ? 40 : 88;

  return (
    <mesh position={[0, 4.3, -42]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[140, 220, segs, segs]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={WATER_VERTEX_SHADER}
        fragmentShader={WATER_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

export function PondFloor({ scrollRef, fogColorRef, isMobile }) {
  const matRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSunIntensity: { value: 1.1 },
      uFogColor: { value: new THREE.Color('#082B4C') },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    if (fogColorRef.current) {
      matRef.current.uniforms.uFogColor.value.copy(fogColorRef.current);
    }
    const prog = scrollRef.current ? scrollRef.current.progress : 0;
    // Caustics dim gently in the deep Projects basin (~0.55) and shine brightly at Hero & Contact
    const causticStrength = 1.25 - Math.sin(prog * Math.PI) * 0.48;
    matRef.current.uniforms.uSunIntensity.value = causticStrength;
  });

  const segs = isMobile ? 36 : 72;

  return (
    <mesh position={[0, -5.0, -42]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[150, 230, segs, segs]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={FLOOR_VERTEX_SHADER}
        fragmentShader={FLOOR_FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export function SunShafts({ isMobile }) {
  const shafts = useMemo(
    () => [
      { pos: [2.2, 0.8, 0.5], rot: [0, 0.25, -0.22], scale: [6.5, 13, 1], opacity: 0.14, seed: 1.1 },
      { pos: [-2.8, 0.5, -14.0], rot: [0, -0.2, -0.18], scale: [7.5, 14, 1], opacity: 0.11, seed: 2.7 },
      { pos: [2.6, 0.0, -34.0], rot: [0, 0.18, -0.20], scale: [8.0, 14, 1], opacity: 0.09, seed: 4.3 },
      { pos: [-1.8, -0.4, -56.0], rot: [0, -0.15, -0.16], scale: [8.5, 15, 1], opacity: 0.06, seed: 5.9 },
      { pos: [2.1, 0.6, -74.0], rot: [0, 0.22, -0.20], scale: [7.0, 13, 1], opacity: 0.11, seed: 7.4 },
      { pos: [0.8, 1.4, -90.0], rot: [0, 0.12, -0.18], scale: [9.0, 13, 1], opacity: 0.17, seed: 9.2 },
    ],
    []
  );

  const visibleShafts = isMobile ? shafts.filter((_, idx) => idx % 2 === 0) : shafts;

  return (
    <group>
      {visibleShafts.map((s, idx) => (
        <SingleSunShaft key={idx} {...s} />
      ))}
    </group>
  );
}

function SingleSunShaft({ pos, rot, scale, opacity, seed }) {
  const matRef = useRef();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: opacity },
      uSeed: { value: seed },
    }),
    [opacity, seed]
  );

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh position={pos} rotation={rot} scale={scale}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={RAY_VERTEX_SHADER}
        fragmentShader={RAY_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function PondParticles({ isMobile, prefersReducedMotion }) {
  // Keep fixed max buffer size to prevent WebGLAttributes resize error across viewport changes
  const maxCount = 130;
  const activeCount = isMobile ? 55 : maxCount;
  const pointsRef = useRef();

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(maxCount * 3);
    const spd = new Float32Array(maxCount);
    for (let i = 0; i < maxCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9.0;
      pos[i * 3 + 2] = 6 - Math.random() * 102;
      spd[i] = 0.08 + Math.random() * 0.16;
    }
    return { positions: pos, speeds: spd };
  }, []);

  useEffect(() => {
    if (pointsRef.current?.geometry) {
      pointsRef.current.geometry.setDrawRange(0, activeCount);
    }
  }, [activeCount]);

  useFrame((state, delta) => {
    if (prefersReducedMotion || !pointsRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const arr = pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < activeCount; i++) {
      arr[i * 3 + 1] += speeds[i] * clampedDelta;
      arr[i * 3] += Math.sin(t * 0.6 + i) * 0.0025;
      if (arr[i * 3 + 1] > 4.2) {
        arr[i * 3 + 1] = -4.2;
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
        <bufferAttribute attach="attributes-position" count={maxCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.052}
        color="#A6F0FF"
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
