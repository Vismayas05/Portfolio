import * as THREE from 'three';

/**
 * Shared 3D underwater pond journey curves.
 * Synchronizes the camera and the orange veil fish across all 6 portfolio sections
 * so the fish visibly weaves and passes smoothly through each section's clear water:
 *   0.00 — Hero (Bright sunlit crystal-clear aqua)
 *   0.20 — About Me (Open turquoise-sapphire clearing)
 *   0.40 — Skills (Calm mid-water sapphire currents)
 *   0.60 — Projects (Deep sapphire basin)
 *   0.80 — Experience & Education (Mid-water ascent)
 *   1.00 — Contact (Bright sunlit water surface finale)
 */

export const GUPPY_CURVE = new THREE.CatmullRomCurve3(
  [
    // 0.00 Hero: Right sunlit clear water
    new THREE.Vector3(1.65, 0.35, 2.35),
    // Transition Hero -> About: sweeps dramatically across center-left
    new THREE.Vector3(-1.35, 0.85, -5.8),
    // 0.20 About Me: glides cleanly in upper-center open water clearing
    new THREE.Vector3(0.25, 1.35, -15.2),
    // Transition About -> Skills: sweeps across to right
    new THREE.Vector3(2.05, -0.15, -25.0),
    // 0.40 Skills: passes diagonally across mid-water
    new THREE.Vector3(-1.65, -0.45, -34.8),
    // Transition Skills -> Projects: dives smoothly across center
    new THREE.Vector3(1.75, -1.25, -45.0),
    // 0.60 Projects: passes across deep sapphire basin clearing
    new THREE.Vector3(-1.25, -1.35, -55.0),
    // Transition Projects -> Experience: ascends diagonally right
    new THREE.Vector3(1.95, -0.55, -64.5),
    // 0.80 Experience & Education: glides across upper mid-water
    new THREE.Vector3(-1.15, 0.35, -73.8),
    // Transition Experience -> Contact: rises toward sunlit surface
    new THREE.Vector3(1.45, 1.15, -82.5),
    // 1.00 Contact: graceful glide near bright sunlit water surface
    new THREE.Vector3(0.75, 1.75, -90.2),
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
    new THREE.Vector3(-0.20, 0.45, -0.5),
    // 0.20 About
    new THREE.Vector3(0.05, 0.35, -9.8),
    // Mid About -> Skills
    new THREE.Vector3(0.25, -0.25, -19.8),
    // 0.40 Skills
    new THREE.Vector3(-0.20, -0.60, -29.2),
    // Mid Skills -> Projects
    new THREE.Vector3(0.20, -1.20, -39.2),
    // 0.60 Projects
    new THREE.Vector3(-0.15, -1.55, -49.2),
    // Mid Projects -> Experience
    new THREE.Vector3(0.20, -0.95, -58.8),
    // 0.80 Experience
    new THREE.Vector3(-0.15, -0.20, -68.2),
    // Mid Experience -> Contact
    new THREE.Vector3(0.15, 0.50, -77.0),
    // 1.00 Contact
    new THREE.Vector3(0.0, 0.90, -84.2),
  ],
  false,
  'catmullrom',
  0.5
);

export const CAMERA_LOOK_CURVE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0.35, 0.35, -1.0),
    new THREE.Vector3(-0.35, 0.45, -10.5),
    new THREE.Vector3(0.10, 0.65, -19.5),
    new THREE.Vector3(0.45, -0.45, -30.0),
    new THREE.Vector3(-0.35, -0.75, -40.0),
    new THREE.Vector3(0.35, -1.45, -50.5),
    new THREE.Vector3(-0.30, -1.65, -60.0),
    new THREE.Vector3(0.35, -0.75, -69.5),
    new THREE.Vector3(-0.25, 0.15, -78.5),
    new THREE.Vector3(0.30, 0.95, -86.5),
    new THREE.Vector3(0.25, 1.85, -94.0),
  ],
  false,
  'catmullrom',
  0.5
);

/**
 * Depth palette keyframes interpolated by scroll progress [0..1]
 */
export const POND_DEPTH_COLORS = [
  { t: 0.0, bg: new THREE.Color('#09325A'), fog: new THREE.Color('#0B3D6B'), sun: 1.50 },
  { t: 0.25, bg: new THREE.Color('#072B50'), fog: new THREE.Color('#093561'), sun: 1.25 },
  { t: 0.55, bg: new THREE.Color('#051E3D'), fog: new THREE.Color('#07264A'), sun: 0.92 },
  { t: 0.80, bg: new THREE.Color('#082C52'), fog: new THREE.Color('#0A3663'), sun: 1.22 },
  { t: 1.0, bg: new THREE.Color('#0C4170'), fog: new THREE.Color('#115085'), sun: 1.68 },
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
