import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const FUNNEL_TIERS = [
  { y: 6.2, rTop: 4.5, rBot: 3.6, h: 0.72, color: "#FF1744", emissive: "#FF1744" }, // 17L+ Forms
  { y: 4.3, rTop: 3.3, rBot: 2.5, h: 0.72, color: "#F59E0B", emissive: "#F59E0B" }, // Exam-day Filter
  { y: 2.4, rTop: 2.2, rBot: 1.55, h: 0.72, color: "#38BDF8", emissive: "#38BDF8" }, // Mains Shortlist
  { y: 0.65, rTop: 1.3, rBot: 0.9, h: 0.85, color: "#00E676", emissive: "#00E676" }, // 16,717 Core
];

const FunnelCameraRig: React.FC<{ progress: number }> = ({ progress }) => {
  const { camera } = useThree();
  const p = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, progress)));
  const angle = interpolate(p, [0, 1], [-0.45, 0.35]);
  const radius = interpolate(p, [0, 0.5, 1], [13.5, 11.0, 8.2]);
  const camY = interpolate(p, [0, 1], [8.8, 3.6]);
  const lookY = interpolate(p, [0, 1], [3.8, 1.8]);

  camera.position.set(Math.sin(angle) * radius, camY, Math.cos(angle) * radius);
  camera.lookAt(0, lookY, 0);
  return null;
};

export const MpscFunnel3D: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  const dustGeo = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 11 + 19) % 233280) / 233280;
      const r3 = ((seed * 23 + 37) % 233280) / 233280;
      positions[i * 3] = (r1 - 0.5) * 16;
      positions[i * 3 + 1] = 0.4 + ((r2 * 9 + frame * 0.025) % 9.5);
      positions[i * 3 + 2] = (r3 - 0.5) * 16;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [frame]);

  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 45, position: [0, 8.5, 13.5] }}>
      <color attach="background" args={["#040712"]} />
      <fog attach="fog" args={["#040712", 10, 32]} />

      <ambientLight intensity={0.55} />
      <directionalLight position={[8, 16, 10]} intensity={1.7} color="#FFF3D6" />
      <pointLight position={[0, 8, 2]} intensity={1.8} color="#FF3D00" />
      <pointLight position={[0, 1.2, 2]} intensity={2.4} color="#00E676" />

      <FunnelCameraRig progress={progress} />

      <gridHelper args={[36, 36, "#00E676", "#1E293B"]} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#050814" metalness={0.85} roughness={0.25} />
      </mesh>

      <points geometry={dustGeo}>
        <pointsMaterial size={0.11} color="#FFD700" transparent opacity={0.78} />
      </points>

      {/* Funnel Tiers descending into glowing emerald target core */}
      {FUNNEL_TIERS.map((tier, idx) => {
        const pop = Math.max(
          0.08,
          spring({ frame: frame - idx * 8, fps, config: { damping: 13, stiffness: 110 } })
        );
        const spin = frame * (idx % 2 === 0 ? 0.012 : -0.014);

        return (
          <group key={idx} position={[0, tier.y, 0]} scale={[pop, 1, pop]} rotation={[0, spin, 0]}>
            <mesh>
              <cylinderGeometry args={[tier.rTop, tier.rBot, tier.h, 32, 1, true]} />
              <meshStandardMaterial
                color={tier.color}
                emissive={tier.emissive}
                emissiveIntensity={idx === 3 ? 0.85 : 0.45}
                metalness={0.6}
                roughness={0.22}
                side={THREE.DoubleSide}
                transparent
                opacity={0.86}
              />
            </mesh>
            {/* Glowing Rim Halo */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, tier.h / 2, 0]}>
              <ringGeometry args={[tier.rTop - 0.12, tier.rTop + 0.08, 40]} />
              <meshStandardMaterial
                color="#FFFFFF"
                emissive={tier.emissive}
                emissiveIntensity={1.3}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}

      {/* Central Emerald Target Core Crystal */}
      <mesh position={[0, 1.35 + Math.sin(frame * 0.08) * 0.14, 0]} rotation={[0.35, frame * 0.05, 0.2]}>
        <octahedronGeometry args={[0.58, 0]} />
        <meshStandardMaterial
          color="#00E676"
          emissive="#00E676"
          emissiveIntensity={1.25}
          metalness={0.85}
          roughness={0.12}
        />
      </mesh>
    </ThreeCanvas>
  );
};
