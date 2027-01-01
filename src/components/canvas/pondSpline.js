import * as THREE from 'three';

/**
 * Shared 3D Living Koi Pond curves.
 * Camera looks downward into the emerald pond (~48-55 deg pitch) and glides
 * smoothly across different clearings of the pond as the user scrolls through
 * the 6 portfolio sections:
 *   0.00 — Home (Sunlit lily-pad clearing)
 *   0.20 — About Me (Lotus blossom alcove)
 *   0.40 — Skills (Emerald caustic drift)
 *   0.60 — Projects (Deep forest pool)
 *   0.80 — Experience (Swaying pondweed & river stones)
 *   1.00 — Contact (Golden-lit tranquil pond edge)
 */

export const CAMERA_CURVE = new THREE.CatmullRomCurve3(
  [
    // 0.00 Home
    new THREE.Vector3(0.0, 6.7, 5.2),
    // Transition Home -> About
    new THREE.Vector3(-0.35, 6.5, -4.5),
    // 0.20 About Me
    new THREE.Vector3(0.25, 6.4, -14.0),
    // Transition About -> Skills
    new THREE.Vector3(0.55, 6.8, -23.5),
    // 0.40 Skills
    new THREE.Vector3(-0.25, 7.1, -33.0),
    // Transition Skills -> Projects
    new THREE.Vector3(0.30, 7.3, -42.5),
    // 0.60 Projects
    new THREE.Vector3(-0.20, 7.0, -52.0),
    // Transition Projects -> Experience
    new THREE.Vector3(0.35, 6.7, -61.5),
    // 0.80 Experience
    new THREE.Vector3(-0.15, 6.5, -71.0),
    // 1.00 Contact
    new THREE.Vector3(0.0, 6.6, -80.0),
  ],
  false,
  'catmullrom',
  0.5
);

export const CAMERA_LOOK_CURVE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0.15, -0.5, -1.6),
    new THREE.Vector3(-0.20, -0.5, -11.3),
    new THREE.Vector3(0.15, -0.6, -20.8),
    new THREE.Vector3(0.35, -0.7, -30.5),
    new THREE.Vector3(-0.15, -0.8, -40.0),
    new THREE.Vector3(0.20, -0.9, -49.5),
    new THREE.Vector3(-0.10, -0.8, -59.0),
    new THREE.Vector3(0.20, -0.6, -68.5),
    new THREE.Vector3(-0.10, -0.5, -78.0),
    new THREE.Vector3(0.05, -0.4, -87.0),
  ],
  false,
  'catmullrom',
  0.5
);

/**
 * Primary hero koi curve weaving visibly across every section's pond clearing
 */
export const KOI_PRIMARY_CURVE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(1.15, -0.95, -0.5),
    new THREE.Vector3(-1.35, -1.05, -8.8),
    new THREE.Vector3(1.25, -0.90, -18.5),
    new THREE.Vector3(-1.45, -1.15, -28.0),
    new THREE.Vector3(1.30, -1.25, -37.8),
    new THREE.Vector3(-1.20, -1.30, -47.5),
    new THREE.Vector3(1.35, -1.15, -57.0),
    new THREE.Vector3(-1.25, -1.00, -66.8),
    new THREE.Vector3(1.10, -0.92, -76.5),
    new THREE.Vector3(0.45, -0.88, -85.8),
  ],
  false,
  'catmullrom',
  0.5
);

/**
 * Depth atmosphere keyframes interpolated by scroll progress [0..1]
 */
export const POND_DEPTH_COLORS = [
  { t: 0.0, bg: new THREE.Color('#061E16'), fog: new THREE.Color('#07231A'), sun: 1.25 },
  { t: 0.25, bg: new THREE.Color('#051A13'), fog: new THREE.Color('#062017'), sun: 1.15 },
  { t: 0.55, bg: new THREE.Color('#04150F'), fog: new THREE.Color('#051A13'), sun: 0.98 },
  { t: 0.80, bg: new THREE.Color('#051B14'), fog: new THREE.Color('#062118'), sun: 1.12 },
  { t: 1.0, bg: new THREE.Color('#072219'), fog: new THREE.Color('#08271D'), sun: 1.28 },
];

export function sampleDepthAtmosphere(progress, outBg, outFog) {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < POND_DEPTH_COLORS.length - 1; i++) {
    const a = POND_DEPTH_COLORS[i];
    const b = POND_DEPTH_COLORS[i + 1];
    if (p >= a.t && p <= b.t) {
      const k = (p - a.t) / (b.t - a.t);
      const s = k * k * (3 - 2 * k);
      outBg.copy(a.bg).lerp(b.bg, s);
      outFog.copy(a.fog).lerp(b.fog, s);
      return THREE.MathUtils.lerp(a.sun, b.sun, s);
    }
  }
  const last = POND_DEPTH_COLORS[POND_DEPTH_COLORS.length - 1];
  outBg.copy(last.bg);
  outFog.copy(last.fog);
  return last.sun;
}

/**
 * Shared JS wave height helper so floating lily pads bob in sync with water swells.
 */
export function sampleWaterWaveHeight(worldX, worldZ, time, waveIntensity = 1.0) {
  const w1 = Math.sin(worldX * 0.45 + time * 0.85) * Math.cos(worldZ * 0.38 + time * 0.65) * 0.022;
  const w2 = Math.sin(worldX * 0.82 - worldZ * 0.64 + time * 1.15) * 0.011;
  return (w1 + w2) * waveIntensity;
}
