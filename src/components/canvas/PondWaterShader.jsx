import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export const MAX_RIPPLES = 12;

/* ============================================================================
 * 1. REALISTIC EMERALD WATER SURFACE SHADER
 *    - Multi-layered waves + per-pixel capillary micro-ripples
 *    - Expanding circular pointer/touch ripples (uRipples[12])
 *    - True underwater FBO refraction on desktop + Fresnel canopy reflection
 *    - Dynamic warm-gold sunlight specular sparkles
 * ============================================================================ */
const WATER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWaveIntensity;
  uniform float uRippleIntensity;
  uniform vec4 uRipples[${MAX_RIPPLES}];

  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  float swellHeight(vec2 p, float t) {
    float w1 = sin(p.x * 0.45 + t * 0.85) * cos(p.y * 0.38 + t * 0.65) * 0.022;
    float w2 = sin(p.x * 0.82 - p.y * 0.64 + t * 1.15) * 0.011;
    float w3 = cos(p.x * 1.35 + p.y * 1.10 - t * 1.45) * 0.006;
    return (w1 + w2 + w3) * uWaveIntensity;
  }

  float rippleDisplacement(vec2 localXZ, float t) {
    float sum = 0.0;
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 r = uRipples[i];
      float age = t - r.z;
      if (r.w > 0.001 && age >= 0.0 && age < 3.6) {
        float dist = length(localXZ - r.xy);
        float radius = age * 2.55;
        float diff = dist - radius;
        float env = exp(-diff * diff * 3.4) * exp(-age * 1.15) * smoothstep(0.0, 0.20, dist);
        sum += sin(diff * 11.0) * env * r.w * 0.032;
      }
    }
    return sum * uRippleIntensity;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec4 wp = modelMatrix * vec4(pos, 1.0);

    float h = swellHeight(wp.xz, uTime) + rippleDisplacement(pos.xy, uTime);
    wp.y += h;

    vLocalPos = pos;
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWaveIntensity;
  uniform float uRippleIntensity;
  uniform float uRefractionStrength;
  uniform float uSunIntensity;
  uniform float uHasRefraction;
  uniform vec2 uResolution;
  uniform sampler2D uRefractionMap;
  uniform vec4 uRipples[${MAX_RIPPLES}];

  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uCanopyColor;
  uniform vec3 uSunColor;

  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying vec2 vUv;

  // Compact 2D hash & value noise for natural capillary water shimmer
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Per-pixel wave height including fine capillary ripples & cursor concentric rings
  float waterSurfaceField(vec2 worldXZ, vec2 localXZ, float t) {
    float h = 0.0;
    // Layered organic pond swells
    h += sin(worldXZ.x * 0.45 + t * 0.85) * cos(worldXZ.y * 0.38 + t * 0.65) * 0.024;
    h += sin(worldXZ.x * 0.82 - worldXZ.y * 0.64 + t * 1.15) * 0.013;
    h += cos(worldXZ.x * 1.55 + worldXZ.y * 1.25 - t * 1.55) * 0.007;

    // Fine capillary ripples for photorealistic surface texture
    float n1 = vnoise(worldXZ * 1.45 + vec2(t * 0.32, -t * 0.24));
    float n2 = vnoise(worldXZ * 3.10 + vec2(-t * 0.42, t * 0.35));
    h += (n1 * 0.0085 + n2 * 0.0042);
    h *= uWaveIntensity;

    // Interactive expanding circular cursor ripples
    float rSum = 0.0;
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 r = uRipples[i];
      float age = t - r.z;
      if (r.w > 0.001 && age >= 0.0 && age < 3.6) {
        float dist = length(localXZ - r.xy);
        float radius = age * 2.55;
        float diff = dist - radius;
        float packet = exp(-diff * diff * 3.4) * exp(-age * 1.15) * smoothstep(0.0, 0.16, dist);
        rSum += sin(diff * 11.5) * packet * r.w * 0.036;
      }
    }
    return h + rSum * uRippleIntensity;
  }

  void main() {
    vec2 wXZ = vWorldPos.xz;
    vec2 lXZ = vLocalPos.xy;

    // Finite-difference surface normal for crisp wave & circular ripple refraction
    float eps = 0.055;
    float hC = waterSurfaceField(wXZ, lXZ, uTime);
    float hX = waterSurfaceField(wXZ + vec2(eps, 0.0), lXZ + vec2(eps, 0.0), uTime);
    float hZ = waterSurfaceField(wXZ + vec2(0.0, eps), lXZ + vec2(0.0, eps), uTime);

    vec3 normal = normalize(vec3((hC - hX) / eps * 1.55, 1.0, (hC - hZ) / eps * 1.55));
    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    // Schlick Fresnel approximation (transparent looking down, reflective at grazing angles)
    float cosTheta = clamp(dot(viewDir, normal), 0.0, 1.0);
    float fresnel = 0.035 + 0.72 * pow(1.0 - cosTheta, 3.6);

    // Reflected overhanging forest canopy + soft dappled sky glow
    vec3 reflDir = reflect(-viewDir, normal);
    float skyBlend = smoothstep(-0.1, 0.75, reflDir.y);
    float canopyDapple = vnoise(reflDir.xz * 4.5 + vec2(uTime * 0.05, -uTime * 0.04));
    vec3 envReflection = mix(
      uCanopyColor * (0.75 + 0.45 * canopyDapple),
      mix(vec3(0.24, 0.42, 0.34), vec3(0.55, 0.68, 0.60), canopyDapple),
      skyBlend * 0.55
    );

    // Warm sunlight specular glints on wave crests & ripple rings
    vec3 sunDir = normalize(vec3(0.35, 0.86, 0.36));
    vec3 halfVec = normalize(sunDir + viewDir);
    float specTight = pow(max(dot(normal, halfVec), 0.0), 180.0) * 1.35 * uSunIntensity;
    float specSoft  = pow(max(dot(normal, halfVec), 0.0), 26.0) * 0.14 * uSunIntensity;

    // Subtle surface caustic sheen along steep ripple slopes
    float slope = clamp(length(normal.xz) * 2.2, 0.0, 1.0);
    vec3 crestTint = mix(uDeepColor, uShallowColor, 0.45 + slope * 0.45);

    if (uHasRefraction > 0.5) {
      vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
      vec2 refractedUv = clamp(
        screenUv + normal.xz * uRefractionStrength,
        vec2(0.002),
        vec2(0.998)
      );
      vec3 underwater = texture2D(uRefractionMap, refractedUv).rgb;

      // Natural emerald water absorption + depth tinting
      vec3 tintedWater = mix(underwater, crestTint * 0.65, 0.18 + slope * 0.08);
      vec3 col = mix(tintedWater, envReflection, clamp(fresnel * 0.88, 0.04, 0.78));
      col += uSunColor * (specTight + specSoft);

      gl_FragColor = vec4(col, 1.0);
    } else {
      // Mobile / fallback single-pass translucent emerald surface
      vec3 col = mix(crestTint, envReflection, clamp(fresnel * 0.92, 0.10, 0.85));
      col += uSunColor * (specTight + specSoft);

      // Transparent looking steeply down into the koi, more opaque at grazing angles & ripple crests
      float alpha = clamp(0.18 + fresnel * 0.65 + slope * 0.18 + specTight * 0.35, 0.16, 0.86);
      gl_FragColor = vec4(col, alpha);
    }

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/* ============================================================================
 * 2. ORGANIC POND BED WITH ANIMATED EMERALD-GOLD CAUSTICS
 * ============================================================================ */
const FLOOR_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    // Gentle organic silt & pond-bed undulations
    wp.y += sin(wp.x * 0.28) * cos(wp.z * 0.24) * 0.28
          + sin(wp.x * 0.65 + wp.z * 0.52) * 0.10;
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
    // Rich dark emerald-moss & river-silt pond floor
    float grain = sin(vWorldPos.x * 1.1 + vWorldPos.z * 0.9) * 0.5 + 0.5;
    float mossPatch = sin(vWorldPos.x * 0.35 - vWorldPos.z * 0.42) * 0.5 + 0.5;
    vec3 baseSilt = mix(vec3(0.014, 0.052, 0.036), vec3(0.028, 0.098, 0.068), grain * 0.7);
    vec3 substrate = mix(baseSilt, vec3(0.038, 0.125, 0.078), mossPatch * 0.45);

    // Animated sunlight caustic web projected onto pond floor
    vec2 cUv = vWorldPos.xz * 0.058;
    float c1 = causticLayer(cUv, uTime * 0.22);
    float c2 = causticLayer(cUv * 1.32 + vec2(0.41, 0.59), -uTime * 0.17);
    float caustic = clamp((c1 + c2 * 0.65) * 0.75, 0.0, 1.2) * uSunIntensity;

    vec3 causticColor = mix(vec3(0.16, 0.45, 0.30), vec3(0.76, 0.72, 0.46), clamp(caustic * 0.85, 0.0, 1.0));
    vec3 col = substrate + causticColor * caustic * 0.36;

    // Subtle pond depth fog
    float dist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(dist * 0.024, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function WaterSurface({
  scrollRef,
  pointerRef,
  rippleQueueRef,
  floatingGroupRef,
  isMobile,
  prefersReducedMotion,
}) {
  const meshRef = useRef();
  const matRef = useRef();
  const { gl, scene, camera } = useThree();

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const ndcVec = useMemo(() => new THREE.Vector2(), []);
  const waterPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const hitWorldVec = useMemo(() => new THREE.Vector3(), []);
  const hitLocalVec = useMemo(() => new THREE.Vector3(), []);
  const lastRippleWorld = useRef(new THREE.Vector3(999, 0, 999));
  const lastRippleTime = useRef(0);
  const rippleCursorIdx = useRef(0);
  const resVec = useMemo(() => new THREE.Vector2(), []);

  // Desktop real-time underwater refraction render target
  const refractionTarget = useMemo(() => {
    if (isMobile) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(2, Math.floor(window.innerWidth * dpr * 0.75));
    const h = Math.max(2, Math.floor(window.innerHeight * dpr * 0.75));
    return new THREE.WebGLRenderTarget(w, h, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true,
    });
  }, [isMobile]);

  useEffect(() => {
    return () => {
      if (refractionTarget) refractionTarget.dispose();
    };
  }, [refractionTarget]);

  const uniforms = useMemo(() => {
    const ripples = [];
    for (let i = 0; i < MAX_RIPPLES; i++) {
      ripples.push(new THREE.Vector4(0, 0, -100, 0));
    }
    return {
      uTime: { value: 0 },
      uWaveIntensity: { value: 1.0 },
      uRippleIntensity: { value: 1.0 },
      uRefractionStrength: { value: 0.042 },
      uSunIntensity: { value: 1.18 },
      uHasRefraction: { value: isMobile ? 0.0 : 1.0 },
      uResolution: { value: new THREE.Vector2(1280, 720) },
      uRefractionMap: { value: null },
      uRipples: { value: ripples },
      uShallowColor: { value: new THREE.Color('#165941') },
      uDeepColor: { value: new THREE.Color('#051F16') },
      uCanopyColor: { value: new THREE.Color('#0A2B1F') },
      uSunColor: { value: new THREE.Color('#F3DEAE') },
    };
  }, [isMobile]);

  useFrame((state) => {
    if (!matRef.current || !meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const u = matRef.current.uniforms;
    u.uTime.value = prefersReducedMotion ? t * 0.25 : t;

    const prog = scrollRef.current ? scrollRef.current.progress : 0;
    u.uSunIntensity.value = 1.15 - Math.sin(prog * Math.PI) * 0.18;
    u.uWaveIntensity.value = prefersReducedMotion ? 0.35 : 1.0;

    // 1. Raycast pointer onto water plane y = 0 and convert to water-local coordinates
    const ptr = pointerRef.current;
    if (!prefersReducedMotion && ptr && ptr.active) {
      ndcVec.set(ptr.x, ptr.y);
      raycaster.setFromCamera(ndcVec, camera);
      const hit = raycaster.ray.intersectPlane(waterPlane, hitWorldVec);
      if (hit) {
        const movedDist = hitWorldVec.distanceTo(lastRippleWorld.current);
        const dt = t - lastRippleTime.current;
        const clickPending = ptr.clickPending;

        if (clickPending || (movedDist > 0.38 && dt > 0.055 && dt < 5.0) || (ptr.justMoved && dt > 0.08)) {
          hitLocalVec.copy(hitWorldVec);
          meshRef.current.worldToLocal(hitLocalVec);

          const slot = rippleCursorIdx.current % MAX_RIPPLES;
          rippleCursorIdx.current += 1;
          const strength = clickPending ? 1.35 : Math.min(0.95, 0.45 + movedDist * 0.22);
          u.uRipples.value[slot].set(hitLocalVec.x, hitLocalVec.y, u.uTime.value, strength);

          lastRippleWorld.current.copy(hitWorldVec);
          lastRippleTime.current = t;
          ptr.clickPending = false;
          ptr.justMoved = false;
        }
      }
    }

    // 2. Consume any gentle koi-wake or programmatic ripples queued in local/world space
    if (!prefersReducedMotion && rippleQueueRef?.current?.length > 0) {
      while (rippleQueueRef.current.length > 0) {
        const ev = rippleQueueRef.current.shift();
        hitLocalVec.set(ev.x, 0, ev.z);
        meshRef.current.worldToLocal(hitLocalVec);
        const slot = rippleCursorIdx.current % MAX_RIPPLES;
        rippleCursorIdx.current += 1;
        u.uRipples.value[slot].set(hitLocalVec.x, hitLocalVec.y, u.uTime.value, ev.strength || 0.35);
      }
    }

    // 3. Desktop real-time underwater refraction FBO pass
    if (refractionTarget && !isMobile) {
      gl.getDrawingBufferSize(resVec);
      u.uResolution.value.copy(resVec);

      const targetW = Math.max(2, Math.floor(resVec.x * 0.75));
      const targetH = Math.max(2, Math.floor(resVec.y * 0.75));
      if (refractionTarget.width !== targetW || refractionTarget.height !== targetH) {
        refractionTarget.setSize(targetW, targetH);
      }

      const prevWaterVis = meshRef.current.visible;
      const prevFloatVis = floatingGroupRef?.current ? floatingGroupRef.current.visible : true;

      meshRef.current.visible = false;
      if (floatingGroupRef?.current) floatingGroupRef.current.visible = false;

      const prevTarget = gl.getRenderTarget();
      gl.setRenderTarget(refractionTarget);
      gl.clear();
      gl.render(scene, camera);
      gl.setRenderTarget(prevTarget);

      meshRef.current.visible = prevWaterVis;
      if (floatingGroupRef?.current) floatingGroupRef.current.visible = prevFloatVis;

      u.uRefractionMap.value = refractionTarget.texture;
      u.uHasRefraction.value = 1.0;
    } else {
      u.uHasRefraction.value = 0.0;
    }
  });

  const segs = isMobile ? 48 : 96;

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, -40]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={1}
    >
      <planeGeometry args={[120, 160, segs, segs]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={WATER_VERTEX_SHADER}
        fragmentShader={WATER_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent={isMobile}
        depthWrite={!isMobile}
      />
    </mesh>
  );
}

export function PondFloor({ scrollRef, fogColorRef, isMobile }) {
  const matRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSunIntensity: { value: 1.15 },
      uFogColor: { value: new THREE.Color('#07231A') },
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
    matRef.current.uniforms.uSunIntensity.value = 1.2 - Math.sin(prog * Math.PI) * 0.25;
  });

  const segs = isMobile ? 32 : 64;

  return (
    <mesh position={[0, -3.6, -40]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[125, 165, segs, segs]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={FLOOR_VERTEX_SHADER}
        fragmentShader={FLOOR_FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export function PondParticles({ isMobile, prefersReducedMotion }) {
  const maxCount = 90;
  const activeCount = isMobile ? 40 : maxCount;
  const pointsRef = useRef();

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(maxCount * 3);
    const spd = new Float32Array(maxCount);
    for (let i = 0; i < maxCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = -0.35 - Math.random() * 2.8;
      pos[i * 3 + 2] = 4 - Math.random() * 94;
      spd[i] = 0.04 + Math.random() * 0.08;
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
      arr[i * 3] += Math.sin(t * 0.45 + i) * 0.0015;
      if (arr[i * 3 + 1] > -0.15) {
        arr[i * 3 + 1] = -3.1;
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
        size={0.036}
        color="#D8E8C8"
        transparent
        opacity={0.32}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
