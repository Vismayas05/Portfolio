import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * ArchitecturalTunnel
 * A minimal, cinematic 3D architectural tunnel.
 * 32 chamfered graphite portal frames + longitudinal metallic rails + illuminated terminus gateway.
 * No floating objects, no spinning decorations — only clean structural geometry.
 */
export default function ArchitecturalTunnel({ scrollProgress = 0 }) {
  const movingLightRef = useRef();

  const TUNNEL_START_Z = 10;
  const TUNNEL_END_Z = -96;
  const FRAME_COUNT = 30;
  const FRAME_SPACING = (TUNNEL_START_Z - TUNNEL_END_Z) / (FRAME_COUNT - 1);

  // Portal frame interior dimensions
  const W = 8.0;
  const H = 5.2;
  const BEAM = 0.20;
  const CORNER = 0.72;
  const DEPTH = 0.26;
  const TUNNEL_LENGTH = TUNNEL_START_Z - TUNNEL_END_Z;
  const TUNNEL_MID_Z = (TUNNEL_START_Z + TUNNEL_END_Z) / 2;

  const frameZPositions = useMemo(() => {
    return Array.from({ length: FRAME_COUNT }, (_, i) => TUNNEL_START_Z - i * FRAME_SPACING);
  }, []);

  // Shared geometry instances — declared once, reused
  const geo = useMemo(() => ({
    topBeam:    new THREE.BoxGeometry(W, BEAM, DEPTH),
    sideCol:    new THREE.BoxGeometry(BEAM, H, DEPTH),
    corner:     new THREE.BoxGeometry(CORNER * 1.38, BEAM * 0.85, DEPTH - 0.02),
    accentStrip: new THREE.BoxGeometry(W * 0.72, 0.022, 0.022),
    tieRib:     new THREE.BoxGeometry(W * 0.88, 0.018, 0.038),
    milePylon:  new THREE.BoxGeometry(0.038, 1.1, 0.038),
    // Rails
    railBox:    new THREE.BoxGeometry(0.075, 0.075, TUNNEL_LENGTH),
    railThin:   new THREE.BoxGeometry(0.028, 0.009, TUNNEL_LENGTH),
  }), []);

  // Shared materials — created once
  const mat = useMemo(() => ({
    graphite: new THREE.MeshStandardMaterial({
      color: '#131316',
      roughness: 0.38,
      metalness: 0.80,
    }),
    silver: new THREE.MeshStandardMaterial({
      color: '#BEC3CA',
      roughness: 0.18,
      metalness: 0.96,
    }),
    gold: new THREE.MeshStandardMaterial({
      color: '#C4A477',
      emissive: '#B8935C',
      emissiveIntensity: 0.4,
      roughness: 0.28,
      metalness: 0.88,
    }),
    silverDim: new THREE.MeshStandardMaterial({
      color: '#D8DCE2',
      emissive: '#9EA3A8',
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.84,
    }),
    gatewayGlow: new THREE.MeshBasicMaterial({
      color: '#E8D3B3',
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  }), []);

  // Dynamic key light tracks scroll position ahead of camera
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (movingLightRef.current) {
      const camZ = 6 - scrollProgress * 90;
      movingLightRef.current.position.z = camZ - 4;
      movingLightRef.current.intensity = 1.1 + Math.sin(t * 1.4) * 0.12;
    }
  });

  // Corner bracket rotation angles (top-left, top-right, bottom-left, bottom-right)
  const CORNERS = [
    { pos: [-W / 2 + CORNER / 2,  H / 2 - CORNER / 2, 0], rot: -Math.PI / 4 },
    { pos: [ W / 2 - CORNER / 2,  H / 2 - CORNER / 2, 0], rot:  Math.PI / 4 },
    { pos: [-W / 2 + CORNER / 2, -H / 2 + CORNER / 2, 0], rot:  Math.PI / 4 },
    { pos: [ W / 2 - CORNER / 2, -H / 2 + CORNER / 2, 0], rot: -Math.PI / 4 },
  ];

  return (
    <group>
      {/* Travelling champagne-gold key light */}
      <pointLight ref={movingLightRef} position={[0, 0.4, 0]} color="#C4A477" intensity={1.1} distance={22} decay={2} />

      {/* ── LONGITUDINAL RAILS ── */}
      {/* Floor rails (silver) */}
      <mesh position={[-W / 2 + 0.36,  -H / 2 + 0.09, TUNNEL_MID_Z]} geometry={geo.railBox} material={mat.silver} />
      <mesh position={[ W / 2 - 0.36,  -H / 2 + 0.09, TUNNEL_MID_Z]} geometry={geo.railBox} material={mat.silver} />
      {/* Ceiling rails (gold) */}
      <mesh position={[-W / 2 + 0.36,   H / 2 - 0.09, TUNNEL_MID_Z]} geometry={geo.railBox} material={mat.gold} />
      <mesh position={[ W / 2 - 0.36,   H / 2 - 0.09, TUNNEL_MID_Z]} geometry={geo.railBox} material={mat.gold} />
      {/* Floor centre guide hairline */}
      <mesh position={[0, -H / 2 + 0.036, TUNNEL_MID_Z]} geometry={geo.railThin} material={mat.silver} />

      {/* ── PORTAL FRAMES ── */}
      {frameZPositions.map((z, idx) => {
        const isAccent = idx % 3 === 0;
        const isMile   = idx % 6 === 0;
        const accentM  = isAccent ? mat.gold : mat.silverDim;

        return (
          <group key={idx} position={[0, 0, z]}>
            {/* Structural perimeter beams */}
            <mesh position={[0,  H / 2, 0]} geometry={geo.topBeam} material={mat.graphite} />
            <mesh position={[0, -H / 2, 0]} geometry={geo.topBeam} material={mat.graphite} />
            <mesh position={[-W / 2, 0, 0]} geometry={geo.sideCol} material={mat.graphite} />
            <mesh position={[ W / 2, 0, 0]} geometry={geo.sideCol} material={mat.graphite} />

            {/* Chamfered 45° corner brackets */}
            {CORNERS.map((c, ci) => (
              <mesh key={ci} position={c.pos} rotation={[0, 0, c.rot]} geometry={geo.corner} material={mat.graphite} />
            ))}

            {/* Inner accent strips (every 3rd frame) */}
            {isAccent && (
              <group position={[0, 0, 0.09]}>
                <mesh position={[0,  H / 2 - BEAM / 2 - 0.025, 0]} geometry={geo.accentStrip} material={accentM} />
                <mesh position={[0, -H / 2 + BEAM / 2 + 0.025, 0]} geometry={geo.accentStrip} material={accentM} />
              </group>
            )}

            {/* Floor tie rib */}
            <mesh position={[0, -H / 2 + 0.046, 0]} geometry={geo.tieRib} material={mat.silver} />

            {/* Milestone pylon on left column (every 6th frame) */}
            {isMile && (
              <mesh position={[-W / 2 + 0.32, 0, 0]} geometry={geo.milePylon} material={mat.gold} />
            )}
          </group>
        );
      })}

      {/* ── TERMINAL GATEWAY ── */}
      {/* Rendered at the end of the tunnel — the illuminated contact-section endpoint */}
      <group position={[0, 0, TUNNEL_END_Z + 0.5]}>
        {/* Outer gold border frame (hollow via two nested boxes) */}
        <mesh material={mat.gold}>
          <boxGeometry args={[W + 1.0, H + 1.0, 0.55]} />
        </mesh>
        {/* Graphite inset (makes it look like a border ring) */}
        <mesh position={[0, 0, 0.001]} material={mat.graphite}>
          <boxGeometry args={[W + 0.72, H + 0.72, 0.56]} />
        </mesh>

        {/* Inner accent ring */}
        <mesh position={[0, 0, -0.35]} material={mat.gold}>
          <boxGeometry args={[W * 0.88, H * 0.88, 0.14]} />
        </mesh>
        {/* Inner graphite fill to hollow inner accent ring */}
        <mesh position={[0, 0, -0.349]} material={mat.graphite}>
          <boxGeometry args={[W * 0.80, H * 0.80, 0.142]} />
        </mesh>

        {/* Softly glowing terminus aperture plane */}
        <mesh position={[0, 0, -0.72]} material={mat.gatewayGlow}>
          <planeGeometry args={[W * 0.78, H * 0.78]} />
        </mesh>

        {/* Gateway lighting — warm gold from centre, cool white from above */}
        <pointLight position={[0, 0, 1.0]}  color="#C4A477" intensity={2.5} distance={28} decay={1.8} />
        <pointLight position={[0, 2.0, 0.5]} color="#F5F5F7" intensity={1.6} distance={18} decay={2.2} />
      </group>
    </group>
  );
}
