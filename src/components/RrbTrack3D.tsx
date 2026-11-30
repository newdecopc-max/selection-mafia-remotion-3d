import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const TrackCameraRig: React.FC<{ progress: number }> = ({ progress }) => {
  const { camera } = useThree();
  const p = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, progress)));
  // Glide forward along the steel railway track toward the glowing green signal gantry
  const camZ = interpolate(p, [0, 1], [14, -18]);
  const camY = interpolate(p, [0, 0.5, 1], [2.4, 1.9, 2.8]);
  const camX = Math.sin(p * Math.PI * 1.5) * 0.45;
  camera.position.set(camX, camY, camZ);
  camera.lookAt(0, 1.4, camZ - 14);
  return null;
};

const SignalGantry: React.FC<{ zPos: number; accent: string }> = ({ zPos, accent }) => {
  return (
    <group position={[0, 0, zPos]}>
      {/* Left & Right Steel Gantry Poles */}
      <mesh position={[-3.4, 2.8, 0]}>
        <boxGeometry args={[0.18, 5.6, 0.18]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[3.4, 2.8, 0]}>
        <boxGeometry args={[0.18, 5.6, 0.18]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Overhead Crossbeam */}
      <mesh position={[0, 5.4, 0]}>
        <boxGeometry args={[7.2, 0.22, 0.22]} />
        <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Glowing Green Clear Signal */}
      <mesh position={[1.8, 4.9, 0.16]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={2.0} />
      </mesh>
      {/* Amber Signal */}
      <mesh position={[-1.8, 4.9, 0.16]}>
        <sphereGeometry args={[0.20, 16, 16]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
};

export const RrbTrack3D: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  const sleeperIndices = useMemo(() => Array.from({ length: 44 }, (_, i) => i), []);
  const milestoneCols = ["#38BDF8", "#10B981", "#F59E0B", "#FB7185", "#A78BFA"];

  const sparkGeo = useMemo(() => {
    const count = 80;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s = (i * 7919 + 104729) % 233280;
      pos[i * 3] = (s / 233280 - 0.5) * 14;
      pos[i * 3 + 1] = 0.6 + (((s * 13) % 233280) / 233280) * 6.0;
      pos[i * 3 + 2] = 14 - (((s * 29) % 233280) / 233280) * 48;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 48, position: [0, 2.4, 14] }}>
      <color attach="background" args={["#061326"]} />
      <fog attach="fog" args={["#061326", 8, 34]} />

      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 12, 8]} intensity={1.6} color="#FDE68A" />
      <pointLight position={[0, 4, 4]} intensity={1.8} color="#38BDF8" />
      <pointLight position={[0, 4, -14]} intensity={2.2} color="#10B981" />

      <TrackCameraRig progress={progress} />

      {/* Ground Ballast Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -10]}>
        <planeGeometry args={[28, 80]} />
        <meshStandardMaterial color="#0A192F" metalness={0.4} roughness={0.7} />
      </mesh>

      {/* Two Gleaming Steel Rails */}
      <mesh position={[-1.05, 0.12, -10]}>
        <boxGeometry args={[0.14, 0.14, 72]} />
        <meshStandardMaterial color="#E2E8F0" emissive="#38BDF8" emissiveIntensity={0.35} metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh position={[1.05, 0.12, -10]}>
        <boxGeometry args={[0.14, 0.14, 72]} />
        <meshStandardMaterial color="#E2E8F0" emissive="#38BDF8" emissiveIntensity={0.35} metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Concrete Sleepers */}
      {sleeperIndices.map((idx) => (
        <mesh key={idx} position={[0, 0.02, 16 - idx * 1.4]}>
          <boxGeometry args={[3.1, 0.10, 0.34]} />
          <meshStandardMaterial color="#1E293B" metalness={0.3} roughness={0.8} />
        </mesh>
      ))}

      {/* Overhead Railway Signal Gantries */}
      <SignalGantry zPos={2} accent="#F59E0B" />
      <SignalGantry zPos={-10} accent="#38BDF8" />
      <SignalGantry zPos={-22} accent="#10B981" />

      {/* Trackside Glowing Station Milestone Markers */}
      {milestoneCols.map((col, idx) => (
        <mesh key={col} position={[idx % 2 === 0 ? -2.7 : 2.7, 1.0, 6 - idx * 6.5]}>
          <boxGeometry args={[0.35, 1.8, 0.16]} />
          <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.85} metalness={0.5} roughness={0.2} />
        </mesh>
      ))}

      <points geometry={sparkGeo}>
        <pointsMaterial size={0.12} color="#FBBF24" transparent opacity={0.75} />
      </points>
    </ThreeCanvas>
  );
};
