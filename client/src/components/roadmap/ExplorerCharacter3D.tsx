import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

export type CharacterAnimationState = 'idle' | 'walk' | 'celebrate' | 'point';

interface ExplorerCharacterProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  animationState?: CharacterAnimationState;
  targetLookAt?: [number, number, number] | null;
  departmentAccent?: string;
  hasAura?: boolean;
  isModalOpen?: boolean;
}

/**
 * Procedural Stylized 3D DIU Pathfinder Mascot
 * Low-poly campus explorer with hoodie, explorer cap, backpack, dynamic procedural kinematics,
 * department-colored gear trim, and unlockable magic standing aura.
 */
const ProceduralExplorer: React.FC<{
  animationState: CharacterAnimationState;
  targetLookAt?: [number, number, number] | null;
  departmentAccent?: string;
  hasAura?: boolean;
  isModalOpen?: boolean;
}> = ({ animationState, targetLookAt, departmentAccent = '#A3F36B', hasAura = false, isModalOpen = false }) => {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const auraRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Particle positions for celebration
  const [particleGeo] = useState(() => {
    const geo = new THREE.BufferGeometry();
    const count = 35;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorA = new THREE.Color('#A3F36B');
    const colorB = new THREE.Color('#53B8FF');
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1.5;
      positions[i * 3 + 1] = Math.random() * 2 + 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;

      const chosenColor = Math.random() > 0.5 ? colorA : colorB;
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  });

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (!groupRef.current) return;

    if (animationState === 'idle') {
      // Gentle breathing & bobbing
      groupRef.current.position.y = Math.sin(t * 2.5) * 0.04;
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.2) * 0.15;
        headRef.current.rotation.x = Math.sin(t * 2.0) * 0.05;
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = 0;
        rightLegRef.current.rotation.x = 0;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = Math.sin(t * 2.5) * 0.08;
        rightArmRef.current.rotation.x = -Math.sin(t * 2.5) * 0.08;
      }
      if (particlesRef.current) {
        particlesRef.current.visible = false;
      }
    } else if (animationState === 'walk') {
      // Rhythmic marching kinematics
      const walkSpeed = 9;
      groupRef.current.position.y = Math.abs(Math.sin(t * walkSpeed)) * 0.08;
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(t * walkSpeed) * 0.55;
        rightLegRef.current.rotation.x = -Math.sin(t * walkSpeed) * 0.55;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -Math.sin(t * walkSpeed) * 0.6;
        rightArmRef.current.rotation.x = Math.sin(t * walkSpeed) * 0.6;
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * walkSpeed * 0.5) * 0.1;
      }
      if (particlesRef.current) {
        particlesRef.current.visible = false;
      }
    } else if (animationState === 'celebrate') {
      // Victory high jumps & 360 spin
      const jumpTime = t * 6;
      groupRef.current.position.y = Math.max(0, Math.sin(jumpTime)) * 0.45;
      groupRef.current.rotation.y += delta * 4;

      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -2.6 + Math.sin(t * 8) * 0.3;
        leftArmRef.current.rotation.z = -0.4;
        rightArmRef.current.rotation.x = -2.6 + Math.cos(t * 8) * 0.3;
        rightArmRef.current.rotation.z = 0.4;
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = 0.3;
        rightLegRef.current.rotation.x = -0.3;
      }
      if (particlesRef.current) {
        particlesRef.current.visible = true;
        particlesRef.current.rotation.y += delta * 1.5;
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < posAttr.count; i++) {
          let y = posAttr.getY(i) + delta * 0.8;
          if (y > 2.8) y = 0.6;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
      }
    } else if (animationState === 'point') {
      // Pointing forward to next node
      groupRef.current.position.y = 0;
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -1.6;
        rightArmRef.current.rotation.z = 0.2;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = 0;
        leftArmRef.current.rotation.z = 0;
      }
      if (particlesRef.current) {
        particlesRef.current.visible = false;
      }
    }

    // Rotate aura ring if present
    if (auraRef.current) {
      auraRef.current.rotation.z += delta * 1.5;
      const pulse = 1 + Math.sin(t * 3.5) * 0.08;
      auraRef.current.scale.set(pulse, pulse, 1);
    }

    // Orient towards target look-at if provided and not spinning
    if (targetLookAt && animationState !== 'celebrate') {
      const targetVec = new THREE.Vector3(...targetLookAt);
      const currentPos = new THREE.Vector3();
      groupRef.current.getWorldPosition(currentPos);
      const angle = Math.atan2(targetVec.x - currentPos.x, targetVec.z - currentPos.z);
      groupRef.current.rotation.y = angle;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Shadow Disc */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.35, 24]} />
        <meshBasicMaterial color="#000000" opacity={0.35} transparent />
      </mesh>

      {/* Rotating Magic Aura Ring (Unlocked for Stage Upgrades) */}
      {hasAura && (
        <mesh ref={auraRef} position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.54, 32]} />
          <meshBasicMaterial color={departmentAccent} transparent opacity={0.85} />
        </mesh>
      )}

      {/* Torso / Campus Varsity Hoodie */}
      <mesh ref={bodyRef} position={[0, 0.58, 0]} castShadow>
        <boxGeometry args={[0.38, 0.42, 0.26]} />
        <meshStandardMaterial color="#1E3148" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Department-Tailored Chest Accent Strip */}
      <mesh position={[0, 0.58, 0.132]}>
        <planeGeometry args={[0.22, 0.08]} />
        <meshBasicMaterial color={departmentAccent} />
      </mesh>

      {/* Explorer Backpack */}
      <mesh position={[0, 0.6, -0.17]} castShadow>
        <boxGeometry args={[0.28, 0.32, 0.16]} />
        <meshStandardMaterial color="#0F172A" roughness={0.6} />
      </mesh>
      {/* Rolled Bedroll on top of backpack */}
      <mesh position={[0, 0.78, -0.17]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.32, 16]} />
        <meshStandardMaterial color={departmentAccent} roughness={0.5} />
      </mesh>

      {/* Head & Cap Group */}
      <group ref={headRef} position={[0, 0.94, 0]}>
        {/* Face / Head */}
        <mesh castShadow>
          <sphereGeometry args={[0.2, 20, 20]} />
          <meshStandardMaterial color="#FED7AA" roughness={0.5} />
        </mesh>
        {/* Stylized Explorer Visor / Cap */}
        <mesh position={[0, 0.12, -0.02]} castShadow>
          <sphereGeometry args={[0.21, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
          <meshStandardMaterial color={departmentAccent} roughness={0.3} metalness={0.2} />
        </mesh>
        {/* Cap Visor Brim */}
        <mesh position={[0, 0.1, 0.18]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.26, 0.03, 0.14]} />
          <meshStandardMaterial color="#1E3148" roughness={0.4} />
        </mesh>
        {/* Stylized Eyes */}
        <mesh position={[-0.07, 0.02, 0.18]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#101B2D" />
        </mesh>
        <mesh position={[0.07, 0.02, 0.18]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#101B2D" />
        </mesh>
      </group>

      {/* Left Arm */}
      <mesh ref={leftArmRef} position={[-0.26, 0.58, 0]} castShadow>
        <boxGeometry args={[0.1, 0.36, 0.1]} />
        <meshStandardMaterial color="#253B56" roughness={0.4} />
      </mesh>

      {/* Right Arm */}
      <mesh ref={rightArmRef} position={[0.26, 0.58, 0]} castShadow>
        <boxGeometry args={[0.1, 0.36, 0.1]} />
        <meshStandardMaterial color="#253B56" roughness={0.4} />
      </mesh>

      {/* Left Leg */}
      <mesh ref={leftLegRef} position={[-0.11, 0.22, 0]} castShadow>
        <boxGeometry args={[0.12, 0.38, 0.13]} />
        <meshStandardMaterial color="#0E1726" roughness={0.5} />
      </mesh>

      {/* Right Leg */}
      <mesh ref={rightLegRef} position={[0.11, 0.22, 0]} castShadow>
        <boxGeometry args={[0.12, 0.38, 0.13]} />
        <meshStandardMaterial color="#0E1726" roughness={0.5} />
      </mesh>

      {/* Floating Celebration Particles */}
      <points ref={particlesRef} geometry={particleGeo} visible={false}>
        <pointsMaterial size={0.07} vertexColors transparent opacity={0.9} />
      </points>

      {/* Floating Hero Player Tag */}
      {!isModalOpen && (
        <Html position={[0, 1.45, 0]} center distanceFactor={14} style={{ pointerEvents: 'none' }}>
          <div className="flex flex-col items-center">
            <div className="px-2 py-0.5 rounded-full bg-[#A3F36B] text-[#0B1320] font-black text-[10px] tracking-wider uppercase shadow-[0_0_15px_rgba(163,243,107,0.7)] border border-white/60">
              YOU
            </div>
            <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-[#A3F36B]" />
          </div>
        </Html>
      )}
    </group>
  );
};

/**
 * Drop-in Model Adapter:
 * Attempts to load custom `/models/explorer.glb` via Three.js GLTFLoader with Draco decompression.
 * If absent, falls back gracefully to `ProceduralExplorer` with 0 console spam.
 */
export const ExplorerCharacter3D: React.FC<ExplorerCharacterProps> = ({
  position,
  rotation = [0, 0, 0],
  animationState = 'idle',
  targetLookAt = null,
  departmentAccent,
  hasAura,
  isModalOpen = false,
}) => {
  const [customModel, setCustomModel] = useState<THREE.Group | null>(null);
  const [hasCustomModel, setHasCustomModel] = useState<boolean>(false);
  const customGroupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    let isMounted = true;
    const loader = new GLTFLoader();

    // Configure optional Draco loader
    try {
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
      loader.setDRACOLoader(dracoLoader);
    } catch {
      // Draco loader setup fallback
    }

    loader.load(
      '/models/explorer.glb',
      (gltf) => {
        if (!isMounted) return;
        gltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        setCustomModel(gltf.scene);
        setHasCustomModel(true);
      },
      undefined,
      () => {
        // Model not present or failed to load - safely fall back to stylized procedural mascot
        if (isMounted) {
          setHasCustomModel(false);
        }
      }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <group position={position} rotation={rotation}>
      {hasCustomModel && customModel ? (
        <group ref={customGroupRef}>
          <primitive object={customModel} scale={0.7} />
        </group>
      ) : (
        <ProceduralExplorer
          animationState={animationState}
          targetLookAt={targetLookAt}
          departmentAccent={departmentAccent}
          hasAura={hasAura}
          isModalOpen={isModalOpen}
        />
      )}
    </group>
  );
};
