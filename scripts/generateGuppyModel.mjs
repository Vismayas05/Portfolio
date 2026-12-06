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

/**
 * Smooth hermite interpolation helper
 */
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Parametric anatomical body for Poecilia reticulata (Orange Guppy)
 * Nose at z = +0.85, caudal peduncle at z = -0.62
 */
function createGuppyBodyGeometry() {
  const lenSegs = 96;
  const radSegs = 40;

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const zStart = 0.85;
  const zEnd = -0.62;
  const totalLen = zStart - zEnd;

  const cDorsal = new THREE.Color('#FF3D00');   // Vibrant deep vermilion-orange
  const cFlank = new THREE.Color('#FF6A14');    // Radiant fiery tangerine
  const cBelly = new THREE.Color('#FFE8D6');    // Warm pearlescent ivory-peach
  const cPeduncle = new THREE.Color('#FF4800'); // Intense flame orange near tail
  const cSheen = new THREE.Color('#FFB070');    // Warm sunlit coral-gold shimmer

  for (let i = 0; i <= lenSegs; i++) {
    const u = i / lenSegs; // 0 = snout, 1 = tail base
    const z = zStart - u * totalLen;

    // Anatomical height (half-height) & width (half-width) profiles
    // Snout rounds out cleanly, widens at gill/torso (u ~ 0.32), tapers into sleek peduncle
    const snoutProfile = Math.pow(Math.sin(Math.min(1, u / 0.35) * (Math.PI / 2)), 0.72);
    const bodyTaper = 1.0 - smoothstep(0.30, 0.96, u) * 0.74;

    const halfH = (0.29 * snoutProfile * bodyTaper) + 0.015 * (1 - u);
    const halfW = (0.175 * snoutProfile * (1.0 - smoothstep(0.24, 0.96, u) * 0.82)) + 0.008 * (1 - u);

    // Slight dorsal arch and upturned guppy mouth
    const centerY =
      0.035 * Math.sin(u * Math.PI) +
      (u < 0.16 ? (0.16 - u) * 0.25 : 0);

    for (let j = 0; j <= radSegs; j++) {
      const v = j / radSegs;
      const theta = v * Math.PI * 2; // 0 = top dorsal ridge, PI/2 = right, PI = belly, 3PI/2 = left

      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Slightly sharper dorsal ridge, fuller rounded belly
      const yScale = cosT > 0 ? 0.92 : 1.08;
      const x = sinT * halfW;
      const y = centerY + cosT * halfH * yScale;

      positions.push(x, y, z);
      uvs.push(u, v);

      // Organic coloration blending
      const verticalMix = (cosT + 1) * 0.5; // 1 = top back, 0 = bottom belly
      const vertColor = new THREE.Color().copy(cBelly).lerp(cFlank, smoothstep(0.12, 0.58, verticalMix));
      vertColor.lerp(cDorsal, smoothstep(0.62, 0.98, verticalMix));

      // Tail peduncle gets deeper orange-amber pigment
      vertColor.lerp(cPeduncle, smoothstep(0.55, 0.98, u) * 0.65);

      // Subtle iridescent shimmer band along lateral flank near mid-body
      const lateralBand = Math.exp(-Math.pow((cosT - 0.1) * 3.2, 2)) * Math.exp(-Math.pow((u - 0.48) * 5.0, 2));
      vertColor.lerp(cSheen, lateralBand * 0.22);

      // Subtle scale ripple modulation
      const scaleMicro = 0.96 + 0.04 * Math.sin(u * 90) * Math.cos(theta * 14);
      vertColor.multiplyScalar(scaleMicro);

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
 * Flowing Delta-Fan Caudal Tail Fin with fin-ray corrugation & color gradient
 */
function createTailFinGeometry() {
  const segU = 42; // Base to trailing edge
  const segV = 44; // Bottom to top fan spread

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cBase = new THREE.Color('#FF3800');
  const cMid = new THREE.Color('#FF6A1A');
  const cTip = new THREE.Color('#FFA45B');
  const cSpot = new THREE.Color('#C42400');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU; // 0 = attached to peduncle, 1 = trailing edge
    for (let j = 0; j <= segV; j++) {
      const v = j / segV; // 0 = bottom, 1 = top
      const vCentered = v * 2 - 1; // -1 to +1

      // Fan spread from peduncle (halfH 0.08) to sweeping veil edge (halfH 0.88)
      const spread = 0.08 + Math.pow(u, 0.78) * 0.80;

      // Delicate scalloped trailing edge
      const scallop = Math.sin(v * Math.PI * 10) * 0.028 * smoothstep(0.65, 1.0, u);
      const edgeCurve = -0.14 * Math.pow(Math.abs(vCentered), 1.6) * u; // elegant delta arc
      const z = -0.58 - u * 1.42 + scallop + edgeCurve;

      const y = vCentered * spread;
      // Micro fin-ray corrugation (3D texture ridges along rays)
      const rayWave = Math.sin(v * Math.PI * 26) * 0.008 * smoothstep(0.05, 0.8, u);
      const x = rayWave;

      positions.push(x, y, z);
      uvs.push(u, v);

      const col = new THREE.Color().copy(cBase).lerp(cMid, smoothstep(0.0, 0.55, u));
      col.lerp(cTip, smoothstep(0.55, 1.0, u));

      // Fin ray contrast lines
      const rayShade = 0.90 + 0.14 * Math.sin(v * Math.PI * 26);
      col.multiplyScalar(rayShade);

      // Subtle dark-crimson spotted pattern typical of fancy orange guppies
      const spotPattern = Math.sin(u * 18 + v * 12) * Math.cos(v * 20 - u * 10);
      if (spotPattern > 0.78 && u > 0.2 && u < 0.88) {
        col.lerp(cSpot, 0.45);
      }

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
 * Sweeping Sail Dorsal Fin
 */
function createDorsalFinGeometry() {
  const segU = 24;
  const segV = 24;

  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cBase = new THREE.Color('#FF4000');
  const cTip = new THREE.Color('#FF9F54');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU; // 0 = base on spine, 1 = sweeping upper tip
    for (let j = 0; j <= segV; j++) {
      const v = j / segV; // 0 = anterior root, 1 = posterior trailing tip

      const zBase = 0.08 - v * 0.48;
      const zSweep = -u * (0.18 + v * 0.36);
      const z = zBase + zSweep;

      const spineY = 0.25 - v * 0.09;
      const finHeight = u * (0.28 + Math.sin(v * Math.PI * 0.85) * 0.24);
      const y = spineY + finHeight;

      const x = Math.sin(v * Math.PI * 14) * 0.005 * u;

      positions.push(x, y, z);
      uvs.push(u, v);

      const col = new THREE.Color().copy(cBase).lerp(cTip, smoothstep(0.15, 1.0, u));
      col.multiplyScalar(0.92 + 0.1 * Math.sin(v * Math.PI * 14));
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
 * Delicate Side Pectoral Fin (origin at root for local hinge rotation)
 */
function createPectoralFinGeometry(side = 1) {
  const segU = 14;
  const segV = 14;
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cBase = new THREE.Color('#FF8B3D');
  const cTip = new THREE.Color('#FFE2B8');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU; // 0 = hinge root, 1 = outer tip
    for (let j = 0; j <= segV; j++) {
      const v = j / segV; // 0 = leading edge, 1 = trailing edge
      const vCentered = v * 2 - 1;

      const x = side * u * 0.28;
      const z = -u * 0.24 - v * 0.10 * (0.3 + u * 0.7);
      const y = vCentered * (0.04 + Math.pow(u, 0.7) * 0.13) - u * 0.04;

      positions.push(x, y, z);
      uvs.push(u, v);

      const col = new THREE.Color().copy(cBase).lerp(cTip, u);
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
 * Ventral / Anal Fin Geometry
 */
function createAnalFinGeometry() {
  const segU = 14;
  const segV = 14;
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  const cBase = new THREE.Color('#FF6D24');
  const cTip = new THREE.Color('#FFD08F');

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      const z = -0.15 - v * 0.28 - u * 0.16;
      const y = -0.14 - u * (0.16 + Math.sin(v * Math.PI) * 0.06);
      const x = 0;

      positions.push(x, y, z);
      uvs.push(u, v);

      const col = new THREE.Color().copy(cBase).lerp(cTip, u);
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
    metalness: 0.18,
  });

  const finMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.32,
    metalness: 0.08,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
  });

  const pectoralMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.35,
    metalness: 0.05,
    transparent: true,
    opacity: 0.58,
    side: THREE.DoubleSide,
  });

  const bodyMesh = new THREE.Mesh(createGuppyBodyGeometry(), bodyMat);
  bodyMesh.name = 'GuppyBody';
  root.add(bodyMesh);

  const tailMesh = new THREE.Mesh(createTailFinGeometry(), finMat);
  tailMesh.name = 'GuppyTailFin';
  root.add(tailMesh);

  const dorsalMesh = new THREE.Mesh(createDorsalFinGeometry(), finMat);
  dorsalMesh.name = 'GuppyDorsalFin';
  root.add(dorsalMesh);

  const analMesh = new THREE.Mesh(createAnalFinGeometry(), finMat);
  analMesh.name = 'GuppyAnalFin';
  root.add(analMesh);

  const pecL = new THREE.Mesh(createPectoralFinGeometry(1), pectoralMat);
  pecL.name = 'GuppyPectoralL';
  pecL.position.set(0.14, -0.05, 0.26);
  root.add(pecL);

  const pecR = new THREE.Mesh(createPectoralFinGeometry(-1), pectoralMat);
  pecR.name = 'GuppyPectoralR';
  pecR.position.set(-0.14, -0.05, 0.26);
  root.add(pecR);

  // Realistic Glossy Eyes (baked directly into head-space coordinates so shader deformation stays 100% locked to the head!)
  const pupilMat = new THREE.MeshStandardMaterial({ color: '#050507', roughness: 0.03, metalness: 0.3 });
  const irisMat = new THREE.MeshStandardMaterial({ color: '#E09A48', roughness: 0.22, metalness: 0.78 });

  [-1, 1].forEach((side) => {
    const sideLabel = side === 1 ? 'L' : 'R';
    const eyeGroup = new THREE.Group();
    eyeGroup.name = `GuppyEye${sideLabel}`;

    // Bake geometry position directly in root space (z ≈ 0.56) so local position matches head surface
    const irisGeom = new THREE.SphereGeometry(0.042, 20, 20);
    irisGeom.scale(0.36, 1, 1);
    irisGeom.translate(side * 0.118, 0.052, 0.56);
    const iris = new THREE.Mesh(irisGeom, irisMat);
    iris.name = `GuppyIris${sideLabel}`;
    eyeGroup.add(iris);

    const pupilGeom = new THREE.SphereGeometry(0.031, 20, 20);
    pupilGeom.scale(0.42, 1, 1);
    pupilGeom.translate(side * 0.126, 0.052, 0.563);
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
