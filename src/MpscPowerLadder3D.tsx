import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { loadFont } from "@remotion/google-fonts/NotoSansDevanagari";

const { fontFamily } = loadFont();

interface PostStep {
  step: number;
  startSec: number;
  endSec: number;
  hiTitle: string;
  enTitle: string;
  payLevel: string;
  basicSalary: string;
  roleSummary: string;
  color: string;
}

const POST_STEPS: PostStep[] = [
  {
    step: 1,
    startSec: 3.5,
    endSec: 9.0,
    hiTitle: "लिपिक-टंकलेखक",
    enTitle: "Clerk-Typist (Group-C)",
    payLevel: "S-6",
    basicSalary: "₹19,900",
    roleSummary: "सरकारी दफ़्तर में आधिकारिक फ़ाइल और डेटा प्रबंधन",
    color: "#38bdf8",
  },
  {
    step: 2,
    startSec: 9.0,
    endSec: 14.5,
    hiTitle: "कर सहाय्यक",
    enTitle: "Tax Assistant — State GST",
    payLevel: "S-8",
    basicSalary: "₹25,500",
    roleSummary: "राज्य जीएसटी विभाग में टैक्स रिटर्न और रिकॉर्ड जांच",
    color: "#34d399",
  },
  {
    step: 3,
    startSec: 14.5,
    endSec: 20.0,
    hiTitle: "दुय्यम निरीक्षक",
    enTitle: "Sub-Inspector, State Excise",
    payLevel: "S-12",
    basicSalary: "₹32,000",
    roleSummary: "खाकी वर्दी और अवैध तस्करी पर छापेमारी के अधिकार",
    color: "#fbbf24",
  },
  {
    step: 4,
    startSec: 20.0,
    endSec: 25.5,
    hiTitle: "PSI और STI",
    enTitle: "Group-B Police SI & State Tax Inspector",
    payLevel: "S-14",
    basicSalary: "₹38,600",
    roleSummary: "दो-स्टार वर्दी से कानून-व्यवस्था और जीएसटी जांच की ताकत",
    color: "#f97316",
  },
  {
    step: 5,
    startSec: 25.5,
    endSec: 31.0,
    hiTitle: "सहायक कक्ष अधिकारी",
    enTitle: "ASO — Mumbai Mantralaya",
    payLevel: "S-16",
    basicSalary: "₹44,900",
    roleSummary: "सीधे मुंबई मंत्रालय पोस्टिंग और नीतियों का ड्राफ्ट",
    color: "#a78bfa",
  },
  {
    step: 6,
    startSec: 31.0,
    endSec: 36.5,
    hiTitle: "उपजिल्हाधिकारी",
    enTitle: "Deputy Collector / SDM (Rajyaseva)",
    payLevel: "S-20",
    basicSalary: "₹56,100",
    roleSummary: "ज़िले के शीर्ष प्रशासन से IAS कैडर तक का सफ़र",
    color: "#fb7185",
  },
];

export const MpscPowerLadder3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const currentSec = frame / fps;

  const activeStepIndex = POST_STEPS.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const activeStep = activeStepIndex >= 0 ? POST_STEPS[activeStepIndex] : null;

  // Smooth 3D camera elevation climbing up the 6-step ladder
  const targetIndex =
    currentSec < 3.5 ? 0 : currentSec >= 36.5 ? 5 : Math.max(0, activeStepIndex);
  const camY = interpolate(
    frame,
    [0, 105, 1095, 1260],
    [1.8, 2.2, 6.8, 5.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const rotY = interpolate(frame, [0, 1260], [-0.35, 0.35]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#020617",
        fontFamily,
        color: "#f8fafc",
      }}
    >
      <Audio src={staticFile("mpsc_voiceover_female.mp3")} volume={1} />

      {/* 3D Three.js Scene */}
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, camY, 9.5], fov: 42 }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[6, 12, 8]} intensity={1.4} />
        <pointLight position={[-5, 6, 5]} intensity={0.8} color="#38bdf8" />

        <group rotation={[0.12, rotY, 0]} position={[0, -1.6, 0]}>
          {POST_STEPS.map((step, idx) => {
            const appearFrame = Math.max(0, Math.floor((step.startSec - 1.5) * fps));
            const grow = spring({
              frame: frame - idx * 8,
              fps,
              config: { damping: 14, stiffness: 110 },
            });
            const isHighlighted =
              currentSec < 3.5 || currentSec >= 36.5 || idx === targetIndex;
            const barHeight = (idx + 1) * 0.85 * Math.max(0.15, grow);
            const xPos = (idx - 2.5) * 1.12;
            const zPos = -idx * 0.35;

            return (
              <mesh
                key={step.step}
                position={[xPos, barHeight / 2, zPos]}
                scale={isHighlighted && activeStep?.step === step.step ? [1.08, 1.04, 1.08] : [1, 1, 1]}
              >
                <boxGeometry args={[0.92, barHeight, 0.92]} />
                <meshStandardMaterial
                  color={step.color}
                  emissive={step.color}
                  emissiveIntensity={isHighlighted ? 0.38 : 0.08}
                  metalness={0.35}
                  roughness={0.25}
                />
              </mesh>
            );
          })}

          {/* Base Platform */}
          <mesh position={[0, -0.15, -0.8]}>
            <boxGeometry args={[8.2, 0.25, 4.2]} />
            <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      </ThreeCanvas>

      {/* HUD Brand Header */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 60,
          right: 60,
          padding: "20px 32px",
          borderRadius: 22,
          background: "rgba(15, 23, 42, 0.88)",
          border: "2px solid #334155",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 1 }}>
            SELECTION MAFIA
          </div>
          <div style={{ fontSize: 20, color: "#94a3b8", fontWeight: 600 }}>
            मिशन से अचीवमेंट तक • MPSC 3D Power Ladder
          </div>
        </div>
        <div
          style={{
            padding: "8px 20px",
            borderRadius: 12,
            border: "1.5px solid #f59e0b",
            color: "#fbbf24",
            fontWeight: 800,
            fontSize: 22,
          }}
        >
          7th CPC
        </div>
      </div>

      {/* Intro Overlay (0s - 3.5s) */}
      {currentSec < 3.5 && (
        <div
          style={{
            position: "absolute",
            bottom: 150,
            left: 60,
            right: 60,
            padding: "44px 40px",
            borderRadius: 32,
            background: "rgba(11, 18, 34, 0.92)",
            border: "3px solid #f59e0b",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 60, fontWeight: 900, marginBottom: 14 }}>
            MPSC पावर और सैलरी सीढ़ी
          </div>
          <div style={{ fontSize: 34, color: "#cbd5e1", fontWeight: 600 }}>
            लिपिक (S-6) से उपजिल्हाधिकारी (S-20) तक का 3D सफ़र
          </div>
        </div>
      )}

      {/* Active Post HUD Card (3.5s - 36.5s) */}
      {activeStep && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: 60,
            right: 60,
            padding: "40px 44px",
            borderRadius: 34,
            background: "rgba(11, 18, 34, 0.92)",
            border: `4px solid ${activeStep.color}`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: activeStep.color,
              }}
            >
              STEP {activeStep.step} / 6 • PAY LEVEL {activeStep.payLevel}
            </span>
            <span
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: activeStep.color,
              }}
            >
              {activeStep.basicSalary}
            </span>
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.15 }}>
            {activeStep.hiTitle}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#94a3b8",
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            {activeStep.enTitle}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#f1f5f9",
              fontWeight: 700,
              padding: "18px 24px",
              borderRadius: 18,
              background: "rgba(30, 41, 59, 0.75)",
            }}
          >
            ✓ {activeStep.roleSummary}
          </div>
        </div>
      )}

      {/* Outro CTA Overlay (36.5s - 42.0s) */}
      {currentSec >= 36.5 && (
        <div
          style={{
            position: "absolute",
            bottom: 140,
            left: 60,
            right: 60,
            padding: "48px 42px",
            borderRadius: 36,
            background: "rgba(15, 23, 42, 0.94)",
            border: "4px solid #f59e0b",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 58, fontWeight: 900, marginBottom: 10 }}>
            Selection MAFIA
          </div>
          <div
            style={{
              fontSize: 38,
              color: "#fbbf24",
              fontWeight: 800,
              marginBottom: 28,
            }}
          >
            मिशन से अचीवमेंट तक!
          </div>
          <div
            style={{
              display: "inline-block",
              padding: "20px 48px",
              borderRadius: 24,
              background: "#ef4444",
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            SUBSCRIBE • अभी जुड़ें
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
