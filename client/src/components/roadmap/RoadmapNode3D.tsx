import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { RoadmapNodeItem } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface RoadmapNode3DProps {
  node: RoadmapNodeItem;
  position: [number, number, number];
  isSelected: boolean;
  isCurrentLocation: boolean;
  onSelect: (node: RoadmapNodeItem) => void;
  isModalOpen?: boolean;
}

export const RoadmapNode3D: React.FC<RoadmapNode3DProps> = ({
  node,
  position,
  isSelected,
  isCurrentLocation,
  onSelect,
  isModalOpen = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const gemRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const status = node.status; // 'completed' | 'active' | 'available' | 'bypassed' | 'locked'

  // Node theme color depending on state
  let mainColor = '#334155';
  let emissiveColor = '#1E293B';
  let badgeSymbol = '🔒';

  if (status === 'completed') {
    mainColor = '#A3F36B';
    emissiveColor = '#59A62E';
    badgeSymbol = '✓';
  } else if (status === 'bypassed') {
    mainColor = '#F59E0B';
    emissiveColor = '#D97706';
    badgeSymbol = '⚡';
  } else if (status === 'active' || isCurrentLocation) {
    mainColor = '#53B8FF';
    emissiveColor = '#2563EB';
    badgeSymbol = '★';
  } else if (status === 'available') {
    mainColor = '#38BDF8';
    emissiveColor = '#0284C7';
    badgeSymbol = '✦';
  }

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Floating gem animation
    if (gemRef.current) {
      gemRef.current.position.y = 0.9 + Math.sin(t * 2 + position[0]) * 0.1;
      gemRef.current.rotation.y += 0.02;
    }

    // Active ring pulsation
    if (ringRef.current && (status === 'active' || isCurrentLocation)) {
      const scale = 1 + Math.sin(t * 3.5) * 0.12;
      ringRef.current.scale.set(scale, scale, 1);
    }
  });

  const showFullDetails = hovered || isSelected || isCurrentLocation;

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        soundFx.playNodeClick();
        onSelect(node);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Platform Pedestal / Island Base */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.85, 1.05, 0.32, 28]} />
        <meshStandardMaterial
          color={isSelected ? '#2A4365' : '#172A42'}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>

      {/* Outer Illuminated Bezel Rim */}
      <mesh position={[0, 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.72, 0.85, 28]} />
        <meshStandardMaterial
          color={mainColor}
          emissive={emissiveColor}
          emissiveIntensity={status === 'completed' || isSelected ? 0.95 : status === 'bypassed' ? 0.8 : 0.4}
        />
      </mesh>

      {/* Inner Stepping Platform */}
      <mesh position={[0, 0.335, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.7, 28]} />
        <meshStandardMaterial color="#0F172A" roughness={0.6} />
      </mesh>

      {/* Pulsing Active Halo Ring */}
      {(status === 'active' || isCurrentLocation) && (
        <mesh ref={ringRef} position={[0, 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.95, 1.15, 28]} />
          <meshBasicMaterial color="#53B8FF" transparent opacity={0.6} />
        </mesh>
      )}

      {/* Floating 3D Milestone Emblem / Gem */}
      {status === 'completed' && (
        <mesh ref={gemRef} castShadow>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color="#A3F36B"
            emissive="#A3F36B"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      )}

      {status === 'bypassed' && (
        <mesh ref={gemRef} castShadow>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#FCD34D"
            emissive="#F59E0B"
            emissiveIntensity={0.8}
            roughness={0.3}
          />
        </mesh>
      )}

      {status === 'available' && (
        <mesh ref={gemRef} castShadow>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#53B8FF"
            emissive="#53B8FF"
            emissiveIntensity={0.7}
            roughness={0.3}
          />
        </mesh>
      )}

      {status === 'locked' && (
        <mesh position={[0, 0.65, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.28, 16]} />
          <meshStandardMaterial color="#334155" roughness={0.7} metalness={0.3} />
        </mesh>
      )}

      {/* Smart 3D Floating Label (Hidden when modal inspector is open) */}
      {!isModalOpen && (
        <Html
          position={[0, showFullDetails ? 1.6 : 1.25, 0]}
          center
          zIndexRange={[8, 0]}
          style={{ pointerEvents: 'none', transition: 'all 0.15s ease-out' }}
        >
          <div
            className={`flex flex-col items-center select-none transition-all duration-150 ${
              showFullDetails ? 'scale-100 z-20' : 'scale-90 opacity-90'
            }`}
          >
            {showFullDetails ? (
              /* Expanded Interactive Card (Clean, Fixed-Size, Non-Overlapping) */
              <div
                className={`px-2.5 py-1 rounded-game-md shadow-xl border backdrop-blur-md flex flex-col items-center text-center max-w-[210px] pointer-events-auto cursor-pointer ${
                  status === 'completed'
                    ? 'bg-[#0E1A2C]/95 text-[#A3F36B] border-[#A3F36B]/80 shadow-[0_0_15px_rgba(163,243,107,0.3)]'
                    : status === 'bypassed'
                    ? 'bg-[#0E1A2C]/95 text-amber-300 border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                    : status === 'active' || isCurrentLocation
                    ? 'bg-[#0E1A2C]/95 text-[#53B8FF] border-[#53B8FF] shadow-[0_0_15px_rgba(83,184,255,0.35)]'
                    : status === 'available'
                    ? 'bg-[#0E1A2C]/95 text-cyan-200 border-cyan-400'
                    : 'bg-[#0E1A2C]/90 text-slate-300 border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-[11px] font-black leading-tight truncate max-w-[195px]">
                  <span>{badgeSymbol}</span>
                  <span className="truncate">{node.titleEn || node.title}</span>
                </div>
                <span className="text-[9px] text-slate-400 font-medium truncate max-w-[195px] mt-0.5">
                  {status === 'bypassed' ? 'Running Student Auto-Bypass' : node.subtitle}
                </span>
              </div>
            ) : (
              /* Compact Non-Overlapping Level Indicator */
              <div
                className={`px-2 py-0.5 rounded-full flex items-center gap-1 font-extrabold text-[10px] shadow-lg border backdrop-blur-md ${
                  status === 'completed'
                    ? 'bg-[#0E1A2C]/90 text-[#A3F36B] border-[#A3F36B]/60'
                    : status === 'bypassed'
                    ? 'bg-[#0E1A2C]/90 text-amber-300 border-amber-500/60'
                    : status === 'active' || isCurrentLocation
                    ? 'bg-[#0E1A2C]/90 text-[#53B8FF] border-[#53B8FF]/80 shadow-[0_0_10px_rgba(83,184,255,0.3)]'
                    : status === 'available'
                    ? 'bg-[#0E1A2C]/90 text-cyan-300 border-cyan-400/50'
                    : 'bg-[#0E1A2C]/80 text-slate-400 border-slate-700'
                }`}
              >
                <span>{badgeSymbol}</span>
                <span>L{node.order}</span>
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
};
