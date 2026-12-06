import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Polyfill FileReader for Node binary GLTFExporter
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((ab) => {
        this.result = ab;
        if (this.onloadend) this.onloadend();
        if (this.onload) this.onload({ target: this });
      });
    }
  };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic multi-octave pseudo-noise for natural organic serrated fin edges & pleats
 */
function rayNoise(a) {
  return (
    Math.sin(a * 19.0) * 0.45 +
    Math.sin(a * 41.0 + 1.3) * 0.30 +
    Math.cos(a * 73.0 + 2.7) * 0.25
  );
}

/**
 * 1. Sculpted All-Orange Scaled Body (Matching Reference Betta / Halfmoon Silhouette)
 * Snout at z = +0.78, caudal peduncle at z = -0.62
 */
function createHalfmoonBodyGeometry() {
  const lenSegs = 96;
  const radSegs = 44;

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const zStart = 0.78;
  const zEnd = -0.62;
  const totalLen = zStart - zEnd;

  const cDorsal = new THREE.Color('#D95005');   // Deep burnt tangerine ridge
  const cFlank = new THREE.Color('#F57914');    // Rich luminous tangerine orange
  const cHighlight = new THREE.Color('#FFA947'); // Warm golden scale highlight
  const cLower = new THREE.Color('#C44406');    // Rich burnt copper belly (all orange, no white!)
  const cLip = new THREE.Color('#E8B48E');      // Pale warm peach mouth lip

  for (let i = 0; i <= lenSegs; i++) {
    const u = i / lenSegs; // 0 = snout/mouth, 1 = peduncle
    const z = zStart - u * totalLen;

    // Muscular, slightly deeper Betta torso tapering cleanly to broad peduncle
    const snoutProfile = Math.pow(Math.sin(Math.min(1, u / 0.32) * (Math.PI / 2)), 0.68);
    const bodyTaper = 1.0 - smoothstep(0.28, 0.98, u) * 0.56;

    const halfH = (0.285 * snoutProfile * bodyTaper) + 0.024 * (1 - u);
    const halfW = (0.168 * snoutProfile * (1.0 - smoothstep(0.22, 0.96, u) * 0.72)) + 0.012 * (1 - u);

    // Subtle upward cranial profile & characteristic upturned lower mouth
    const centerY =
      0.025 * Math.sin(u * Math.PI) +
      (u < 0.14 ? (0.14 - u) * 0.22 : 0);

    for (let j = 0; j <= radSegs; j++) {
      const v = j / radSegs;
      const theta = v * Math.PI * 2; // 0 = dorsal, PI = ventral
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Sculpted physical diamond scale relief on mid-torso
      const scaleRelief =
        smoothstep(0.18, 0.34, u) *
        (1.0 - smoothstep(0.85, 1.0, u)) *
        Math.sin(u * 68.0 + (j % 2) * 1.5) *
        Math.cos(theta * 18.0) *
        0.0065;

      const x = sinT * (halfW + scaleRelief);
      const y = centerY + cosT * (halfH + scaleRelief * 0.5);

      positions.push(x, y, z);
      uvs.push(u, v);

      // All-orange textured scale shading
      const verticalMix = (cosT + 1) * 0.5;
      const vertColor = new THREE.Color()
        .copy(cLower)
        .lerp(cFlank, smoothstep(0.15, 0.60, verticalMix));
      vertColor.lerp(cDorsal, smoothstep(0.68, 1.0, verticalMix));

      // Scale glint contrast (darker scale pocket vs bright golden scale center)
      const scaleShade =
        0.86 +
        0.22 * (Math.sin(u * 68.0 + (j % 2) * 1.5) * Math.cos(theta * 18.0));
      vertColor.multiplyScalar(scaleShade);

      // Subtle warm champagne crown highlight on head & upper flank
      const crownGlow = Math.exp(-Math.pow((u - 0.16) * 5.0, 2)) * smoothstep(0.2, 0.9, cosT);
      vertColor.lerp(cHighlight, crownGlow * 0.45);

      // Pale apricot lower lip at snout tip
      if (u < 0.045 && cosT < 0.35) {
        vertColor.lerp(cLip, (1.0 - u / 0.045) * 0.85);
      }

      colors.push(vertColor.r, vertColor.g, vertColor.b);
    }
  }

  for (let i = 0; i < lenSegs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * (radSegs + 1) + j;
      const b = (i + 1) * (radSegs + 1) + j;
      const c = (i + 1) * (radSegs + 1) + (j + 1);
      const d = i * (radSegs + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * 2. Giant Halfmoon Caudal Rosetail Veil (200-degree pleated radial fan with serrated luminous edge)
 */
function createHalfmoonTailGeometry() {
  const segR = 54;   // radial root -> feathered edge
  const segA = 96;   // angular sweep across huge halfmoon arc

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cRoot = new THREE.Color('#A82E00');    // Deep burnt orange near peduncle
  const cMid = new THREE.Color('#F26C0A');     // Rich tangerine silk
  const cCrest = new THREE.Color('#FF9F38');   // Glowing amber pleat crests
  const cRim = new THREE.Color('#FFE2A8');     // Pale sunlit gold serrated tips

  const maxAngle = Math.PI * 0.56; // 200-degree full halfmoon fan sweep

  for (let i = 0; i <= segR; i++) {
    const rNorm = i / segR; // 0 = attached to peduncle, 1 = outer feathered perimeter

    for (let j = 0; j <= segA; j++) {
      const aNorm = j / segA; // 0 -> 1
      const alpha = (aNorm * 2 - 1) * maxAngle; // -100deg to +100deg

      // Serrated irregular feathered petal edge matching reference image
      const feather = rayNoise(aNorm * Math.PI * 2.0) * 0.13 * smoothstep(0.55, 1.0, rNorm);
      const baseRadius = 0.12 + Math.pow(rNorm, 0.88) * 1.48 + feather;

      // Peduncle anchor offset: spreads smoothly vertically along peduncle at root
      const rootSpreadY = (aNorm * 2 - 1) * 0.11 * (1 - rNorm);
      const y = Math.sin(alpha) * baseRadius + rootSpreadY;
      const z = -0.58 - Math.cos(alpha) * (baseRadius - 0.08);

      // Deep realistic 3D silk pleats & secondary rose-tail folds!
      const pleat1 = Math.sin(aNorm * Math.PI * 22.0) * 0.065 * smoothstep(0.08, 0.85, rNorm);
      const pleat2 = Math.cos(aNorm * Math.PI * 46.0 + rNorm * 4.0) * 0.022 * smoothstep(0.15, 0.95, rNorm);
      const camber = Math.sin(rNorm * Math.PI) * 0.06 * Math.sin(alpha * 1.5);
      const x = pleat1 + pleat2 + camber;

      positions.push(x, y, z);
      uvs.push(rNorm, aNorm);

      // Color gradient + dark velvet trough shadows vs golden pleat crests
      const pleatCrest = 0.5 + 0.5 * Math.sin(aNorm * Math.PI * 22.0);
      const fineRay = 0.85 + 0.22 * Math.sin(aNorm * Math.PI * 78.0);

      const col = new THREE.Color().copy(cRoot).lerp(cMid, smoothstep(0.05, 0.50, rNorm));
      col.lerp(cCrest, pleatCrest * smoothstep(0.25, 0.85, rNorm) * 0.72);
      col.lerp(cRim, smoothstep(0.86, 1.0, rNorm) * 0.85);

      // Shadow trough contrast
      const troughShade = 0.68 + 0.40 * pleatCrest;
      col.multiplyScalar(troughShade * fineRay);

      colors.push(col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < segR; i++) {
    for (let j = 0; j < segA; j++) {
      const a = i * (segA + 1) + j;
      const b = (i + 1) * (segA + 1) + j;
      const c = (i + 1) * (segA + 1) + (j + 1);
      const d = i * (segA + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * 3. Sweeping Voluminous Dorsal Crown Veil (Curls majestically up & back over the spine)
 */
function createDorsalVeilGeometry() {
  const segU = 36;
  const segV = 48;

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cRoot = new THREE.Color('#B53600');
  const cMid = new THREE.Color('#F57510');
  const cRim = new THREE.Color('#FFDF9E');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU; // 0 = dorsal spine root, 1 = billowing upper edge
    for (let j = 0; j <= segV; j++) {
      const v = j / segV; // 0 = front leading edge, 1 = rear overlapping tail

      const zRoot = 0.14 - v * 0.68;
      const yRoot = 0.23 - v * 0.09;

      // Sweeping tall fan arc
      const feather = rayNoise(v * Math.PI * 2.4) * 0.08 * smoothstep(0.6, 1.0, u);
      const span = u * (0.88 + Math.sin(v * Math.PI * 0.85) * 0.36) + feather;

      const angle = -0.35 + v * 1.45; // sweeps slightly forward at front, curves back over tail
      const y = yRoot + Math.cos(angle * 0.55) * span;
      const z = zRoot - Math.sin(angle * 0.85) * span * 0.85;

      // 3D pleated silk waves
      const x =
        Math.sin(v * Math.PI * 12.0) * 0.045 * smoothstep(0.1, 0.9, u) +
        Math.sin(u * Math.PI) * 0.04;

      positions.push(x, y, z);
      uvs.push(u, v);

      const pleat = 0.5 + 0.5 * Math.sin(v * Math.PI * 12.0);
      const col = new THREE.Color().copy(cRoot).lerp(cMid, smoothstep(0.08, 0.6, u));
      col.lerp(cRim, smoothstep(0.84, 1.0, u) * 0.82);
      col.multiplyScalar(0.76 + 0.32 * pleat);

      colors.push(col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j;
      const b = (i + 1) * (segV + 1) + j;
      const c = (i + 1) * (segV + 1) + (j + 1);
      const d = i * (segV + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * 4. Flowing Broad Lower Anal Veil Curtain (Extends beneath torso into lower caudal fan)
 */
function createAnalVeilGeometry() {
  const segU = 34;
  const segV = 48;

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cRoot = new THREE.Color('#9E2A00');
  const cMid = new THREE.Color('#EC690A');
  const cRim = new THREE.Color('#FFD994');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;

      const zRoot = 0.08 - v * 0.66;
      const yRoot = -0.18 + v * 0.05;

      const feather = rayNoise(v * Math.PI * 2.6 + 1.1) * 0.085 * smoothstep(0.6, 1.0, u);
      const span = u * (0.94 + Math.sin(v * Math.PI * 0.9) * 0.34) + feather;

      const sweepAngle = 0.25 + v * 1.25;
      const y = yRoot - Math.cos(sweepAngle * 0.5) * span;
      const z = zRoot - Math.sin(sweepAngle * 0.85) * span * 0.72;

      const x =
        Math.cos(v * Math.PI * 14.0) * 0.05 * smoothstep(0.1, 0.9, u) -
        Math.sin(u * Math.PI) * 0.035;

      positions.push(x, y, z);
      uvs.push(u, v);

      const pleat = 0.5 + 0.5 * Math.cos(v * Math.PI * 14.0);
      const col = new THREE.Color().copy(cRoot).lerp(cMid, smoothstep(0.08, 0.62, u));
      col.lerp(cRim, smoothstep(0.85, 1.0, u) * 0.85);
      col.multiplyScalar(0.72 + 0.36 * pleat);

      colors.push(col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j;
      const b = (i + 1) * (segV + 1) + j;
      const c = (i + 1) * (segV + 1) + (j + 1);
      const d = i * (segV + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * 5. Graceful Long Ventral Ribbon Fins (Signature twin flowing Betta chest ribbons)
 */
function createVentralRibbonGeometry(side = 1) {
  const segU = 22;
  const segV = 12;
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cBase = new THREE.Color('#D64804');
  const cTip = new THREE.Color('#FFE0A3');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU; // 0 = throat anchor, 1 = sweeping long ribbon tip
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      const wCentered = v * 2 - 1;

      const width = (0.04 + Math.sin(u * Math.PI * 0.85) * 0.11) * (1 - Math.pow(u, 2.2) * 0.85);
      const y = -0.18 - u * 0.78;
      const z = 0.25 - Math.pow(u, 1.3) * 0.42 + wCentered * width;
      const x = side * (0.045 + Math.sin(u * Math.PI) * 0.08 + wCentered * 0.015);

      positions.push(x, y, z);
      uvs.push(u, v);

      const col = new THREE.Color().copy(cBase).lerp(cTip, smoothstep(0.45, 1.0, u));
      colors.push(col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j;
      const b = (i + 1) * (segV + 1) + j;
      const c = (i + 1) * (segV + 1) + (j + 1);
      const d = i * (segV + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * 6. Translucent Fluttering Pectoral Fan Fin
 */
function createPectoralFinGeometry(side = 1) {
  const segU = 18;
  const segV = 18;
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cBase = new THREE.Color('#F27816');
  const cTip = new THREE.Color('#FFE4B3');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      const vCentered = v * 2 - 1;

      const feather = Math.sin(v * Math.PI * 14) * 0.015 * smoothstep(0.6, 1.0, u);
      const span = u * 0.34 + feather;
      const x = side * span;
      const z = -u * 0.22 - v * 0.12 * (0.25 + u * 0.75);
      const y = vCentered * (0.045 + Math.pow(u, 0.75) * 0.16) - u * 0.04;

      positions.push(x, y, z);
      uvs.push(u, v);

      const col = new THREE.Color().copy(cBase).lerp(cTip, smoothstep(0.5, 1.0, u));
      col.multiplyScalar(0.9 + 0.12 * Math.sin(v * Math.PI * 16));
      colors.push(col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j;
      const b = (i + 1) * (segV + 1) + j;
      const c = (i + 1) * (segV + 1) + (j + 1);
      const d = i * (segV + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

async function main() {
  const scene = new THREE.Scene();
  const root = new THREE.Group();
  root.name = 'OrangeGuppy';

  const bodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.24,
    metalness: 0.16,
  });

  const veilMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.34,
    metalness: 0.06,
    transparent: true,
    opacity: 0.90,
    side: THREE.DoubleSide,
  });

  const pecMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.36,
    metalness: 0.05,
    transparent: true,
    opacity: 0.68,
    side: THREE.DoubleSide,
  });

  const bodyMesh = new THREE.Mesh(createHalfmoonBodyGeometry(), bodyMat);
  bodyMesh.name = 'GuppyBody';
  root.add(bodyMesh);

  const tailMesh = new THREE.Mesh(createHalfmoonTailGeometry(), veilMat);
  tailMesh.name = 'GuppyTailFin';
  root.add(tailMesh);

  const dorsalMesh = new THREE.Mesh(createDorsalVeilGeometry(), veilMat);
  dorsalMesh.name = 'GuppyDorsalFin';
  root.add(dorsalMesh);

  const analMesh = new THREE.Mesh(createAnalVeilGeometry(), veilMat);
  analMesh.name = 'GuppyAnalFin';
  root.add(analMesh);

  const ventralL = new THREE.Mesh(createVentralRibbonGeometry(1), veilMat);
  ventralL.name = 'GuppyVentralL';
  root.add(ventralL);

  const ventralR = new THREE.Mesh(createVentralRibbonGeometry(-1), veilMat);
  ventralR.name = 'GuppyVentralR';
  root.add(ventralR);

  const pecL = new THREE.Mesh(createPectoralFinGeometry(1), pecMat);
  pecL.name = 'GuppyPectoralL';
  pecL.position.set(0.135, -0.05, 0.26);
  root.add(pecL);

  const pecR = new THREE.Mesh(createPectoralFinGeometry(-1), pecMat);
  pecR.name = 'GuppyPectoralR';
  pecR.position.set(-0.135, -0.05, 0.26);
  root.add(pecR);

  // Expressive Eyes (baked cleanly at head position z = 0.54)
  const pupilMat = new THREE.MeshStandardMaterial({ color: '#050507', roughness: 0.03, metalness: 0.3 });
  const irisMat = new THREE.MeshStandardMaterial({ color: '#D47B2A', roughness: 0.25, metalness: 0.72 });

  [-1, 1].forEach((side) => {
    const sideLabel = side === 1 ? 'L' : 'R';
    const eyeGroup = new THREE.Group();
    eyeGroup.name = `GuppyEye${sideLabel}`;

    const irisGeom = new THREE.SphereGeometry(0.048, 20, 20);
    irisGeom.scale(0.45, 1, 1);
    irisGeom.translate(side * 0.118, 0.045, 0.53);
    const iris = new THREE.Mesh(irisGeom, irisMat);
    iris.name = `GuppyIris${sideLabel}`;
    eyeGroup.add(iris);

    const pupilGeom = new THREE.SphereGeometry(0.037, 20, 20);
    pupilGeom.scale(0.5, 1, 1);
    pupilGeom.translate(side * 0.128, 0.045, 0.534);
    const pupil = new THREE.Mesh(pupilGeom, pupilMat);
    pupil.name = `GuppyPupil${sideLabel}`;
    eyeGroup.add(pupil);

    root.add(eyeGroup);
  });

  scene.add(root);

  const outDir = path.resolve('public/models');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'orange-guppy.glb');

  const exporter = new GLTFExporter();
  const glbBuffer = await new Promise((resolve, reject) => {
    exporter.parse(
      scene,
      (res) => resolve(res),
      (err) => reject(err),
      { binary: true }
    );
  });

  fs.writeFileSync(outPath, Buffer.from(glbBuffer));
  console.log(`Generated ${outPath} (${(glbBuffer.byteLength / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
