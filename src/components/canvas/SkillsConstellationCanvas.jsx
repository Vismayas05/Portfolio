import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../../hooks/useInView';

const constellationNodes = [
  // Frontend Cluster (Gold/Ivory)
  { id: 'react', name: 'React', category: 'frontend', pos: [1.2, 1.1, 0.4], color: '#F4EBDD' },
  { id: 'js', name: 'JavaScript', category: 'frontend', pos: [1.8, 0.5, -0.2], color: '#DEC097' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', pos: [1.4, 1.8, -0.3], color: '#C4A477' },

  // Backend Cluster (Bronze/Gold)
  { id: 'node', name: 'Node.js', category: 'backend', pos: [-1.4, 1.2, 0.3], color: '#DEC097' },
  { id: 'springboot', name: 'Spring Boot', category: 'backend', pos: [-1.8, 0.4, -0.2], color: '#9B7560' },
  { id: 'java', name: 'Java', category: 'languages', pos: [-1.2, 1.9, -0.4], color: '#C4A477' },

  // Languages Cluster
  { id: 'python', name: 'Python', category: 'languages', pos: [0.2, -1.5, 0.6], color: '#F4EBDD' },
  { id: 'c', name: 'C', category: 'languages', pos: [-0.6, -1.8, -0.2], color: '#9B7560' },

  // Databases Cluster
  { id: 'postgres', name: 'PostgreSQL', category: 'databases', pos: [-1.5, -0.8, 0.5], color: '#DEC097' },
  { id: 'mongodb', name: 'MongoDB', category: 'databases', pos: [-1.1, -1.4, 0.2], color: '#C4A477' },
  { id: 'mysql', name: 'MySQL', category: 'databases', pos: [-0.4, -1.1, -0.5], color: '#9B7560' },

  // AI Cluster
  { id: 'ml', name: 'ML Concepts', category: 'aiConcepts', pos: [0.8, -1.2, 0.5], color: '#DEC097' },
  { id: 'rag', name: 'RAG & LLM Concepts', category: 'aiConcepts', pos: [1.5, -0.8, 0.8], color: '#F4EBDD' },

  // Tools Cluster
  { id: 'git', name: 'Git & GitHub', category: 'tools', pos: [0.0, 1.6, 0.6], color: '#DEC097' },
  { id: 'rest', name: 'RESTful APIs', category: 'tools', pos: [0.0, 0.8, -0.6], color: '#C4A477' },
];

function ConstellationMesh({ activeCategory }) {
  const groupRef = useRef();

  // Create connecting filaments between nodes
  const linePositions = useMemo(() => {
    const points = [];
    for (let i = 0; i < constellationNodes.length; i++) {
      for (let j = i + 1; j < constellationNodes.length; j++) {
        const p1 = constellationNodes[i].pos;
        const p2 = constellationNodes[j].pos;
        const dist = Math.hypot(p1[0] - p2[0], p1[1] - p2[1], p1[2] - p2[2]);
        // Connect nearby nodes or nodes in the same category
        if (dist < 1.7 || constellationNodes[i].category === constellationNodes[j].category) {
          points.push(p1[0], p1[1], p1[2]);
          points.push(p2[0], p2[1], p2[2]);
        }
      }
    }
    return new Float32Array(points);
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Rotate constellation smoothly
      groupRef.current.rotation.y += delta * 0.12;

      // Subtle tilt based on active category
      let targetRotZ = 0;
      if (activeCategory === 'frontend') targetRotZ = 0.2;
      if (activeCategory === 'backend') targetRotZ = -0.3;
      if (activeCategory === 'aiConcepts') targetRotZ = 0.4;
      if (activeCategory === 'databases') targetRotZ = -0.4;

      groupRef.current.rotation.z += (targetRotZ - groupRef.current.rotation.z) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Constellation Filaments */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#C4A477" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {/* 2. Constellation Stellar Nodes */}
      {constellationNodes.map((node) => {
        const isHighlighted = !activeCategory || activeCategory === node.category;
        return (
          <group key={node.id} position={node.pos}>
            <mesh>
              <sphereGeometry args={[isHighlighted ? 0.09 : 0.05, 16, 16]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isHighlighted ? 0.9 : 0.2}
              />
            </mesh>

            {/* Glowing outer aura for highlighted nodes */}
            {isHighlighted && (
              <mesh>
                <sphereGeometry args={[0.18, 16, 16]} />
                <meshBasicMaterial
                  color="#C4A477"
                  transparent
                  opacity={0.2}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Central Axis Gyro Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.4, 0.015, 16, 100]} />
        <meshBasicMaterial color="#9B7560" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

export default function SkillsConstellationCanvas({ activeCategory }) {
  const [containerRef, isInView] = useInView({ threshold: 0.1, rootMargin: '100px' });

  return (
    <div ref={containerRef} className="w-full h-80 sm:h-96 md:h-[420px] relative pointer-events-none">
      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, Math.min(window.devicePixelRatio || 1, 2)]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight color="#34251F" intensity={1.2} />
        <directionalLight position={[4, 5, 4]} color="#F4EBDD" intensity={2.2} />
        <directionalLight position={[-4, -3, -3]} color="#C4A477" intensity={1.4} />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <ConstellationMesh activeCategory={activeCategory} />
        </Float>
      </Canvas>
    </div>
  );
}
