import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const LADDER_PILLARS = [
  { step: 1, pay: "S-6", salary: "₹19,900", title: "लिपिक", height: 1.5, color: "#38BDF8" },
  { step: 2, pay: "S-8", salary: "₹25,500", title: "कर सहाय्यक", height: 2.3, color: "#34D399" },
  { step: 3, pay: "S-12", salary: "₹32,000", title: "Excise SI", height: 3.2, color: "#FBBF24" },
  { step: 4, pay: "S-14", salary: "₹38,600", title: "PSI & STI", height: 4.2, color: "#F97316" },
  { step: 5, pay: "S-16", salary: "₹44,900", title: "ASO मंत्रालय", height: 5.4, color: "#A78BFA" },
  { step: 6, pay: "S-20", salary: "₹56,100", title: "उपजिल्हाधिकारी", height: 7.0, color: "#FB7185" },
];

interface CameraRigProps {
  mode: "flythrough" | "summit";
  progress: number;
}

const CameraRig: React.FC<CameraRigProps> = ({ mode, progress }) => {
  const { camera } = useThree();

  if (mode === "flythrough") {
    // Low dramatic sweep from S-6 pillar along the colonnade up toward S-20
    const p = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, progress)));
    const camX = interpolate(p, [0, 0.5, 1], [-5.5, 0.2, 5.2]);
    const camY = interpolate(p, [0, 1], [2.1, 6.4]);
    const camZ = interpolate(p, [0, 0.5, 1], [8.5, 10.2, 7.6]);
    const lookX = interpolate(p, [0, 1], [-2.5, 3.0]);
    const lookY = interpolate(p, [0, 1], [1.4, 4.8]);
    const lookZ = interpolate(p, [0, 1], [0.5, -2.5]);
    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
  } else {
    // Dramatic slow orbit around S-20 golden summit monolith
    const p = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, progress)));
    const angle = interpolate(p, [0, 1], [-0.55, 0.35]);
    const radius = interpolate(p, [0, 1], [7.8, 5.8]);
    const targetX = 4.25;
    const targetY = 5.4;
    const targetZ = -3.0;
    camera.position.set(
      targetX + Math.sin(angle) * radius,
      interpolate(p, [0, 1], [5.0, 6.8]),
      targetZ + Math.cos(angle) * radius
    );
    camera.lookAt(targetX, targetY, targetZ);
  }

  return null;
};

interface World3DProps {
  mode: "flythrough" | "summit";
  durationInFrames: number;
}

export const World3D: React.FC<World3DProps> = ({ mode, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 44, position: [0, 3, 10] }}>
      <color attach="background" args={["#040712"]} />
      <fog attach="fog" args={["#040712", 8, 28]} />

      <ambientLight intensity={0.45} />
      <directionalLight position={[8, 16, 10]} intensity={1.7} color="#ffe7c2" />
      <pointLight position={[-6, 5, 4]} intensity={1.4} color="#38BDF8" />
      <pointLight position={[5, 9, -2]} intensity={2.1} color="#FF6B00" />

      <CameraRig mode={mode} progress={progress} />

      {/* Architectural Grid Horizon */}
      <gridHelper args={[36, 36, "#FF6B00", "#1E293B"]} position={[0, 0, -1.5]} />

      {/* Dark Reflective Obsidian Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -1.5]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#050814" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* 6 Stepped Monolith Pillars */}
      {LADDER_PILLARS.map((item, idx) => {
        const delay = mode === "flythrough" ? idx * 7 : 0;
        const grow =
          mode === "flythrough"
            ? Math.max(
                0.08,
                spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 105 } })
              )
            : 1;
        const h = item.height * grow;
        const x = (idx - 2.5) * 1.7;
        const z = -idx * 0.6;
        const isSummit = item.step === 6;
        const spin = frame * 0.04;

        return (
          <group key={item.step} position={[x, 0, z]}>
            {/* Glowing base ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
              <ringGeometry args={[0.62, 0.78, 32]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={isSummit ? 1.4 : 0.7}
              />
            </mesh>

            {/* Main architectural pillar */}
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[1.05, h, 1.05]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={mode === "summit" && isSummit ? 0.52 : 0.24}
                metalness={0.55}
                roughness={0.2}
              />
            </mesh>

            {/* Floating golden diamond crown above S-20 */}
            {isSummit && (
              <mesh position={[0, h + 0.95 + Math.sin(frame * 0.08) * 0.14, 0]} rotation={[0.4, spin, 0.2]}>
                <octahedronGeometry args={[0.48, 0]} />
                <meshStandardMaterial
                  color="#FFD700"
                  emissive="#FF8C00"
                  emissiveIntensity={0.85}
                  metalness={0.8}
                  roughness={0.15}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </ThreeCanvas>
  );
};
