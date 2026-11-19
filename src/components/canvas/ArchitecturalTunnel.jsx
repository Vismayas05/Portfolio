import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * ArchitecturalTunnel
 * A minimal, cinematic 3D architectural tunnel.
 * Deep graphite frames, longitudinal metallic rails, and champagne gold accent lines.
 * Leads to an illuminated gateway terminus at the contact section.
 */
export default function ArchitecturalTunnel({ scrollProgress = 0 }) {
  const tunnelGroupRef = useRef();
  const movingLightRef = useRef();

  // Tunnel configuration
  const TUNNEL_START_Z = 10;
  const TUNNEL_END_Z = -95;
  const FRAME_COUNT = 32;
  const FRAME_SPACING = (TUNNEL_START_Z - TUNNEL_END_Z) / (FRAME_COUNT - 1);

  // Frame dimensions (width 8.2m, height 5.4m, depth 0.25m)
  const W = 8.2;
  const H = 5.4;
  const BEAM_THICK = 0.22;
  const CORNER_OFFSET = 0.8;

  // Pre-calculate positions of all architectural frames
  const frameZPositions = useMemo(() => {
    const list = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      list.push(TUNNEL_START_Z - i * FRAME_SPACING);
    }
    return list;
  }, [FRAME_COUNT, FRAME_SPACING]);

  // Materials
  const materials = useMemo(() => {
    // 1. Deep graphite structural material with subtle metallic sheen
    const graphiteMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#141418'),
      roughness: 0.35,
      metalness: 0.82,
    });

    // 2. Metallic silver longitudinal rails
    const silverRailMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C0C5CC'),
      roughness: 0.2,
      metalness: 0.95,
    });

    // 3. Champagne gold recessed accent lines (subtle emissive glow)
    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C4A477'),
      emissive: new THREE.Color('#C4A477'),
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.9,
    });

    // 4. Muted metallic silver accent line
    const silverAccentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E2E5E9'),
      emissive: new THREE.Color('#A1A1A6'),
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.85,
    });

    // 5. Terminal Gateway glowing aperture
    const terminusGlowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#DEC097'),
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });

    return { graphiteMat, silverRailMat, goldAccentMat, silverAccentMat, terminusGlowMat };
  }, []);

  // Subtle continuous animation (breathing light & camera tracking)
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (movingLightRef.current) {
      // Light gently glides along the tunnel ahead of the current scroll position
      const targetZ = 6 - scrollProgress * 90;
      movingLightRef.current.position.z = targetZ - 5;
      movingLightRef.current.intensity = 1.2 + Math.sin(time * 1.5) * 0.15;
    }
  });

  return (
    <group ref={tunnelGroupRef}>
      {/* 1. Dynamic Champagne-Gold Travelling Key Light */}
      <pointLight
        ref={movingLightRef}
        position={[0, 0.5, 0]}
        color="#C4A477"
        intensity={1.2}
        distance={24}
        decay={2}
      />

      {/* 2. Longitudinal Perspective Rails (4 continuous guides along the tunnel) */}
      {/* Floor Rails (Left & Right) */}
      <mesh
        position={[-W / 2 + 0.4, -H / 2 + 0.1, (TUNNEL_START_Z + TUNNEL_END_Z) / 2]}
        material={materials.silverRailMat}
      >
        <boxGeometry args={[0.08, 0.08, TUNNEL_START_Z - TUNNEL_END_Z]} />
      </mesh>
      <mesh
        position={[W / 2 - 0.4, -H / 2 + 0.1, (TUNNEL_START_Z + TUNNEL_END_Z) / 2]}
        material={materials.silverRailMat}
      >
        <boxGeometry args={[0.08, 0.08, TUNNEL_START_Z - TUNNEL_END_Z]} />
      </mesh>

      {/* Ceiling Rails (Left & Right) */}
      <mesh
        position={[-W / 2 + 0.4, H / 2 - 0.1, (TUNNEL_START_Z + TUNNEL_END_Z) / 2]}
        material={materials.goldAccentMat}
      >
        <boxGeometry args={[0.06, 0.06, TUNNEL_START_Z - TUNNEL_END_Z]} />
      </mesh>
      <mesh
        position={[W / 2 - 0.4, H / 2 - 0.1, (TUNNEL_START_Z + TUNNEL_END_Z) / 2]}
        material={materials.goldAccentMat}
      >
        <boxGeometry args={[0.06, 0.06, TUNNEL_START_Z - TUNNEL_END_Z]} />
      </mesh>

      {/* Floor Center Guide Line (delicate dashed line effect via narrow strip) */}
      <mesh
        position={[0, -H / 2 + 0.04, (TUNNEL_START_Z + TUNNEL_END_Z) / 2]}
        material={materials.silverRailMat}
      >
        <boxGeometry args={[0.03, 0.01, TUNNEL_START_Z - TUNNEL_END_Z]} />
      </mesh>

      {/* 3. Sequence of 32 Architectural Tunnel Portals */}
      {frameZPositions.map((z, idx) => {
        // Accent alternating between champagne gold and metallic silver every few frames
        const isAccentFrame = idx % 3 === 0;
        const isMilestoneFrame = idx % 6 === 0;
        const accentMat = isAccentFrame ? materials.goldAccentMat : materials.silverAccentMat;

        return (
          <group key={`frame-${idx}`} position={[0, 0, z]}>
            {/* Top Ceiling Beam */}
            <mesh position={[0, H / 2, 0]} material={materials.graphiteMat}>
              <boxGeometry args={[W, BEAM_THICK, 0.28]} />
            </mesh>

            {/* Bottom Floor Threshold Beam */}
            <mesh position={[0, -H / 2, 0]} material={materials.graphiteMat}>
              <boxGeometry args={[W, BEAM_THICK, 0.28]} />
            </mesh>

            {/* Left Vertical Column */}
            <mesh position={[-W / 2, 0, 0]} material={materials.graphiteMat}>
              <boxGeometry args={[BEAM_THICK, H, 0.28]} />
            </mesh>

            {/* Right Vertical Column */}
            <mesh position={[W / 2, 0, 0]} material={materials.graphiteMat}>
              <boxGeometry args={[BEAM_THICK, H, 0.28]} />
            </mesh>

            {/* Chamfered 45° Corner Brackets for High-End Architectural Silhouette */}
            {/* Top-Left */}
            <mesh
              position={[-W / 2 + CORNER_OFFSET / 2, H / 2 - CORNER_OFFSET / 2, 0]}
              rotation={[0, 0, -Math.PI / 4]}
              material={materials.graphiteMat}
            >
              <boxGeometry args={[CORNER_OFFSET * 1.35, BEAM_THICK * 0.9, 0.26]} />
            </mesh>
            {/* Top-Right */}
            <mesh
              position={[W / 2 - CORNER_OFFSET / 2, H / 2 - CORNER_OFFSET / 2, 0]}
              rotation={[0, 0, Math.PI / 4]}
              material={materials.graphiteMat}
            >
              <boxGeometry args={[CORNER_OFFSET * 1.35, BEAM_THICK * 0.9, 0.26]} />
            </mesh>
            {/* Bottom-Left */}
            <mesh
              position={[-W / 2 + CORNER_OFFSET / 2, -H / 2 + CORNER_OFFSET / 2, 0]}
              rotation={[0, 0, Math.PI / 4]}
              material={materials.graphiteMat}
            >
              <boxGeometry args={[CORNER_OFFSET * 1.35, BEAM_THICK * 0.9, 0.26]} />
            </mesh>
            {/* Bottom-Right */}
            <mesh
              position={[W / 2 - CORNER_OFFSET / 2, -H / 2 + CORNER_OFFSET / 2, 0]}
              rotation={[0, 0, -Math.PI / 4]}
              material={materials.graphiteMat}
            >
              <boxGeometry args={[CORNER_OFFSET * 1.35, BEAM_THICK * 0.9, 0.26]} />
            </mesh>

            {/* Inner Metallic Accent Lines on Highlight Portals */}
            {isAccentFrame && (
              <group position={[0, 0, 0.1]}>
                {/* Top Accent Strip */}
                <mesh position={[0, H / 2 - BEAM_THICK / 2 - 0.03, 0]} material={accentMat}>
                  <boxGeometry args={[W * 0.75, 0.025, 0.025]} />
                </mesh>
                {/* Bottom Accent Strip */}
                <mesh position={[0, -H / 2 + BEAM_THICK / 2 + 0.03, 0]} material={accentMat}>
                  <boxGeometry args={[W * 0.75, 0.025, 0.025]} />
                </mesh>
              </group>
            )}

            {/* Transverse Floor Tie Rib */}
            <mesh position={[0, -H / 2 + 0.05, 0]} material={materials.silverRailMat}>
              <boxGeometry args={[W * 0.9, 0.02, 0.04]} />
            </mesh>

            {/* Architectural Section Waypoint Marker on Key Frames */}
            {isMilestoneFrame && (
              <group position={[-W / 2 + 0.35, 0, 0]}>
                <mesh material={materials.goldAccentMat}>
                  <boxGeometry args={[0.04, 1.2, 0.04]} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}

      {/* 4. TERMINAL GATEWAY (The Illuminated Endpoint at Contact Section) */}
      <group position={[0, 0, TUNNEL_END_Z]}>
        {/* Gateway Primary Ring */}
        <mesh material={materials.goldAccentMat}>
          <boxGeometry args={[W + 0.8, H + 0.8, 0.6]} />
        </mesh>
        <mesh material={materials.graphiteMat}>
          <boxGeometry args={[W + 0.7, H + 0.7, 0.58]} />
        </mesh>

        {/* Inner Luminous Aperture Frame */}
        <mesh position={[0, 0, -0.4]} material={materials.goldAccentMat}>
          <boxGeometry args={[W * 0.85, H * 0.85, 0.15]} />
        </mesh>

        {/* Softly Glowing Terminus Plane */}
        <mesh position={[0, 0, -0.8]} material={materials.terminusGlowMat}>
          <planeGeometry args={[W * 0.8, H * 0.8]} />
        </mesh>

        {/* High-Key Terminus Gateway Illumination */}
        <pointLight position={[0, 0, 1.2]} color="#C4A477" intensity={2.8} distance={30} decay={1.8} />
        <pointLight position={[0, 1.5, -0.2]} color="#F5F5F7" intensity={1.8} distance={20} decay={2} />
      </group>
    </group>
  );
}
