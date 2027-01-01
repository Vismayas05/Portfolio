import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sampleWaterWaveHeight } from './pondSpline';

/**
 * Generates an organic heart-notched water-lily pad BufferGeometry with subtle
 * radial vein undulation and a gentle upturned botanical rim.
 */
function createLilyPadGeometry(notchAngle = 0.42, radialSegs = 40, ringSegs = 8) {
  const geo = new THREE.BufferGeometry();
  const positions = [];
  const uvs = [];
  const indices = [];

  const startAngle = notchAngle * 0.5;
  const sweep = Math.PI * 2 - notchAngle;

  for (let rIdx = 0; rIdx <= ringSegs; rIdx++) {
    const rFrac = rIdx / ringSegs;
    for (let aIdx = 0; aIdx <= radialSegs; aIdx++) {
      const aFrac = aIdx / radialSegs;
      const theta = startAngle + aFrac * sweep;

      // Slight natural irregularity around circumference & notch sinus
      const edgeRipple = Math.sin(theta * 5.0) * 0.025 + Math.cos(theta * 9.0) * 0.012;
      const notchTaper = Math.min(1, Math.min(aFrac, 1 - aFrac) * 8.0);
      const radius = rFrac * (1.0 + edgeRipple * rFrac) * (0.22 + 0.78 * Math.pow(notchTaper, 0.25));

      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      // Subtle upturned rim & gentle vein ridges
      const rimCurl = Math.pow(rFrac, 3.2) * 0.036;
      const veinRidge = Math.sin(aFrac * Math.PI * 14) * 0.005 * rFrac * (1 - rFrac * 0.5);
      const y = rimCurl + veinRidge;

      positions.push(x, y, z);
      uvs.push(x * 0.5 + 0.5, z * 0.5 + 0.5);
    }
  }

  const stride = radialSegs + 1;
  for (let rIdx = 0; rIdx < ringSegs; rIdx++) {
    for (let aIdx = 0; aIdx < radialSegs; aIdx++) {
      const a = rIdx * stride + aIdx;
      const b = a + 1;
      const c = (rIdx + 1) * stride + aIdx;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates shared botanical lily pad color + vein bump textures.
 */
function createLilyPadTextures() {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const cx = size * 0.5;
  const cy = size * 0.5;

  // Radial organic leaf gradient (moss center -> rich emerald -> subtle bronze-green rim)
  const grad = cCtx.createRadialGradient(cx, cy, 8, cx, cy, size * 0.5);
  grad.addColorStop(0.0, '#467D42');
  grad.addColorStop(0.35, '#2E6334');
  grad.addColorStop(0.78, '#234F2B');
  grad.addColorStop(0.95, '#3A5A30');
  grad.addColorStop(1.0, '#4F5A32');
  cCtx.fillStyle = grad;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle organic mottling
  for (let i = 0; i < 140; i++) {
    const px = Math.random() * size;
    const py = Math.random() * size;
    const rad = 4 + Math.random() * 14;
    cCtx.fillStyle = i % 2 === 0 ? 'rgba(84, 138, 72, 0.08)' : 'rgba(18, 46, 26, 0.09)';
    cCtx.beginPath();
    cCtx.arc(px, py, rad, 0, Math.PI * 2);
    cCtx.fill();
  }

  // Radiating primary & secondary leaf veins
  const veinCount = 18;
  for (let v = 0; v < veinCount; v++) {
    const angle = (v / veinCount) * Math.PI * 2;
    const endX = cx + Math.cos(angle) * (size * 0.48);
    const endY = cy + Math.sin(angle) * (size * 0.48);
    const ctrlX = cx + Math.cos(angle + 0.08) * (size * 0.24);
    const ctrlY = cy + Math.sin(angle + 0.08) * (size * 0.24);

    cCtx.strokeStyle = 'rgba(118, 166, 92, 0.30)';
    cCtx.lineWidth = 1.6;
    cCtx.beginPath();
    cCtx.moveTo(cx, cy);
    cCtx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
    cCtx.stroke();

    bCtx.strokeStyle = '#B8B8B8';
    bCtx.lineWidth = 2.0;
    bCtx.beginPath();
    bCtx.moveTo(cx, cy);
    bCtx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Generates an organic curved lotus petal geometry.
 */
function createLotusPetalGeometry() {
  const geo = new THREE.SphereGeometry(0.18, 10, 10, 0, Math.PI * 0.52, 0.2, Math.PI * 0.65);
  geo.scale(0.62, 1.35, 0.38);
  geo.translate(0, 0.14, 0);
  geo.computeVertexNormals();
  return geo;
}

function WaterLilyFlower({ petalGeo, outerMat, innerMat, stamenMat, scale = 1.0 }) {
  const outerAngles = useMemo(() => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i / 8) * Math.PI * 2), []);
  const innerAngles = useMemo(() => [0, 1, 2, 3, 4, 5].map((i) => ((i + 0.5) / 6) * Math.PI * 2), []);

  return (
    <group scale={scale} position={[0.04, 0.025, 0.02]}>
      {outerAngles.map((a, idx) => (
        <mesh
          key={`o-${idx}`}
          geometry={petalGeo}
          material={outerMat}
          rotation={[0.72, a, 0]}
          castShadow
        />
      ))}
      {innerAngles.map((a, idx) => (
        <mesh
          key={`i-${idx}`}
          geometry={petalGeo}
          material={innerMat}
          scale={0.78}
          rotation={[0.42, a, 0]}
          castShadow
        />
      ))}
      {/* Warm golden stamen crown */}
      <mesh position={[0, 0.075, 0]} material={stamenMat}>
        <sphereGeometry args={[0.052, 10, 8]} />
      </mesh>
    </group>
  );
}

/**
 * Floating lily pads & aquatic lotus blossoms distributed harmoniously along the pond.
 * Kept inside floatingGroupRef so the underwater refraction FBO pass can hide them cleanly.
 */
export function FloatingPondFlora({ floatingGroupRef, isMobile, prefersReducedMotion }) {
  const padRefs = useRef([]);

  const { padGeo, petalGeo, padMat, darkPadMat, outerPetalMat, innerPetalMat, stamenMat, textures } =
    useMemo(() => {
      const pGeo = createLilyPadGeometry(0.45, isMobile ? 24 : 38, isMobile ? 5 : 8);
      const lGeo = createLotusPetalGeometry();
      const tex = createLilyPadTextures();

      const pMat = new THREE.MeshStandardMaterial({
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.015,
        roughness: 0.58,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });

      const dMat = new THREE.MeshStandardMaterial({
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.015,
        color: new THREE.Color('#BBD4BA'),
        roughness: 0.62,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });

      const oPetal = new THREE.MeshStandardMaterial({
        color: '#F7ECE6',
        emissive: '#3D262B',
        emissiveIntensity: 0.08,
        roughness: 0.48,
        side: THREE.DoubleSide,
      });

      const iPetal = new THREE.MeshStandardMaterial({
        color: '#FFFDF8',
        emissive: '#403425',
        emissiveIntensity: 0.06,
        roughness: 0.42,
        side: THREE.DoubleSide,
      });

      const sMat = new THREE.MeshStandardMaterial({
        color: '#E0AF4B',
        emissive: '#6E4E12',
        emissiveIntensity: 0.25,
        roughness: 0.55,
      });

      return {
        padGeo: pGeo,
        petalGeo: lGeo,
        padMat: pMat,
        darkPadMat: dMat,
        outerPetalMat: oPetal,
        innerPetalMat: iPetal,
        stamenMat: sMat,
        textures: tex,
      };
    }, [isMobile]);

  useEffect(() => {
    return () => {
      padGeo.dispose();
      petalGeo.dispose();
      padMat.dispose();
      darkPadMat.dispose();
      outerPetalMat.dispose();
      innerPetalMat.dispose();
      stamenMat.dispose();
      textures.map.dispose();
      textures.bumpMap.dispose();
    };
  }, [padGeo, petalGeo, padMat, darkPadMat, outerPetalMat, innerPetalMat, stamenMat, textures]);

  const pads = useMemo(
    () => [
      // Home clearing (0.00): framing edges while leaving center water open for koi
      { pos: [-2.45, 0.025, 0.45], scale: 0.92, rotY: 0.65, flower: 0.95, dark: false },
      { pos: [-3.15, 0.025, -0.85], scale: 0.62, rotY: 2.1, flower: 0, dark: true },
      { pos: [2.65, 0.025, -1.65], scale: 1.04, rotY: -1.2, flower: 0, dark: false },
      { pos: [3.35, 0.025, -0.35], scale: 0.58, rotY: 0.35, flower: 0.78, dark: true },
      { pos: [2.05, 0.025, -3.55], scale: 0.72, rotY: 2.8, flower: 0, dark: false },

      // Home -> About transition & About clearing
      { pos: [-2.8, 0.025, -8.5], scale: 0.96, rotY: 1.4, flower: 0, dark: false },
      { pos: [-1.95, 0.025, -9.8], scale: 0.55, rotY: -0.5, flower: 0.85, dark: true },
      { pos: [2.9, 0.025, -15.5], scale: 1.08, rotY: 0.9, flower: 0.92, dark: false },
      { pos: [3.6, 0.025, -17.0], scale: 0.64, rotY: 3.0, flower: 0, dark: true },
      { pos: [-2.5, 0.025, -20.5], scale: 0.84, rotY: -2.1, flower: 0, dark: false },

      // Skills clearing
      { pos: [2.5, 0.025, -28.0], scale: 0.98, rotY: 0.4, flower: 0, dark: false },
      { pos: [-2.9, 0.025, -33.8], scale: 1.05, rotY: 2.2, flower: 0.9, dark: false },
      { pos: [-2.1, 0.025, -35.2], scale: 0.58, rotY: -0.9, flower: 0, dark: true },
      { pos: [3.1, 0.025, -39.5], scale: 0.75, rotY: 1.7, flower: 0, dark: true },

      // Projects deep pool
      { pos: [-2.6, 0.025, -47.5], scale: 0.92, rotY: -1.6, flower: 0, dark: false },
      { pos: [2.75, 0.025, -52.5], scale: 1.02, rotY: 0.8, flower: 0.88, dark: false },
      { pos: [3.4, 0.025, -54.0], scale: 0.56, rotY: 2.6, flower: 0, dark: true },
      { pos: [-2.9, 0.025, -58.8], scale: 0.80, rotY: 0.2, flower: 0, dark: true },

      // Experience clearing
      { pos: [2.6, 0.025, -67.0], scale: 0.95, rotY: -2.3, flower: 0, dark: false },
      { pos: [-2.4, 0.025, -71.5], scale: 1.04, rotY: 1.1, flower: 0.92, dark: false },
      { pos: [-3.2, 0.025, -73.0], scale: 0.62, rotY: -0.4, flower: 0, dark: true },

      // Contact edge
      { pos: [2.45, 0.025, -81.5], scale: 0.98, rotY: 0.55, flower: 0.95, dark: false },
      { pos: [3.2, 0.025, -83.0], scale: 0.58, rotY: 2.4, flower: 0, dark: true },
      { pos: [-2.35, 0.025, -85.5], scale: 0.88, rotY: -1.1, flower: 0, dark: false },
    ],
    []
  );

  const visiblePads = isMobile ? pads.filter((_, i) => i % 2 === 0 || pads[i].flower > 0) : pads;

  useFrame((state) => {
    if (prefersReducedMotion) return;
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < padRefs.current.length; i++) {
      const grp = padRefs.current[i];
      const cfg = visiblePads[i];
      if (!grp || !cfg) continue;

      const waveY = sampleWaterWaveHeight(cfg.pos[0], cfg.pos[2], t, 1.0);
      grp.position.y = 0.028 + waveY;
      grp.rotation.x = Math.sin(t * 0.75 + i * 1.1) * 0.022;
      grp.rotation.z = Math.cos(t * 0.68 + i * 0.9) * 0.022;
      grp.rotation.y = cfg.rotY + Math.sin(t * 0.22 + i) * 0.04;
    }
  });

  return (
    <group ref={floatingGroupRef}>
      {visiblePads.map((pad, idx) => (
        <group
          key={idx}
          ref={(el) => (padRefs.current[idx] = el)}
          position={pad.pos}
          rotation={[0, pad.rotY, 0]}
          scale={pad.scale}
        >
          <mesh
            geometry={padGeo}
            material={pad.dark ? darkPadMat : padMat}
            castShadow={!isMobile}
            receiveShadow
          />
          {pad.flower > 0 && (
            <WaterLilyFlower
              petalGeo={petalGeo}
              outerMat={outerPetalMat}
              innerMat={innerPetalMat}
              stamenMat={stamenMat}
              scale={pad.flower}
            />
          )}
        </group>
      ))}
    </group>
  );
}

/**
 * Subtle underwater river stones & swaying aquatic pondweed along the pond bed.
 */
export function UnderwaterFlora({ isMobile, prefersReducedMotion }) {
  const weedMatRef = useRef();

  const { stoneGeo, stoneMat, weedGeo, weedMat } = useMemo(() => {
    const sGeo = new THREE.IcosahedronGeometry(1, 1);
    const pos = sGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const wobble = 1.0 + 0.14 * Math.sin(vx * 3.1 + vz * 2.7);
      pos.setXYZ(i, vx * wobble, vy * 0.45 * wobble, vz * 0.85 * wobble);
    }
    sGeo.computeVertexNormals();

    const sMat = new THREE.MeshStandardMaterial({
      color: '#192E26',
      roughness: 0.88,
      metalness: 0.05,
    });

    // Tapered underwater pondweed frond
    const wGeo = new THREE.PlaneGeometry(0.24, 1.85, 1, 8);
    wGeo.translate(0, 0.925, 0);
    const wPos = wGeo.attributes.position;
    for (let i = 0; i < wPos.count; i++) {
      const yNorm = wPos.getY(i) / 1.85;
      const taper = Math.sin(yNorm * Math.PI) * (1.0 - yNorm * 0.45);
      wPos.setX(i, wPos.getX(i) * (0.35 + taper * 0.85));
    }
    wGeo.computeVertexNormals();

    const wMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying float vY;
        void main() {
          vec3 p = position;
          float hFrac = clamp(p.y / 1.85, 0.0, 1.0);
          vY = hFrac;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          float sway = sin(uTime * 0.95 + wp.z * 0.4 + wp.x * 0.5) * 0.24 * pow(hFrac, 1.5);
          float swayZ = cos(uTime * 0.72 + wp.x * 0.6) * 0.14 * pow(hFrac, 1.5);
          wp.x += sway;
          wp.z += swayZ;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vY;
        void main() {
          vec3 baseCol = vec3(0.03, 0.12, 0.08);
          vec3 tipCol  = vec3(0.10, 0.30, 0.19);
          vec3 col = mix(baseCol, tipCol, vY);
          gl_FragColor = vec4(col, 0.88);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    return { stoneGeo: sGeo, stoneMat: sMat, weedGeo: wGeo, weedMat: wMat };
  }, []);

  useEffect(() => {
    weedMatRef.current = weedMat;
    return () => {
      stoneGeo.dispose();
      stoneMat.dispose();
      weedGeo.dispose();
      weedMat.dispose();
    };
  }, [stoneGeo, stoneMat, weedGeo, weedMat]);

  useFrame((state) => {
    if (weedMatRef.current && !prefersReducedMotion) {
      weedMatRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  const stones = useMemo(
    () => [
      { pos: [-2.6, -3.42, -1.2], scale: [0.85, 0.7, 0.7], rot: 0.4 },
      { pos: [-1.9, -3.46, -1.8], scale: [0.55, 0.5, 0.55], rot: 1.2 },
      { pos: [2.7, -3.42, -3.4], scale: [0.95, 0.75, 0.85], rot: 2.1 },
      { pos: [-2.8, -3.44, -14.2], scale: [0.9, 0.7, 0.8], rot: 0.9 },
      { pos: [2.4, -3.45, -24.5], scale: [0.75, 0.65, 0.7], rot: 1.7 },
      { pos: [-2.5, -3.42, -37.0], scale: [1.05, 0.8, 0.9], rot: 2.5 },
      { pos: [2.6, -3.44, -49.5], scale: [0.85, 0.7, 0.75], rot: 0.6 },
      { pos: [-2.7, -3.44, -63.0], scale: [0.9, 0.75, 0.85], rot: 1.9 },
      { pos: [2.3, -3.43, -76.5], scale: [0.8, 0.65, 0.75], rot: 2.8 },
    ],
    []
  );

  const weeds = useMemo(
    () => [
      { pos: [-2.5, -3.6, -1.4], rotY: 0.2, scale: 1.0 },
      { pos: [-2.2, -3.6, -1.7], rotY: 1.1, scale: 0.82 },
      { pos: [2.6, -3.6, -3.2], rotY: 0.7, scale: 0.95 },
      { pos: [-2.7, -3.6, -14.0], rotY: 1.6, scale: 1.05 },
      { pos: [2.5, -3.6, -24.2], rotY: 0.4, scale: 0.9 },
      { pos: [-2.4, -3.6, -36.8], rotY: 2.1, scale: 1.0 },
      { pos: [2.7, -3.6, -49.2], rotY: 1.3, scale: 0.92 },
      { pos: [-2.6, -3.6, -62.8], rotY: 0.8, scale: 1.02 },
      { pos: [2.4, -3.6, -76.2], rotY: 1.9, scale: 0.95 },
    ],
    []
  );

  const visibleWeeds = isMobile ? weeds.filter((_, i) => i % 2 === 0) : weeds;

  return (
    <group>
      {stones.map((s, idx) => (
        <mesh
          key={`st-${idx}`}
          geometry={stoneGeo}
          material={stoneMat}
          position={s.pos}
          scale={s.scale}
          rotation={[0, s.rot, 0]}
          receiveShadow
        />
      ))}
      {visibleWeeds.map((w, idx) => (
        <mesh
          key={`wd-${idx}`}
          geometry={weedGeo}
          material={weedMat}
          position={w.pos}
          rotation={[0, w.rotY, 0]}
          scale={w.scale}
        />
      ))}
    </group>
  );
}
