import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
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
    const p = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, progress)));
    const camX = interpolate(p, [0, 0.5, 1], [-5.8, 0.4, 5.4]);
    const camY = interpolate(p, [0, 1], [2.4, 6.8]);
    const camZ = interpolate(p, [0, 0.5, 1], [9.8, 11.4, 8.8]);
    const lookX = interpolate(p, [0, 1], [-2.5, 3.0]);
    const lookY = interpolate(p, [0, 1], [1.5, 4.4]);
    const lookZ = interpolate(p, [0, 1], [0.4, -2.4]);
    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
  } else {
    // Pulled back cleanly so the entire S-20 monolith & spinning golden crown stay below top banner!
    const p = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, progress)));
    const angle = interpolate(p, [0, 1], [-0.52, 0.28]);
    const radius = interpolate(p, [0, 1], [10.8, 8.6]);
    const targetX = 4.25;
    const targetY = 4.6;
    const targetZ = -3.0;
    camera.position.set(
      targetX + Math.sin(angle) * radius,
      interpolate(p, [0, 1], [5.4, 6.4]),
      targetZ + Math.cos(angle) * radius
    );
    camera.lookAt(targetX, targetY, targetZ);
  }

  return null;
};

const PillarEdges: React.FC<{ h: number; color: string }> = ({ h, color }) => {
  const edgesGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(1.06, 1.0, 1.06);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  return (
    <lineSegments geometry={edgesGeo} position={[0, h / 2, 0]} scale={[1, h, 1]}>
      <lineBasicMaterial color={color} transparent opacity={0.9} />
    </lineSegments>
  );
};

const GoldenDustParticles: React.FC<{ frame: number }> = ({ frame }) => {
  const geo = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7 + 13) % 233280) / 233280;
      const r3 = ((seed * 19 + 31) % 233280) / 233280;
      positions[i * 3] = (r1 - 0.5) * 18;
      positions[i * 3 + 1] = 0.5 + ((r2 * 10 + frame * 0.025) % 10.5);
      positions[i * 3 + 2] = (r3 - 0.5) * 14 - 1.5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [frame]);

  return (
    <points geometry={geo}>
      <pointsMaterial size={0.11} color="#FFD700" transparent opacity={0.75} />
    </points>
  );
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
      <fog attach="fog" args={["#040712", 10, 32]} />

      <ambientLight intensity={0.48} />
      <directionalLight position={[8, 16, 10]} intensity={1.75} color="#ffe7c2" />
      <pointLight position={[-6, 5, 4]} intensity={1.5} color="#38BDF8" />
      <pointLight position={[5, 9, -2]} intensity={2.2} color="#FF6B00" />

      <CameraRig mode={mode} progress={progress} />

      <gridHelper args={[38, 38, "#FF6B00", "#1E293B"]} position={[0, 0, -1.5]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -1.5]}>
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial color="#050814" metalness={0.85} roughness={0.22} />
      </mesh>

      <GoldenDustParticles frame={frame} />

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
        const spin = frame * 0.045;

        return (
          <group key={item.step} position={[x, 0, z]}>
            {/* Outer Base Glow Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
              <ringGeometry args={[0.66, 0.84, 32]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={isSummit ? 1.5 : 0.75}
              />
            </mesh>

            {/* Architectural Pedestal Base */}
            <mesh position={[0, 0.08, 0]}>
              <boxGeometry args={[1.32, 0.16, 1.32]} />
              <meshStandardMaterial color="#0F172A" metalness={0.7} roughness={0.25} />
            </mesh>

            {/* Main Monolith Pillar */}
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[1.05, h, 1.05]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={mode === "summit" && isSummit ? 0.45 : 0.22}
                metalness={0.55}
                roughness={0.22}
              />
            </mesh>

            {/* Glowing Architectural Wireframe Rim */}
            <PillarEdges h={h} color="#FFFFFF" />

            {/* Floating Golden Diamond Crown above S-20 */}
            {isSummit && (
              <mesh position={[0, h + 0.85 + Math.sin(frame * 0.08) * 0.12, 0]} rotation={[0.4, spin, 0.2]}>
                <octahedronGeometry args={[0.44, 0]} />
                <meshStandardMaterial
                  color="#FFD700"
                  emissive="#FF8C00"
                  emissiveIntensity={0.9}
                  metalness={0.85}
                  roughness={0.14}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </ThreeCanvas>
  );
};
