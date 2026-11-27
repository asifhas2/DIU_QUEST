import React, { useMemo } from 'react';
import * as THREE from 'three';

interface RoadmapPath3DProps {
  points: [number, number, number][];
  completedCount: number; // How many nodes are completed (from 0 to points.length)
}

export const RoadmapPath3D: React.FC<RoadmapPath3DProps> = ({ points, completedCount }) => {
  // Construct Catmull-Rom Spline Curve through all nodes
  const { fullCurve, completedCurve, lockedCurve, steppingPoints } = useMemo(() => {
    if (points.length < 2) {
      return { fullCurve: null, completedCurve: null, lockedCurve: null, steppingPoints: [] };
    }

    const vectors = points.map((p) => new THREE.Vector3(p[0], p[1] + 0.12, p[2]));
    const full = new THREE.CatmullRomCurve3(vectors, false, 'catmullrom', 0.25);

    // Completed segment curve
    let comp = null;
    if (completedCount >= 2) {
      const compVectors = vectors.slice(0, completedCount);
      comp = new THREE.CatmullRomCurve3(compVectors, false, 'catmullrom', 0.25);
    }

    // Remaining locked segment curve
    let locked = null;
    const startIndex = Math.max(0, completedCount - 1);
    if (startIndex < vectors.length - 1) {
      const lockedVectors = vectors.slice(startIndex);
      locked = new THREE.CatmullRomCurve3(lockedVectors, false, 'catmullrom', 0.25);
    }

    // Generate intermediate stepping waypoints along the curve
    const steps: { pos: [number, number, number]; isDone: boolean }[] = [];
    const numSteps = 24;
    for (let i = 1; i < numSteps; i++) {
      const t = i / numSteps;
      const pt = full.getPointAt(t);
      const isDone = t <= completedCount / points.length;
      steps.push({ pos: [pt.x, pt.y - 0.04, pt.z], isDone });
    }

    return { fullCurve: full, completedCurve: comp, lockedCurve: locked, steppingPoints: steps };
  }, [points, completedCount]);

  if (!fullCurve) return null;

  return (
    <group>
      {/* Base Guideway / Stepping Track Tube (Muted Deep Navy) */}
      {lockedCurve && (
        <mesh receiveShadow>
          <tubeGeometry args={[lockedCurve, 64, 0.11, 12, false]} />
          <meshStandardMaterial
            color="#1E3148"
            roughness={0.5}
            metalness={0.3}
          />
        </mesh>
      )}

      {/* Illuminated Completed Quest Segment (Vibrant Quest Lime Glow) */}
      {completedCurve && (
        <mesh>
          <tubeGeometry args={[completedCurve, 64, 0.14, 12, false]} />
          <meshStandardMaterial
            color="#A3F36B"
            emissive="#A3F36B"
            emissiveIntensity={0.85}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      )}

      {/* Stepping Waypoint Discs along the curve */}
      {steppingPoints.map((s, idx) => (
        <mesh key={idx} position={s.pos}>
          <cylinderGeometry args={[0.16, 0.18, 0.05, 12]} />
          <meshStandardMaterial
            color={s.isDone ? '#A3F36B' : '#2D4563'}
            emissive={s.isDone ? '#A3F36B' : '#142336'}
            emissiveIntensity={s.isDone ? 0.7 : 0.2}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
};
