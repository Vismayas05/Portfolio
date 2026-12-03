import * as THREE from 'three';

/**
 * Shared 3D underwater pond journey curves.
 * Synchronizes the camera and the orange guppy across all 6 portfolio destinations:
 *   0.00 — Hero (Bright sunlit crystal-clear aqua)
 *   0.20 — About Me (Open turquoise-sapphire clearing)
 *   0.40 — Skills (Calm mid-water sapphire currents)
 *   0.60 — Projects (Deep sapphire basin)
 *   0.80 — Experience & Education (Mid-water ascent)
 *   1.00 — Contact (Bright sunlit water surface finale)
 */

export const GUPPY_CURVE = new THREE.CatmullRomCurve3(
  [
    // 0.00 Hero: Prominent three-quarter profile in crystal-clear aqua
    new THREE.Vector3(1.55, 0.45, 2.35),
    new THREE.Vector3(0.45, 0.25, -4.8),
    // 0.20 About Me
    new THREE.Vector3(-1.55, -0.15, -16.5),
    new THREE.Vector3(-0.35, -0.55, -26.5),
    // 0.40 Skills
    new THREE.Vector3(1.75, -0.95, -36.0),
    new THREE.Vector3(0.25, -1.65, -46.5),
    // 0.60 Projects (Deeper sapphire area)
    new THREE.Vector3(-1.65, -2.15, -56.5),
    new THREE.Vector3(-0.20, -1.55, -66.0),
    // 0.80 Experience & Education
    new THREE.Vector3(1.65, -0.65, -75.0),
    new THREE.Vector3(0.75, 0.45, -83.5),
    // 1.00 Contact (Ascending toward bright sunlit water surface)
    new THREE.Vector3(1.15, 1.55, -91.5),
  ],
  false,
  'catmullrom',
  0.5
);

export const CAMERA_CURVE = new THREE.CatmullRomCurve3(
  [
    // 0.00 Hero
    new THREE.Vector3(0.0, 0.65, 8.2),
    // Mid Hero -> About
    new THREE.Vector3(0.15, 0.35, -1.5),
    // 0.20 About
    new THREE.Vector3(-0.25, 0.10, -10.0),
    // Mid About -> Skills
    new THREE.Vector3(0.10, -0.35, -20.5),
    // 0.40 Skills
    new THREE.Vector3(0.35, -0.70, -29.5),
    // Mid Skills -> Projects
    new THREE.Vector3(-0.15, -1.35, -39.5),
    // 0.60 Projects
    new THREE.Vector3(-0.20, -1.75, -49.5),
    // Mid Projects -> Experience
    new THREE.Vector3(0.15, -1.10, -59.0),
    // 0.80 Experience
    new THREE.Vector3(0.25, -0.35, -68.5),
    // Mid Experience -> Contact
    new THREE.Vector3(0.05, 0.35, -77.5),
    // 1.00 Contact
    new THREE.Vector3(0.0, 0.85, -84.5),
  ],
  false,
  'catmullrom',
  0.5
);

export const CAMERA_LOOK_CURVE = new THREE.CatmullRomCurve3(
  [
    // Hero look slightly forward & center-right toward sunlit water & guppy
    new THREE.Vector3(0.35, 0.35, -1.0),
    new THREE.Vector3(-0.35, 0.05, -12.0),
    new THREE.Vector3(-0.45, -0.15, -21.0),
    new THREE.Vector3(0.35, -0.65, -31.0),
    new THREE.Vector3(0.45, -0.95, -41.0),
    new THREE.Vector3(-0.40, -1.65, -51.0),
    new THREE.Vector3(-0.45, -1.95, -60.5),
    new THREE.Vector3(0.35, -0.95, -70.0),
    new THREE.Vector3(0.45, -0.45, -79.0),
    new THREE.Vector3(0.25, 0.75, -87.0),
    // Contact look upward toward bright water surface
    new THREE.Vector3(0.35, 1.85, -94.0),
  ],
  false,
  'catmullrom',
  0.5
);

/**
 * Depth palette keyframes interpolated by scroll progress [0..1]
 */
export const POND_DEPTH_COLORS = [
  { t: 0.0, bg: new THREE.Color('#09325A'), fog: new THREE.Color('#0B3D6B'), sun: 1.50 }, // Hero: luminous sapphire-aqua
  { t: 0.25, bg: new THREE.Color('#072B50'), fog: new THREE.Color('#093561'), sun: 1.25 }, // About: clear turquoise-sapphire
  { t: 0.55, bg: new THREE.Color('#051E3D'), fog: new THREE.Color('#07264A'), sun: 0.92 }, // Projects: deep sapphire basin
  { t: 0.80, bg: new THREE.Color('#082C52'), fog: new THREE.Color('#0A3663'), sun: 1.22 }, // Experience: rising clear water
  { t: 1.0, bg: new THREE.Color('#0C4170'), fog: new THREE.Color('#115085'), sun: 1.68 }, // Contact: bright sunlit surface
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
