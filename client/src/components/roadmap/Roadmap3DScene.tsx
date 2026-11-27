import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import {
  Compass,
  Volume2,
  VolumeX,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  RotateCcw,
  FastForward,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  MapPin,
  Eye,
  EyeOff,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile, PlayerStats } from '@/types';
import { RoadmapNode3D } from './RoadmapNode3D';
import { RoadmapPath3D } from './RoadmapPath3D';
import { ExplorerCharacter3D, CharacterAnimationState } from './ExplorerCharacter3D';
import { soundFx } from '@/lib/soundFx';

interface Roadmap3DSceneProps {
  nodes: RoadmapNodeItem[];
  subZones?: RoadmapNodeItem[];
  selectedNode: RoadmapNodeItem | null;
  onSelectNode: (node: RoadmapNodeItem) => void;
  animatingTransition?: {
    fromIndex: number;
    toIndex: number;
    onComplete?: () => void;
  } | null;
  onSkipAnimation?: () => void;
  user?: UserProfile | null;
  stats?: PlayerStats | null;
  onNavigateToLevel?: (levelOrder: number) => void;
  isModalOpen?: boolean;
}

// 8 Official Level Island Coordinates across the expansive 3D Campus Archipelago
const DEFAULT_LEVEL_POSITIONS: Record<string, [number, number, number]> = {
  lvl_00_start_gate: [-10.5, 0.25, 4.5],
  lvl_01_admission: [-7.5, 0.45, 1.8],
  lvl_02_payment_reg: [-4.2, 0.65, -1.0],
  lvl_03_department_hub: [-0.5, 0.85, 0.5],
  lvl_04_open_campus: [3.5, 1.05, 1.5],
  lvl_05_skills: [7.2, 1.35, -1.2],
  lvl_05_skill_tree: [7.2, 1.35, -1.2],
  lvl_06_career: [10.2, 1.65, 0.8],
  lvl_06_career_roadmap: [10.2, 1.65, 0.8],
  lvl_07_legend: [12.5, 2.05, -1.5],
  lvl_07_campus_legend: [12.5, 2.05, -1.5],
};

// Generously spaced Level 4 Campus Life Sub-Zone Satellites (Clean visual sectors)
const LEVEL_4_SUBZONES = [
  { id: 'sub_4_1_labs', title: 'Official Labs Cluster', icon: '🔬', color: '#10B981', pos: [-1.8, 0.8, -5.2] as [number, number, number] },
  { id: 'sub_4_2_clubs', title: 'Clubs & CPC 4-Wings', icon: '⭐', color: '#3B82F6', pos: [5.5, 1.0, -4.8] as [number, number, number] },
  { id: 'sub_4_3_halls', title: 'YKSG / RASG Halls', icon: '🔑', color: '#F59E0B', pos: [8.5, 1.1, 5.0] as [number, number, number] },
  { id: 'sub_4_4_green_zone', title: 'Zoo & Bonomaya', icon: '🌿', color: '#84CC16', pos: [-5.8, 0.7, 6.2] as [number, number, number] },
  { id: 'sub_4_5_food_court', title: 'Food Court & Garden', icon: '🍱', color: '#EC4899', pos: [2.2, 0.85, -6.8] as [number, number, number] },
  { id: 'sub_4_6_mosque', title: 'DIU Central Mosque', icon: '🕌', color: '#06B6D4', pos: [-8.2, 0.85, -4.5] as [number, number, number] },
  { id: 'sub_4_7_sports', title: 'Sports & Arena', icon: '🏆', color: '#EAB308', pos: [11.5, 1.2, 4.0] as [number, number, number] },
];

// Department Theme Color Mapping
const DEPT_COLORS: Record<string, string> = {
  dept_swe: '#10B981',
  dept_cse: '#3B82F6',
  dept_bba: '#F59E0B',
  dept_eee: '#06B6D4',
  dept_nfe: '#84CC16',
  dept_law: '#EF4444',
  dept_pharm: '#14B8A6',
};

// ============================================================================
// Decorative Campus Models & Architectural Landmarks
// ============================================================================

/**
 * Decorative Low-Poly Campus Pine Tree
 */
const CampusMiniTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.35, 0]} castShadow>
      <cylinderGeometry args={[0.08, 0.12, 0.7, 8]} />
      <meshStandardMaterial color="#334155" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.85, 0]} castShadow>
      <coneGeometry args={[0.45, 0.7, 8]} />
      <meshStandardMaterial color="#064E3B" roughness={0.5} />
    </mesh>
    <mesh position={[0, 1.25, 0]} castShadow>
      <coneGeometry args={[0.35, 0.6, 8]} />
      <meshStandardMaterial color="#059669" roughness={0.4} />
    </mesh>
    <mesh position={[0, 1.6, 0]} castShadow>
      <coneGeometry args={[0.22, 0.45, 8]} />
      <meshStandardMaterial color="#10B981" roughness={0.3} />
    </mesh>
  </group>
);

/**
 * Decorative Flowering Pink Cherry Blossom / Jacaranda Tree
 */
const CampusSakuraTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.4, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.13, 0.8, 8]} />
      <meshStandardMaterial color="#473C33" roughness={0.8} />
    </mesh>
    <mesh position={[0, 1.0, 0]} castShadow>
      <sphereGeometry args={[0.48, 8, 8]} />
      <meshStandardMaterial color="#F472B6" roughness={0.6} />
    </mesh>
    <mesh position={[0.2, 1.25, 0.1]} castShadow>
      <sphereGeometry args={[0.35, 8, 8]} />
      <meshStandardMaterial color="#FB7185" roughness={0.6} />
    </mesh>
  </group>
);

/**
 * Street Lamp with Warm Emissive Glow
 */
const CampusStreetLamp: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.03, 0.04, 1.0, 6]} />
      <meshStandardMaterial color="#475569" metalness={0.8} />
    </mesh>
    <mesh position={[0, 1.05, 0]}>
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshStandardMaterial color="#FEF08A" emissive="#FEF08A" emissiveIntensity={0.9} />
    </mesh>
  </group>
);

/**
 * Decorative Mini Campus Building Block
 */
const CampusMiniBuilding: React.FC<{
  position: [number, number, number];
  height?: number;
  rotation?: number;
  accentColor?: string;
}> = ({ position, height = 2, rotation = 0, accentColor = '#53B8FF' }) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.2, height, 1.0]} />
      <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.2} />
    </mesh>
    <mesh position={[0, height / 2, 0.51]}>
      <planeGeometry args={[0.9, height * 0.7]} />
      <meshBasicMaterial color={accentColor} transparent opacity={0.65} />
    </mesh>
    <mesh position={[0, height + 0.05, 0]}>
      <boxGeometry args={[1.25, 0.1, 1.05]} />
      <meshBasicMaterial color="#A3F36B" />
    </mesh>
  </group>
);

/**
 * Grand Daffodil Smart City Main Welcome Archway (Level 0 Start Gate)
 */
const CampusMainArchway: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position} rotation={[0, -0.3, 0]}>
    {/* Left Stone Pillar */}
    <mesh position={[-0.9, 0.75, 0]} castShadow>
      <boxGeometry args={[0.3, 1.5, 0.3]} />
      <meshStandardMaterial color="#334155" roughness={0.4} />
    </mesh>
    {/* Right Stone Pillar */}
    <mesh position={[0.9, 0.75, 0]} castShadow>
      <boxGeometry args={[0.3, 1.5, 0.3]} />
      <meshStandardMaterial color="#334155" roughness={0.4} />
    </mesh>
    {/* Overhead Crossbeam */}
    <mesh position={[0, 1.55, 0]} castShadow>
      <boxGeometry args={[2.2, 0.25, 0.35]} />
      <meshStandardMaterial color="#1E293B" roughness={0.3} />
    </mesh>
    {/* Glowing Signboard */}
    <mesh position={[0, 1.55, 0.19]}>
      <planeGeometry args={[1.7, 0.18]} />
      <meshBasicMaterial color="#A3F36B" />
    </mesh>
  </group>
);

/**
 * Iconic DIU Knowledge Tower (Tall Center Campus Landmark)
 */
const KnowledgeTowerLandmark: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Podium base */}
    <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.0, 1.2, 1.8]} />
      <meshStandardMaterial color="#1E293B" roughness={0.4} />
    </mesh>
    {/* Tier 2 Tower Block */}
    <mesh position={[0, 1.8, 0]} castShadow>
      <boxGeometry args={[1.5, 1.6, 1.4]} />
      <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.5} />
    </mesh>
    {/* Glass Facade Glowing Windows */}
    <mesh position={[0, 1.8, 0.71]}>
      <planeGeometry args={[1.2, 1.3]} />
      <meshBasicMaterial color="#38BDF8" transparent opacity={0.6} />
    </mesh>
    {/* Tier 3 Upper Spire */}
    <mesh position={[0, 3.0, 0]} castShadow>
      <boxGeometry args={[1.0, 1.2, 1.0]} />
      <meshStandardMaterial color="#1E293B" roughness={0.3} />
    </mesh>
    {/* DIU Lime Crown Ring */}
    <mesh position={[0, 3.65, 0]}>
      <boxGeometry args={[1.1, 0.1, 1.1]} />
      <meshBasicMaterial color="#A3F36B" />
    </mesh>
    {/* Antenna Mast */}
    <mesh position={[0, 4.3, 0]}>
      <cylinderGeometry args={[0.03, 0.05, 1.2, 6]} />
      <meshStandardMaterial color="#64748B" metalness={0.9} />
    </mesh>
    {/* Red Beacontop Light */}
    <mesh position={[0, 4.95, 0]}>
      <sphereGeometry args={[0.07, 8, 8]} />
      <meshBasicMaterial color="#EF4444" />
    </mesh>
  </group>
);

/**
 * Interactive Campus Quad Water Fountain with Pulsing Blue Water Tier
 */
const CampusWaterFountain: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Basin Pool */}
    <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1.3, 1.45, 0.24, 24]} />
      <meshStandardMaterial color="#334155" roughness={0.5} />
    </mesh>
    {/* Water Surface */}
    <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[1.2, 24]} />
      <meshStandardMaterial color="#38BDF8" roughness={0.1} metalness={0.8} />
    </mesh>
    {/* Center Pedestal */}
    <mesh position={[0, 0.45, 0]}>
      <cylinderGeometry args={[0.25, 0.35, 0.5, 12]} />
      <meshStandardMaterial color="#475569" />
    </mesh>
    {/* Upper Water Basin */}
    <mesh position={[0, 0.7, 0]}>
      <cylinderGeometry args={[0.6, 0.2, 0.15, 16]} />
      <meshStandardMaterial color="#64748B" />
    </mesh>
    {/* Fountain Jet Spray */}
    <mesh position={[0, 0.95, 0]}>
      <coneGeometry args={[0.18, 0.45, 8]} />
      <meshBasicMaterial color="#E0F2FE" transparent opacity={0.85} />
    </mesh>
  </group>
);

/**
 * Birulia Lake with Reflective Blue Water & Curved Pedestrian Bridge
 */
const CampusLakeAndBridge: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Lake Basin Water Surface */}
    <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[2.6, 32]} />
      <meshStandardMaterial color="#0284C7" roughness={0.1} metalness={0.8} />
    </mesh>
    <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[2.3, 2.65, 32]} />
      <meshBasicMaterial color="#38BDF8" transparent opacity={0.3} />
    </mesh>

    {/* Arched Wooden Footbridge across Lake */}
    <group position={[0, 0.28, 0]} rotation={[0, 0.6, 0]}>
      {/* Bridge Deck */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <boxGeometry args={[0.7, 0.08, 2.2]} />
        <meshStandardMaterial color="#78350F" roughness={0.7} />
      </mesh>
      {/* Left Handrail */}
      <mesh position={[-0.32, 0.22, 0]}>
        <boxGeometry args={[0.04, 0.25, 2.1]} />
        <meshStandardMaterial color="#92400E" />
      </mesh>
      {/* Right Handrail */}
      <mesh position={[0.32, 0.22, 0]}>
        <boxGeometry args={[0.04, 0.25, 2.1]} />
        <meshStandardMaterial color="#92400E" />
      </mesh>
    </group>
  </group>
);

/**
 * Winter Atmospheric Snowfall Particle System
 * Realistic 3D snowflakes gently drifting, floating and swaying across the campus diorama
 */
const WinterSnowfallParticles: React.FC<{ count?: number }> = ({ count = 650 }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, phases, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    const sp = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 44;
      pos[i * 3 + 1] = Math.random() * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 44;

      ph[i] = Math.random() * Math.PI * 2;
      sp[i] = 1.1 + Math.random() * 1.6;
    }
    return [pos, ph, sp];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const posArray = posAttr.array as Float32Array;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      posArray[idx + 0] += Math.sin(t * 1.3 + phases[i]) * 0.012;
      posArray[idx + 2] += Math.cos(t * 1.1 + phases[i]) * 0.012;
      posArray[idx + 1] -= speeds[i] * delta * 2.2;

      if (posArray[idx + 1] < -0.8) {
        posArray[idx + 1] = 20.0 + Math.random() * 2.5;
        posArray[idx + 0] = (Math.random() - 0.5) * 44;
        posArray[idx + 2] = (Math.random() - 0.5) * 44;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        color="#F0F9FF"
        transparent
        opacity={0.88}
        depthWrite={false}
      />
    </points>
  );
};

/**
 * Glowing Winter Moon with Multi-Tier Celestial Halos & Moonlight
 */
const GlowingWinterMoon: React.FC = () => {
  const haloRef = useRef<THREE.Group>(null);

  useFrame(({ camera }) => {
    if (haloRef.current) {
      haloRef.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <group position={[14, 21, -16]}>
      {/* Silvery Winter Moon Sphere */}
      <mesh castShadow>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshStandardMaterial
          color="#F8FAFC"
          emissive="#E2E8F0"
          emissiveIntensity={0.88}
          roughness={0.4}
        />
      </mesh>

      {/* Camera-Facing Celestial Halos */}
      <group ref={haloRef}>
        <mesh position={[0, 0, 0]}>
          <ringGeometry args={[2.05, 2.7, 32]} />
          <meshBasicMaterial
            color="#93C5FD"
            transparent
            opacity={0.42}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, 0, -0.05]}>
          <ringGeometry args={[2.7, 3.8, 32]} />
          <meshBasicMaterial
            color="#60A5FA"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Atmospheric Winter Moonlight */}
      <pointLight intensity={1.8} color="#BAE6FD" distance={45} />
      <directionalLight
        position={[0, 0, 0]}
        target-position={[1.5, 0, 0]}
        intensity={1.2}
        color="#BAE6FD"
      />
    </group>
  );
};

/**
 * Animated Low-Poly Campus Birds Flocking & Circling in the Sky
 */
const AnimatedCampusBirds: React.FC = () => {
  const birdsGroupRef = useRef<THREE.Group>(null);
  const wingsRefs = useRef<Array<[THREE.Mesh | null, THREE.Mesh | null]>>([]);

  const birdConfigs = useMemo(
    () => [
      { radius: 11, speed: 0.35, height: 9.5, phase: 0.0, scale: 0.32 },
      { radius: 13, speed: 0.28, height: 11.0, phase: 1.8, scale: 0.28 },
      { radius: 9, speed: 0.42, height: 8.8, phase: 3.5, scale: 0.25 },
      { radius: 15, speed: 0.24, height: 12.2, phase: 5.1, scale: 0.3 },
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (birdsGroupRef.current) {
      birdsGroupRef.current.children.forEach((child, idx) => {
        const config = birdConfigs[idx];
        if (!config) return;
        const angle = t * config.speed + config.phase;
        const x = Math.cos(angle) * config.radius + 1.5;
        const z = Math.sin(angle) * config.radius * 0.85;
        const y = config.height + Math.sin(t * 1.2 + config.phase) * 0.6;

        child.position.set(x, y, z);
        child.rotation.y = -angle + Math.PI / 2;
        child.rotation.z = Math.sin(angle) * 0.15;

        const [leftWing, rightWing] = wingsRefs.current[idx] || [null, null];
        const flap = Math.sin(t * 12 + config.phase) * 0.55;
        if (leftWing) leftWing.rotation.z = flap;
        if (rightWing) rightWing.rotation.z = -flap;
      });
    }
  });

  return (
    <group ref={birdsGroupRef}>
      {birdConfigs.map((cfg, i) => (
        <group key={i} scale={cfg.scale}>
          {/* Bird Fuselage/Body */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.22, 1.1, 6]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
          </mesh>
          {/* Bird Head */}
          <mesh position={[0, 0.05, 0.55]}>
            <sphereGeometry args={[0.18, 6, 6]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          {/* Left Wing */}
          <group position={[-0.15, 0.05, 0.1]}>
            <mesh
              ref={(el) => {
                if (!wingsRefs.current[i]) wingsRefs.current[i] = [null, null];
                wingsRefs.current[i][0] = el;
              }}
              position={[-0.45, 0, 0]}
            >
              <boxGeometry args={[0.9, 0.04, 0.45]} />
              <meshStandardMaterial color="#CBD5E1" roughness={0.5} />
            </mesh>
          </group>
          {/* Right Wing */}
          <group position={[0.15, 0.05, 0.1]}>
            <mesh
              ref={(el) => {
                if (!wingsRefs.current[i]) wingsRefs.current[i] = [null, null];
                wingsRefs.current[i][1] = el;
              }}
              position={[0.45, 0, 0]}
            >
              <boxGeometry args={[0.9, 0.04, 0.45]} />
              <meshStandardMaterial color="#CBD5E1" roughness={0.5} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
};

/**
 * 3D Landmark Mini-Model for Residential Halls (YKSG Male & RASG Female Dormitories)
 * Multi-story dormitory towers with warm amber illuminated windows, entry canopy & courtyard quad
 */
const HallsLandmarkModel: React.FC = () => (
  <group position={[0, 0.05, 0]}>
    {/* Base Courtyard Ground */}
    <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[1.5, 1.3]} />
      <meshStandardMaterial color="#1E293B" roughness={0.6} />
    </mesh>

    {/* YKSG Male Hall Tower (Left Block) */}
    <group position={[-0.48, 0, 0]}>
      {/* 4-Story Stepped Main Dormitory Block */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[0.45, 1.45, 0.55]} />
        <meshStandardMaterial color="#1A283E" roughness={0.4} />
      </mesh>
      {/* Illuminated Amber Multi-Tier Windows (Front) */}
      <mesh position={[0, 0.75, 0.28]}>
        <planeGeometry args={[0.32, 1.2]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.75} />
      </mesh>
      {/* Window Louver Grids */}
      <mesh position={[0, 0.75, 0.285]}>
        <boxGeometry args={[0.34, 0.03, 0.02]} />
        <meshBasicMaterial color="#0B1320" />
      </mesh>
      {/* Entrance Portico */}
      <mesh position={[0, 0.15, 0.32]}>
        <boxGeometry args={[0.22, 0.25, 0.12]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Roof Deck Canopy */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.48, 0.06, 0.58]} />
        <meshBasicMaterial color="#F59E0B" />
      </mesh>
    </group>

    {/* RASG Female Hall Tower (Right Block) */}
    <group position={[0.48, 0, 0]}>
      {/* 4-Story Stepped Main Dormitory Block */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.45, 1.55, 0.55]} />
        <meshStandardMaterial color="#1A283E" roughness={0.4} />
      </mesh>
      {/* Illuminated Amber Multi-Tier Windows (Front) */}
      <mesh position={[0, 0.8, 0.28]}>
        <planeGeometry args={[0.32, 1.3]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.75} />
      </mesh>
      {/* Window Louver Grids */}
      <mesh position={[0, 0.8, 0.285]}>
        <boxGeometry args={[0.34, 0.03, 0.02]} />
        <meshBasicMaterial color="#0B1320" />
      </mesh>
      {/* Entrance Portico */}
      <mesh position={[0, 0.15, 0.32]}>
        <boxGeometry args={[0.22, 0.25, 0.12]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Roof Deck Canopy */}
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[0.48, 0.06, 0.58]} />
        <meshBasicMaterial color="#F59E0B" />
      </mesh>
    </group>

    {/* Central Connecting Breezeway Corridor */}
    <mesh position={[0, 0.45, 0]} castShadow>
      <boxGeometry args={[0.55, 0.45, 0.25]} />
      <meshStandardMaterial color="#334155" roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.45, 0.13]}>
      <planeGeometry args={[0.45, 0.32]} />
      <meshBasicMaterial color="#53B8FF" transparent opacity={0.6} />
    </mesh>

    {/* Central Courtyard Quad Green Lawn & Benches */}
    <mesh position={[0, 0.07, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.22, 16]} />
      <meshStandardMaterial color="#15803D" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.14, 0.2]}>
      <cylinderGeometry args={[0.04, 0.05, 0.14, 8]} />
      <meshStandardMaterial color="#475569" />
    </mesh>
  </group>
);

/**
 * 3D Landmark Mini-Model for DIU Central Mosque
 * Grand emerald dome with golden crescent finial, arched portal and 4 minaret spires
 */
const MosqueLandmarkModel: React.FC = () => (
  <group position={[0, 0.05, 0]}>
    {/* Raised White Marble Podium */}
    <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.35, 0.16, 1.35]} />
      <meshStandardMaterial color="#F1F5F9" roughness={0.3} />
    </mesh>

    {/* Main Sanctuary Prayer Hall Structure */}
    <mesh position={[0, 0.48, 0]} castShadow>
      <boxGeometry args={[0.95, 0.72, 0.95]} />
      <meshStandardMaterial color="#F8FAFC" roughness={0.25} />
    </mesh>

    {/* Ornamental Green Dado Base Band */}
    <mesh position={[0, 0.2, 0]}>
      <boxGeometry args={[0.98, 0.12, 0.98]} />
      <meshStandardMaterial color="#065F46" />
    </mesh>

    {/* Grand Arched Entrance Portal (Iwan) */}
    <mesh position={[0, 0.42, 0.49]}>
      <planeGeometry args={[0.34, 0.52]} />
      <meshBasicMaterial color="#047857" />
    </mesh>
    <mesh position={[0, 0.42, 0.495]}>
      <planeGeometry args={[0.24, 0.4]} />
      <meshBasicMaterial color="#022C22" />
    </mesh>
    <mesh position={[0, 0.42, 0.5]}>
      <boxGeometry args={[0.04, 0.04, 0.02]} />
      <meshBasicMaterial color="#F59E0B" />
    </mesh>

    {/* Grand Emerald Green Dome */}
    <mesh position={[0, 0.92, 0]} castShadow>
      <sphereGeometry args={[0.45, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#059669" metalness={0.25} roughness={0.2} />
    </mesh>
    {/* Dome Drum Base Ring */}
    <mesh position={[0, 0.86, 0]}>
      <cylinderGeometry args={[0.46, 0.47, 0.1, 24]} />
      <meshStandardMaterial color="#F1F5F9" />
    </mesh>

    {/* Golden Crescent Finial & Spire */}
    <group position={[0, 1.42, 0]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.04, 0.28, 8]} />
        <meshStandardMaterial color="#D97706" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Golden Crescent Horns */}
      <mesh position={[0, 0.16, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.07, 0.016, 8, 16, Math.PI * 1.5]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>

    {/* 4 Corner Minaret Spires */}
    {[-0.52, 0.52].map((x) =>
      [-0.52, 0.52].map((z) => (
        <group key={`${x}_${z}`} position={[x, 0, z]}>
          {/* Minaret Octagonal Base */}
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.08, 0.09, 0.55, 8]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
          </mesh>
          {/* Slender Shaft */}
          <mesh position={[0, 0.88, 0]} castShadow>
            <cylinderGeometry args={[0.065, 0.075, 0.85, 8]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
          </mesh>
          {/* Balcony Gallery Ring */}
          <mesh position={[0, 1.32, 0]}>
            <cylinderGeometry args={[0.1, 0.08, 0.08, 8]} />
            <meshStandardMaterial color="#047857" />
          </mesh>
          {/* Upper Spire Shaft */}
          <mesh position={[0, 1.48, 0]}>
            <cylinderGeometry args={[0.045, 0.055, 0.24, 8]} />
            <meshStandardMaterial color="#F8FAFC" />
          </mesh>
          {/* Conical Emerald Cap */}
          <mesh position={[0, 1.7, 0]}>
            <coneGeometry args={[0.08, 0.28, 8]} />
            <meshStandardMaterial color="#059669" metalness={0.3} />
          </mesh>
          {/* Golden Finial Sphere */}
          <mesh position={[0, 1.86, 0]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial color="#F59E0B" />
          </mesh>
        </group>
      ))
    )}

    {/* Front Ablution Fountain Basin */}
    <mesh position={[0, 0.09, 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.16, 16]} />
      <meshStandardMaterial color="#0284C7" roughness={0.1} metalness={0.8} />
    </mesh>
  </group>
);

/**
 * 3D Landmark Mini-Model for Sports & Arena
 * Brick-red athletic running track, emerald pitch, 4 tall stadium floodlights & bleachers
 */
const SportsLandmarkModel: React.FC = () => (
  <group position={[0, 0.05, 0]}>
    {/* Brick-Red Oval Running Track */}
    <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.62, 0.92, 32]} />
      <meshStandardMaterial color="#DC2626" roughness={0.65} />
    </mesh>
    {/* White Track Separation Line */}
    <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.76, 0.775, 32]} />
      <meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} />
    </mesh>

    {/* Emerald Green Pitch Turf */}
    <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.6, 32]} />
      <meshStandardMaterial color="#16A34A" roughness={0.5} />
    </mesh>
    {/* White Center Line & Circle */}
    <mesh position={[0, 0.088, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.18, 0.2, 20]} />
      <meshBasicMaterial color="#FFFFFF" transparent opacity={0.7} />
    </mesh>
    <mesh position={[0, 0.088, 0]}>
      <boxGeometry args={[0.02, 0.005, 0.75]} />
      <meshBasicMaterial color="#FFFFFF" transparent opacity={0.7} />
    </mesh>

    {/* Sideline Spectator Bleachers / Grandstand Steps */}
    <group position={[0, 0.08, -0.72]}>
      {/* Tier 1 Step */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.9, 0.12, 0.14]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Tier 2 Step */}
      <mesh position={[0, 0.15, -0.09]}>
        <boxGeometry args={[0.85, 0.18, 0.14]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      {/* Tier 3 Canopy */}
      <mesh position={[0, 0.35, -0.05]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.9, 0.03, 0.28]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>
    </group>

    {/* Goalposts at Both Ends */}
    <mesh position={[-0.42, 0.16, 0]}>
      <boxGeometry args={[0.04, 0.15, 0.24]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
    <mesh position={[0.42, 0.16, 0]}>
      <boxGeometry args={[0.04, 0.15, 0.24]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>

    {/* 4 Corner Stadium Floodlight Towers */}
    {[-0.72, 0.72].map((x) =>
      [-0.52, 0.52].map((z) => (
        <group key={`${x}_${z}`} position={[x, 0, z]}>
          {/* Steel Lattice Mast */}
          <mesh position={[0, 0.52, 0]}>
            <cylinderGeometry args={[0.02, 0.035, 1.05, 6]} />
            <meshStandardMaterial color="#64748B" metalness={0.8} />
          </mesh>
          {/* Angled Halogen Lamp Head Bank */}
          <mesh position={[0, 1.05, 0]} rotation={[0.2, x > 0 ? -0.4 : 0.4, 0]}>
            <boxGeometry args={[0.16, 0.09, 0.07]} />
            <meshStandardMaterial color="#1E293B" />
          </mesh>
          {/* Glowing Halogen Lamps */}
          <mesh position={[0, 1.05, 0.04]} rotation={[0.2, x > 0 ? -0.4 : 0.4, 0]}>
            <planeGeometry args={[0.14, 0.07]} />
            <meshStandardMaterial color="#FEF08A" emissive="#FEF08A" emissiveIntensity={1.0} />
          </mesh>
        </group>
      ))
    )}
  </group>
);

/**
 * 3D Landmark Mini-Model for Food Court & Green Garden Pavilion
 * Timber dining pergola, 4 colorful parasol tables, food kiosk counter & planter boxes
 */
const FoodCourtLandmarkModel: React.FC = () => (
  <group position={[0, 0.05, 0]}>
    {/* Wooden Dining Terrace Deck Platform */}
    <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.85, 0.95, 0.12, 8]} />
      <meshStandardMaterial color="#78350F" roughness={0.7} />
    </mesh>

    {/* Central Hexagonal Dining Pavilion / Pergola */}
    <group position={[0, 0, 0]}>
      {/* Support Timber Pillars */}
      {[-0.32, 0.32].map((x) =>
        [-0.32, 0.32].map((z) => (
          <mesh key={`${x}_${z}`} position={[x, 0.35, z]}>
            <cylinderGeometry args={[0.03, 0.03, 0.65, 6]} />
            <meshStandardMaterial color="#92400E" />
          </mesh>
        ))
      )}
      {/* Decorative Pergola Canopy Roof */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <coneGeometry args={[0.75, 0.35, 6]} />
        <meshStandardMaterial color="#DB2777" roughness={0.4} />
      </mesh>
      {/* Finial Ball */}
      <mesh position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#FBBF24" />
      </mesh>
    </group>

    {/* Food Counter Kiosk */}
    <group position={[-0.45, 0.14, 0.15]} rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.3, 0.22, 0.16]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>
      {/* Glowing Menu Signboard */}
      <mesh position={[0, 0.26, 0]}>
        <boxGeometry args={[0.32, 0.06, 0.03]} />
        <meshBasicMaterial color="#FBBF24" />
      </mesh>
    </group>

    {/* 4 Colorful Parasol Dining Tables */}
    {[
      { pos: [0.38, 0.14, -0.32], color: '#FBBF24' },
      { pos: [-0.35, 0.14, -0.35], color: '#FB7185' },
      { pos: [0.38, 0.14, 0.32], color: '#38BDF8' },
      { pos: [0.0, 0.14, 0.45], color: '#A3F36B' },
    ].map((item, idx) => (
      <group key={idx} position={item.pos as [number, number, number]}>
        {/* Table Leg & Top */}
        <mesh position={[0, 0.07, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.02, 12]} />
          <meshStandardMaterial color="#F1F5F9" />
        </mesh>
        <mesh position={[0, 0.035, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.07, 6]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
        {/* Parasol Pole */}
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.38, 6]} />
          <meshStandardMaterial color="#94A3B8" />
        </mesh>
        {/* Colorful Parasol Umbrella Dome */}
        <mesh position={[0, 0.42, 0]}>
          <coneGeometry args={[0.22, 0.1, 12]} />
          <meshStandardMaterial color={item.color} roughness={0.4} />
        </mesh>
      </group>
    ))}

    {/* Flower Planter Box */}
    <mesh position={[0.55, 0.12, 0]}>
      <boxGeometry args={[0.12, 0.12, 0.45]} />
      <meshStandardMaterial color="#065F46" />
    </mesh>
  </group>
);

/**
 * 3D Landmark Mini-Model for Zoo & Bonomaya Green Zone
 */
const ZooLandmarkModel: React.FC = () => (
  <group position={[0, 0.05, 0]}>
    {/* Grassy Green Hill Mound */}
    <mesh position={[0, 0.18, 0]} castShadow>
      <sphereGeometry args={[0.75, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#4D7C0F" roughness={0.6} />
    </mesh>
    {/* Clustered Trees */}
    <CampusMiniTree position={[-0.25, 0.3, 0.1]} scale={0.7} />
    <CampusSakuraTree position={[0.22, 0.3, -0.15]} scale={0.6} />
    <CampusMiniTree position={[0.0, 0.38, 0.25]} scale={0.5} />
  </group>
);

/**
 * 3D Landmark Mini-Model for Official Labs Sanctum
 */
const LabsLandmarkModel: React.FC = () => (
  <group position={[0, 0.05, 0]}>
    {/* Modular High-Tech Building */}
    <mesh position={[0, 0.35, 0]} castShadow>
      <boxGeometry args={[0.8, 0.6, 0.75]} />
      <meshStandardMaterial color="#1E293B" roughness={0.3} metalness={0.4} />
    </mesh>
    {/* Cyan Cleanroom Window Strip */}
    <mesh position={[0, 0.35, 0.39]}>
      <planeGeometry args={[0.65, 0.3]} />
      <meshBasicMaterial color="#10B981" transparent opacity={0.7} />
    </mesh>
    {/* Rooftop Solar Panels */}
    <mesh position={[0, 0.68, 0]} rotation={[-0.1, 0, 0]}>
      <boxGeometry args={[0.7, 0.04, 0.6]} />
      <meshStandardMaterial color="#0284C7" metalness={0.8} />
    </mesh>
  </group>
);

/**
 * Floating Low-Poly Diorama Clouds
 */
const FloatingDioramaClouds: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={[1.5, 7.5, 0]}>
      {[
        [-11, 0, 8],
        [12, 1, -6],
        [-9, -0.5, -11],
        [8, 0.8, 11],
      ].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh castShadow>
            <sphereGeometry args={[1.1, 8, 8]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.9} transparent opacity={0.75} />
          </mesh>
          <mesh position={[0.7, -0.15, 0]}>
            <sphereGeometry args={[0.8, 8, 8]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.9} transparent opacity={0.7} />
          </mesh>
          <mesh position={[-0.6, -0.1, 0]}>
            <sphereGeometry args={[0.75, 8, 8]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.9} transparent opacity={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Expansive 3D Campus Archipelago Diorama Base with Lake & Paved Walks
 */
const CampusCrossroadsDioramaBase: React.FC = () => {
  return (
    <group position={[1.5, -0.6, 0]}>
      {/* Central Island Pedestal */}
      <mesh receiveShadow>
        <cylinderGeometry args={[15.0, 16.0, 1.4, 52]} />
        <meshStandardMaterial color="#132238" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Surface Deck Plate */}
      <mesh position={[0, 0.71, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[14.8, 52]} />
        <meshStandardMaterial color="#172A42" roughness={0.5} metalness={0.15} />
      </mesh>

      {/* Outer Cyan Boundary Ring */}
      <mesh position={[0, 0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[14.4, 14.75, 52]} />
        <meshBasicMaterial color="#53B8FF" transparent opacity={0.35} />
      </mesh>

      {/* Water Moat Ring */}
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[15.2, 21.0, 52]} />
        <meshStandardMaterial color="#09182A" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Daffodil Smart City Welcome Archway at Gateway */}
      <CampusMainArchway position={[-9.2, 0.72, 4.2]} />

      {/* Central Knowledge Tower */}
      <KnowledgeTowerLandmark position={[0.0, 0.72, -4.5]} />

      {/* Central Quad Water Fountain */}
      <CampusWaterFountain position={[2.5, 0.72, -0.5]} />

      {/* Birulia Lake & Bridge */}
      <CampusLakeAndBridge position={[-0.5, 0.72, 2.6]} />

      {/* Street Lamps along key campus walkways */}
      <CampusStreetLamp position={[-7.0, 0.72, 2.5]} />
      <CampusStreetLamp position={[-4.5, 0.72, 0.5]} />
      <CampusStreetLamp position={[-1.5, 0.72, -0.5]} />
      <CampusStreetLamp position={[1.8, 0.72, 0.8]} />
      <CampusStreetLamp position={[5.2, 0.72, 3.2]} />
      <CampusStreetLamp position={[6.5, 0.72, 0.5]} />
      <CampusStreetLamp position={[-3.0, 0.72, -4.0]} />
      <CampusStreetLamp position={[3.5, 0.72, -4.5]} />

      {/* Scenic Trees & Sakura Trees along perimeters and open lawns */}
      <CampusMiniTree position={[-11.5, 0.72, 2.0]} scale={1.1} />
      <CampusSakuraTree position={[-9.5, 0.72, -2.5]} scale={1.0} />
      <CampusMiniTree position={[-5.0, 0.72, 9.5]} scale={1.2} />
      <CampusSakuraTree position={[2.5, 0.72, 10.5]} scale={1.1} />
      <CampusMiniTree position={[10.5, 0.72, -5.5]} scale={1.1} />
      <CampusSakuraTree position={[12.0, 0.72, 2.5]} scale={1.0} />
      <CampusMiniTree position={[-2.0, 0.72, -10.5]} scale={0.95} />

      {/* Open Lawn Tree Clusters (Rich Natural Landscape) */}
      {/* Near DIU Central Mosque */}
      <CampusMiniTree position={[-10.2, 0.72, -4.0]} scale={1.15} />
      <CampusSakuraTree position={[-8.5, 0.72, -6.5]} scale={0.9} />
      <CampusMiniTree position={[-6.8, 0.72, -2.2]} scale={1.0} />

      {/* Near Food Court & Garden */}
      <CampusSakuraTree position={[1.0, 0.72, -8.5]} scale={1.05} />
      <CampusMiniTree position={[3.8, 0.72, -7.8]} scale={1.0} />
      <CampusSakuraTree position={[-0.8, 0.72, -6.5]} scale={0.85} />

      {/* Near Residential Halls */}
      <CampusMiniTree position={[7.8, 0.72, 6.2]} scale={1.1} />
      <CampusSakuraTree position={[10.2, 0.72, 6.8]} scale={0.95} />
      <CampusMiniTree position={[6.8, 0.72, 3.8]} scale={0.9} />

      {/* Near Sports & Arena */}
      <CampusMiniTree position={[12.8, 0.72, 5.2]} scale={1.2} />
      <CampusMiniTree position={[10.2, 0.72, 2.6]} scale={1.05} />
      <CampusSakuraTree position={[13.2, 0.72, 1.5]} scale={0.95} />

      {/* Lakeside Walkway & Central Green Groves */}
      <CampusSakuraTree position={[-2.8, 0.72, 3.8]} scale={0.9} />
      <CampusMiniTree position={[1.4, 0.72, 4.2]} scale={1.0} />
      <CampusMiniTree position={[-4.2, 0.72, 5.2]} scale={1.1} />
      <CampusSakuraTree position={[4.5, 0.72, 1.8]} scale={0.95} />
      <CampusMiniTree position={[-5.5, 0.72, -1.0]} scale={1.05} />

      {/* Background Academic Buildings */}
      <CampusMiniBuilding position={[-6.5, 0.72, -7.5]} height={3.2} rotation={0.2} accentColor="#53B8FF" />
      <CampusMiniBuilding position={[5.8, 0.72, -8.5]} height={3.6} rotation={0.3} accentColor="#38BDF8" />
      <CampusMiniBuilding position={[11.5, 0.72, -2.0]} height={2.8} rotation={-0.4} accentColor="#F59E0B" />
    </group>
  );
};

// ============================================================================
// Smooth Camera Fly Controller (Respects Free OrbitControls & Fixed Zoom)
// ============================================================================

const CameraFlyController: React.FC<{
  targetPos: [number, number, number] | null;
  controlsRef: React.RefObject<OrbitControlsImpl>;
  isTransitioningRef: React.MutableRefObject<boolean>;
}> = ({ targetPos, controlsRef, isTransitioningRef }) => {
  const { camera } = useThree();
  const transitionStartRef = useRef<number>(0);
  const prevTargetPosRef = useRef<[number, number, number] | null>(null);

  useEffect(() => {
    // When targetPos changes, trigger smooth camera transition
    if (targetPos !== prevTargetPosRef.current) {
      prevTargetPosRef.current = targetPos;
      transitionStartRef.current = performance.now();
      isTransitioningRef.current = true;
    }
  }, [targetPos, isTransitioningRef]);

  useFrame((_, delta) => {
    if (!controlsRef.current || !isTransitioningRef.current) return;

    const elapsed = performance.now() - transitionStartRef.current;
    // Stop auto-lerping after 1.2 seconds so user has 100% free zoom & pan control
    if (elapsed > 1200) {
      isTransitioningRef.current = false;
      return;
    }

    if (targetPos) {
      const desiredLookAt = new THREE.Vector3(targetPos[0], targetPos[1] + 0.6, targetPos[2]);
      controlsRef.current.target.lerp(desiredLookAt, delta * 4.0);

      const desiredCamPos = new THREE.Vector3(
        targetPos[0] + 5.5,
        targetPos[1] + 5.5,
        targetPos[2] + 6.0
      );
      camera.position.lerp(desiredCamPos, delta * 3.5);

      if (camera.position.distanceTo(desiredCamPos) < 0.08) {
        camera.position.copy(desiredCamPos);
        controlsRef.current.target.copy(desiredLookAt);
        isTransitioningRef.current = false;
      }
    } else {
      // Reset view to expansive overview
      const defaultLookAt = new THREE.Vector3(1.5, 1.2, 0.5);
      controlsRef.current.target.lerp(defaultLookAt, delta * 3.0);

      const defaultCamPos = new THREE.Vector3(16.5, 18.0, 16.5);
      camera.position.lerp(defaultCamPos, delta * 2.8);

      if (camera.position.distanceTo(defaultCamPos) < 0.1) {
        camera.position.copy(defaultCamPos);
        controlsRef.current.target.copy(defaultLookAt);
        isTransitioningRef.current = false;
      }
    }
  });

  return null;
};

// ============================================================================
// Interactive 3D Scene Content
// ============================================================================

const SceneContent: React.FC<{
  nodes: RoadmapNodeItem[];
  subZones?: RoadmapNodeItem[];
  selectedNode: RoadmapNodeItem | null;
  onSelectNode: (node: RoadmapNodeItem) => void;
  animatingTransition?: {
    fromIndex: number;
    toIndex: number;
    onComplete?: () => void;
  } | null;
  controlsRef: React.RefObject<OrbitControlsImpl>;
  cameraTarget: [number, number, number] | null;
  isTransitioningRef: React.MutableRefObject<boolean>;
  user?: UserProfile | null;
  stats?: PlayerStats | null;
  isModalOpen?: boolean;
}> = ({
  nodes,
  subZones,
  selectedNode,
  onSelectNode,
  animatingTransition,
  controlsRef,
  cameraTarget,
  isTransitioningRef,
  user,
  isModalOpen = false,
}) => {
  const completedCount = nodes.filter((n) => n.status === 'completed' || n.status === 'bypassed').length;

  // Active Index
  const activeIndex = useMemo(() => {
    const idx = nodes.findIndex((n) => n.status === 'active' || n.status === 'available');
    return idx >= 0 ? idx : Math.min(completedCount, nodes.length - 1);
  }, [nodes, completedCount]);

  // Dynamic Node Positions
  const nodePositions = useMemo(() => {
    return nodes.map((node) => {
      if (node.position3D && Array.isArray(node.position3D) && node.position3D.length === 3) {
        return node.position3D;
      }
      return DEFAULT_LEVEL_POSITIONS[node.id] || [node.order * 2.6 - 7, 0.4 + node.order * 0.35, (node.order % 2 === 0 ? 1 : -1) * 1.5];
    });
  }, [nodes]);

  // Construct Catmull-Rom Spline Curve through nodes
  const curve = useMemo(() => {
    if (nodePositions.length < 2) return null;
    const vectors = nodePositions.map((p) => new THREE.Vector3(p[0], p[1] + 0.35, p[2]));
    return new THREE.CatmullRomCurve3(vectors, false, 'catmullrom', 0.25);
  }, [nodePositions]);

  // Explorer Character Position & Kinematics
  const [characterPos, setCharacterPos] = useState<[number, number, number]>(() => {
    const defaultPos = nodePositions[activeIndex] || [0, 1.2, 0];
    return [defaultPos[0], defaultPos[1] + 0.32, defaultPos[2]];
  });
  const [characterAnim, setCharacterAnim] = useState<CharacterAnimationState>('idle');
  const [targetLookAt, setTargetLookAt] = useState<[number, number, number] | undefined>(undefined);

  // Sync character position when not animating
  useEffect(() => {
    if (!animatingTransition && nodePositions[activeIndex]) {
      const p = nodePositions[activeIndex];
      setCharacterPos([p[0], p[1] + 0.32, p[2]]);
      setCharacterAnim('idle');
    }
  }, [activeIndex, animatingTransition, nodePositions]);

  // Handle mission completion walk animation along the spline curve
  useEffect(() => {
    if (!animatingTransition || !curve) return;

    const { fromIndex, toIndex, onComplete } = animatingTransition;
    const duration = 2800; // ms
    const startTime = performance.now();
    let isCancelled = false;

    const totalNodes = Math.max(1, nodePositions.length - 1);
    const startT = Math.min(1, Math.max(0, fromIndex / totalNodes));
    const endT = Math.min(1, Math.max(0, toIndex / totalNodes));

    setCharacterAnim('walk');

    const animate = (now: number) => {
      if (isCancelled) return;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      const ease =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      const currentT = startT + (endT - startT) * ease;

      const point = curve.getPointAt(currentT);
      const nextT = Math.min(1, currentT + 0.02);
      const forwardPoint = curve.getPointAt(nextT);

      setCharacterPos([point.x, point.y, point.z]);
      setTargetLookAt([forwardPoint.x, forwardPoint.y, forwardPoint.z]);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCharacterAnim('celebrate');
        soundFx.playCelebrate();
        setTimeout(() => {
          if (!isCancelled) {
            setCharacterAnim('idle');
            if (onComplete) onComplete();
          }
        }, 2200);
      }
    };

    const animFrame = requestAnimationFrame(animate);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(animFrame);
    };
  }, [animatingTransition, activeIndex, curve, nodePositions]);

  const deptKey = user?.selectedDepartmentId || 'dept_swe';
  const deptAccent = DEPT_COLORS[deptKey] || '#10B981';
  const hasAura = user?.virtualIdStage === 'dept_voyager' || user?.virtualIdStage === 'department_specialist' || user?.virtualIdStage === 'campus_legend';

  return (
    <>
      {/* Dynamic Lighting */}
      <ambientLight color="#38BDF8" intensity={1.5} />
      <directionalLight
        position={[16, 26, 16]}
        intensity={2.8}
        color="#FFFFFF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={55}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
      />
      <pointLight position={[0, 4, 0]} intensity={1.5} color="#53B8FF" distance={22} />
      <pointLight position={[characterPos[0], characterPos[1] + 2, characterPos[2]]} intensity={1.2} color="#A3F36B" distance={8} />

      {/* Floating Low-Poly Clouds */}
      <FloatingDioramaClouds />

      {/* Luminous Celestial Winter Moon & Moonlight */}
      <GlowingWinterMoon />

      {/* Realistic Winter Snowfall Particles */}
      <WinterSnowfallParticles count={650} />

      {/* Animated Low-Poly Campus Birds */}
      <AnimatedCampusBirds />

      {/* Expansive Campus Diorama Base */}
      <CampusCrossroadsDioramaBase />

      {/* Camera Fly Controller */}
      <CameraFlyController
        targetPos={cameraTarget}
        controlsRef={controlsRef}
        isTransitioningRef={isTransitioningRef}
      />

      {/* Spline Path */}
      {nodePositions.length >= 2 && (
        <RoadmapPath3D
          points={nodePositions}
          completedCount={completedCount}
        />
      )}

      {/* 8 Official Level Islands */}
      {nodes.map((node, idx) => {
        const pos = nodePositions[idx] || [idx * 2.5 - 7, 0.4 + idx * 0.35, 0];
        const isSelected = selectedNode?.id === node.id;
        const isCurrent = idx === activeIndex;

        return (
          <RoadmapNode3D
            key={node.id}
            node={node}
            position={pos}
            isSelected={isSelected}
            isCurrentLocation={isCurrent}
            onSelect={onSelectNode}
            isModalOpen={isModalOpen}
          />
        );
      })}

      {/* Level 4 Campus Life Sub-Zone Satellites (Generously Spaced & Decorated) */}
      {LEVEL_4_SUBZONES.map((sub) => {
        const matchedSub = subZones?.find((s) => s.id === sub.id);
        const isSelected = selectedNode?.id === sub.id || selectedNode?.title === sub.title;
        const isCompleted = matchedSub?.status === 'completed';

        const triggerSelect = () => {
          soundFx.playNodeClick();
          const targetNode: RoadmapNodeItem = matchedSub || {
            id: sub.id,
            order: 4,
            title: sub.title,
            titleEn: sub.title,
            titleBn: '',
            subtitle: 'Campus Life Hub Satellite • Level 4',
            description: 'Explore verified campus landmark and solve domain challenge.',
            status: 'available',
            state: 'available',
            position3D: sub.pos,
            isSubZone: true,
            rewardXP: 100,
            xpReward: 100,
            requiredMissionIds: [],
            prerequisiteNodeIds: [],
          };
          onSelectNode(targetNode);
        };

        return (
          <group
            key={sub.id}
            position={sub.pos}
            onClick={(e) => {
              e.stopPropagation();
              triggerSelect();
            }}
          >
            {/* Base Pedestal */}
            <mesh position={[0, 0.12, 0]} castShadow>
              <cylinderGeometry args={[0.7, 0.85, 0.25, 20]} />
              <meshStandardMaterial color={isSelected ? '#2A4365' : '#1E3148'} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.6, 0.7, 20]} />
              <meshBasicMaterial color={isCompleted ? '#A3F36B' : sub.color} />
            </mesh>

            {/* Custom 3D Landmark Geometry */}
            {sub.id === 'sub_4_1_labs' && <LabsLandmarkModel />}
            {sub.id === 'sub_4_3_halls' && <HallsLandmarkModel />}
            {sub.id === 'sub_4_4_green_zone' && <ZooLandmarkModel />}
            {sub.id === 'sub_4_5_food_court' && <FoodCourtLandmarkModel />}
            {sub.id === 'sub_4_6_mosque' && <MosqueLandmarkModel />}
            {sub.id === 'sub_4_7_sports' && <SportsLandmarkModel />}

            {/* Smart, Compact 3D Pin (Completely Hidden when Modal is Open) */}
            {!isModalOpen && (
              <Html position={[0, 1.25, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'auto' }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerSelect();
                  }}
                  className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-full shadow-lg border backdrop-blur-md transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1A2C] border-questLime text-questLime scale-105 shadow-[0_0_15px_rgba(163,243,107,0.4)]'
                      : isCompleted
                      ? 'bg-[#0E1A2C]/90 hover:bg-[#142336] border-[#A3F36B]/60 text-slate-100 hover:border-questLime hover:scale-105'
                      : 'bg-[#0E1A2C]/90 hover:bg-[#142336] border-[#53B8FF]/60 text-slate-100 hover:border-questLime hover:scale-105'
                  }`}
                >
                  <span className="text-sm shrink-0">{isCompleted ? '✓' : sub.icon}</span>
                  <span className="text-[11px] font-bold whitespace-nowrap">{sub.title}</span>
                </button>
              </Html>
            )}
          </group>
        );
      })}

      {/* 3D Explorer Character Mascot */}
      <ExplorerCharacter3D
        position={characterPos}
        animationState={characterAnim}
        targetLookAt={targetLookAt}
        departmentAccent={deptAccent}
        hasAura={hasAura}
        isModalOpen={isModalOpen}
      />
    </>
  );
};

// ============================================================================
// Dynamic Responsive Camera Adjuster (Ensures Full Island Visibility on Mobile)
// ============================================================================

const ResponsiveCameraAdjuster: React.FC = () => {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    // On mobile portrait (aspect < 0.75), widen FOV to 60 so entire campus archipelago fits without cutoff
    // On tablet portrait (aspect < 1.0), set FOV to 54
    // On landscape / desktop, use standard 42
    const targetFov = aspect < 0.75 ? 60 : aspect < 1.0 ? 54 : aspect < 1.3 ? 48 : 42;
    if (camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(camera.fov - targetFov) > 0.5) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }
  }, [size.width, size.height, camera]);

  return null;
};

// ============================================================================
// Main Roadmap 3D Scene View & HUD
// ============================================================================

export const Roadmap3DScene: React.FC<Roadmap3DSceneProps> = ({
  nodes,
  subZones,
  selectedNode,
  onSelectNode,
  animatingTransition,
  onSkipAnimation,
  user,
  stats,
  isModalOpen = false,
}) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isTransitioningRef = useRef<boolean>(false);
  const [focusedTarget, setFocusedTarget] = useState<[number, number, number] | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => soundFx.isMuted());
  const [isTheaterMode, setIsTheaterMode] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Next recommended milestone for Guide Me Next compass
  const nextMilestone = useMemo(() => {
    return (
      nodes.find((n) => n.status === 'active' || n.status === 'available') ||
      nodes[nodes.length - 1]
    );
  }, [nodes]);

  const handleFocusNode = (node: RoadmapNodeItem) => {
    soundFx.playFlyIn();
    const pos =
      node.position3D ||
      DEFAULT_LEVEL_POSITIONS[node.id] ||
      [0, 0, 0];
    setFocusedTarget(pos);
    onSelectNode(node);
  };

  const handleFocusSubZone = (sub: typeof LEVEL_4_SUBZONES[0]) => {
    soundFx.playFlyIn();
    setFocusedTarget(sub.pos);
    const matchedSub = subZones?.find((s) => s.id === sub.id);
    const target: RoadmapNodeItem = matchedSub || {
      id: sub.id,
      order: 4,
      title: sub.title,
      titleEn: sub.title,
      titleBn: '',
      subtitle: `Campus Life Hub Satellite • Level 4`,
      description: 'Explore verified campus landmark and solve domain challenge.',
      status: 'available',
      state: 'available',
      position3D: sub.pos,
      isSubZone: true,
      rewardXP: 100,
      xpReward: 100,
      requiredMissionIds: [],
      prerequisiteNodeIds: [],
    };
    onSelectNode(target);
  };

  const handleResetOverview = () => {
    soundFx.playFlyIn();
    setFocusedTarget(null);
  };

  const handleToggleSound = () => {
    const state = soundFx.toggleMute();
    setIsMuted(state);
  };

  const handleGuideMeNext = () => {
    if (nextMilestone) {
      handleFocusNode(nextMilestone);
    }
  };

  // Reliable, Smooth Zoom In (+)
  const handleZoomIn = () => {
    if (controlsRef.current) {
      isTransitioningRef.current = false; // Stop any ongoing camera lerp
      const controls = controlsRef.current;
      const camera = controls.object as THREE.PerspectiveCamera;
      const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
      const currentDist = offset.length();
      if (currentDist > 4.5) {
        offset.setLength(Math.max(4.5, currentDist * 0.75)); // Smooth zoom in
        camera.position.copy(controls.target).add(offset);
        controls.update();
        soundFx.playNodeClick();
      }
    }
  };

  // Reliable, Smooth Zoom Out (-)
  const handleZoomOut = () => {
    if (controlsRef.current) {
      isTransitioningRef.current = false; // Stop any ongoing camera lerp
      const controls = controlsRef.current;
      const camera = controls.object as THREE.PerspectiveCamera;
      const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
      const currentDist = offset.length();
      if (currentDist < 42.0) {
        offset.setLength(Math.min(42.0, currentDist * 1.3)); // Smooth zoom out
        camera.position.copy(controls.target).add(offset);
        controls.update();
        soundFx.playNodeClick();
      }
    }
  };

  return (
    <div
      style={{ touchAction: 'none' }}
      className={`select-none transition-all duration-300 ${
        isTheaterMode
          ? 'fixed inset-0 z-40 bg-[#070D18] flex flex-col p-2 sm:p-5 w-screen h-screen'
          : 'relative w-full h-[540px] sm:h-[660px] lg:h-[720px] rounded-game-2xl overflow-hidden bg-gradient-to-b from-[#09111E] to-[#0D182A] border-2 border-slateSurface-border shadow-2xl'
      }`}
    >
      {/* ---------------------------------------------------------------- */}
      {/* Translucent RPG Game HUD Overlay (Toggleable for 1-Tap Full Immersion) */}
      {/* ---------------------------------------------------------------- */}

      {/* Floating 1-Tap Re-Open Pill when HUD is hidden on mobile */}
      {!showHud && (
        <button
          onClick={() => setShowHud(true)}
          className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-midnight/90 border border-questLime text-questLime text-xs font-extrabold shadow-lime-glow backdrop-blur-md pointer-events-auto transition-transform active:scale-95"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Show HUD</span>
        </button>
      )}

      {showHud && (
        <>
          {/* Top Left: Mini Virtual DIU ID Card Pill (Compact on mobile) */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center space-x-2 sm:space-x-3 p-1.5 sm:p-2.5 rounded-game-lg bg-midnight/85 border border-slateSurface-border backdrop-blur-md shadow-lg pointer-events-auto">
            <div className="relative shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slateSurface border-2 border-questLime flex items-center justify-center font-extrabold text-xs sm:text-sm text-questLime shadow-lime-glow-sm">
                {user?.avatarId || 'EX'}
              </div>
              {user?.isDiuVerified && (
                <span className="absolute -bottom-1 -right-1 bg-questLime text-midnight-900 rounded-full p-0.5 border border-midnight">
                  <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </span>
              )}
            </div>

            {/* Mobile compact badge vs desktop details */}
            <div className="text-left">
              <div className="flex items-center space-x-1 sm:space-x-1.5">
                <span className="text-[11px] sm:text-xs font-black text-slate-100 font-manrope truncate max-w-[85px] sm:max-w-none">
                  {user?.username || 'Pathfinder'}
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold px-1 sm:px-1.5 py-0.2 rounded bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/30 uppercase">
                  {user?.selectedDepartmentId?.replace('dept_', '').toUpperCase() || 'SWE'}
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] text-questLime font-mono font-bold block">
                Lvl {stats?.level || 1} &bull; {stats?.rankTitle || 'Newcomer'}
              </span>
            </div>
          </div>

          {/* Top Center: 3D Breadcrumb Trail (Hidden on Mobile < 768px to prevent overlapping) */}
          <div className="hidden md:flex absolute top-4 left-1/2 -translate-x-1/2 z-20 items-center space-x-2 px-3.5 py-1.5 rounded-full bg-midnight/80 border border-slateSurface-border backdrop-blur-md text-xs pointer-events-auto shadow-md max-w-[85vw] overflow-x-auto">
            <button
              onClick={handleResetOverview}
              className="text-slate-300 hover:text-questLime flex items-center space-x-1 font-bold transition-colors shrink-0"
            >
              <span>Campus World</span>
            </button>

            {selectedNode && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="font-extrabold text-questLime truncate max-w-[140px] sm:max-w-[220px]">
                  {selectedNode.titleEn || selectedNode.title}
                </span>
              </>
            )}

            {focusedTarget && (
              <button
                onClick={handleResetOverview}
                className="ml-2 pl-2 border-l border-slate-700 text-[10px] font-bold text-discoveryBlue hover:underline flex items-center space-x-1 shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset View</span>
              </button>
            )}
          </div>

          {/* Top Right: Sound, Zoom Controls & HUD Toggle */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center space-x-1 sm:space-x-1.5 pointer-events-auto">
            {/* Toggle HUD Visibility */}
            <button
              onClick={() => setShowHud(false)}
              title="Hide HUD for Full Immersion"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-game bg-midnight/85 hover:bg-slateSurface border border-slateSurface-border text-slate-200 flex items-center justify-center transition-colors shadow-sm"
            >
              <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-300" />
            </button>

            {/* Zoom In (+) */}
            <button
              onClick={handleZoomIn}
              title="Zoom In"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-game bg-midnight/85 hover:bg-slateSurface border border-slateSurface-border text-slate-200 flex items-center justify-center transition-colors shadow-sm"
            >
              <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Zoom Out (-) */}
            <button
              onClick={handleZoomOut}
              title="Zoom Out"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-game bg-midnight/85 hover:bg-slateSurface border border-slateSurface-border text-slate-200 flex items-center justify-center transition-colors shadow-sm"
            >
              <ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Audio Mute/Unmute */}
            <button
              onClick={handleToggleSound}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-game border flex items-center justify-center transition-colors shadow-sm ${
                isMuted
                  ? 'bg-midnight/85 text-slate-500 border-slate-700'
                  : 'bg-discoveryBlue/20 text-discoveryBlue border-discoveryBlue/40'
              }`}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            </button>

            {/* Expand / Theater Mode */}
            <button
              onClick={() => setIsTheaterMode(!isTheaterMode)}
              title={isTheaterMode ? 'Exit Theater View' : 'Fullscreen Theater View'}
              className={`px-2 sm:px-2.5 h-8 sm:h-9 rounded-game border flex items-center space-x-1 sm:space-x-1.5 transition-colors shadow-sm text-xs font-bold ${
                isTheaterMode
                  ? 'bg-questLime text-midnight border-questLime'
                  : 'bg-midnight/85 text-slate-200 border-slateSurface-border hover:bg-slateSurface'
              }`}
            >
              {isTheaterMode ? <Minimize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              <span className="hidden sm:inline">{isTheaterMode ? 'Exit' : 'Theater'}</span>
            </button>
          </div>

          {/* Bottom Floating Bar: Active Objective & Pulsing "Guide Me Next" Compass */}
          <div className="absolute bottom-12 sm:bottom-14 left-2 right-2 sm:left-4 sm:right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 p-2 sm:p-3 rounded-game-xl bg-midnight/90 border border-slateSurface-border backdrop-blur-md shadow-2xl pointer-events-auto">
            <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto overflow-hidden">
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-questLime/20 border border-questLime flex items-center justify-center text-questLime shrink-0 animate-pulse">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-left overflow-hidden">
                <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Active Objective
                </span>
                <span className="text-[11px] sm:text-xs font-extrabold text-slate-100 line-clamp-1">
                  {nextMilestone?.titleEn || nextMilestone?.title || 'Explore the 3D Campus World'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
              {animatingTransition && onSkipAnimation && (
                <button
                  onClick={onSkipAnimation}
                  className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-amber-300 text-[11px] sm:text-xs font-bold border border-amber-400/40 flex items-center justify-center space-x-1 transition-transform active:scale-95 shrink-0"
                >
                  <FastForward className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>Skip</span>
                </button>
              )}

              <button
                onClick={handleGuideMeNext}
                className="flex-1 sm:flex-initial px-3 py-1.5 sm:px-4 sm:py-2 rounded-game bg-questLime hover:bg-questLime-hover text-midnight-900 text-xs font-extrabold shadow-lime-glow flex items-center justify-center space-x-1.5 transition-transform active:scale-95 shrink-0"
              >
                <span>Guide Me Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bottom Horizontal Quick-Jump Bar (Effortless 1-Click Zone Navigation) */}
          <div className="absolute bottom-1.5 sm:bottom-2 left-2 right-2 sm:left-4 sm:right-4 z-20 flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-1 px-2 rounded-game-lg bg-midnight/90 border border-slate-800/80 backdrop-blur-md text-xs pointer-events-auto scrollbar-none shadow-lg">
            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1 shrink-0 mr-1">
              <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-discoveryBlue" />
              <span>Jump:</span>
            </span>

            {/* Level Islands */}
            {nodes.map((node) => (
              <button
                key={node.id}
                onClick={() => handleFocusNode(node)}
                className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold whitespace-nowrap transition-colors shrink-0 border ${
                  selectedNode?.id === node.id
                    ? 'bg-discoveryBlue text-midnight border-discoveryBlue shadow-sm'
                    : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 border-slate-700/60'
                }`}
              >
                L{node.order}
              </button>
            ))}

            <span className="h-3 w-px bg-slate-700 shrink-0 mx-0.5 sm:mx-1" />

            {/* Sub-Zones */}
            {LEVEL_4_SUBZONES.map((sub) => (
              <button
                key={sub.id}
                onClick={() => handleFocusSubZone(sub)}
                className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold whitespace-nowrap transition-colors shrink-0 flex items-center gap-1 border ${
                  selectedNode?.title === sub.title
                    ? 'bg-questLime text-midnight border-questLime shadow-sm'
                    : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 border-slate-700/60'
                }`}
              >
                <span>{sub.icon}</span>
                <span>{sub.title.replace(' Cluster', '').replace(' & CPC 4-Wings', '').replace(' Halls', '').replace('DIU Central ', '')}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* React Three Fiber 3D Canvas */}
      {/* ---------------------------------------------------------------- */}
      <Canvas
        shadows
        camera={{ position: [16.5, 18.0, 16.5], fov: 42 }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <ResponsiveCameraAdjuster />
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.06}
          minDistance={4.5}
          maxDistance={46.0}
          maxPolarAngle={Math.PI / 2.05}
          minPolarAngle={Math.PI / 7}
          touches={{
            ONE: THREE.TOUCH.ROTATE,
            TWO: THREE.TOUCH.DOLLY_PAN,
          }}
          onStart={() => {
            isTransitioningRef.current = false; // User manually dragging/zooming immediately cancels camera lerp
          }}
        />
        <SceneContent
          nodes={nodes}
          subZones={subZones}
          selectedNode={selectedNode}
          onSelectNode={handleFocusNode}
          animatingTransition={animatingTransition}
          controlsRef={controlsRef}
          cameraTarget={focusedTarget}
          isTransitioningRef={isTransitioningRef}
          user={user}
          stats={stats}
          isModalOpen={isModalOpen}
        />
      </Canvas>
    </div>
  );
};
