import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/* ─── Layer 1: Cinema Stills (Ken Burns) & Real HD MP4 B-Roll ───────────────── */
export const CinemaPhotoLayer: React.FC<{
  src: string;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  brightness?: number;
  shakeOnEntry?: boolean;
}> = ({
  src,
  zoomFrom = 1.0,
  zoomTo = 1.13,
  panXFrom = -20,
  panXTo = 20,
  brightness = 0.62,
  shakeOnEntry = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = Easing.inOut(Easing.cubic)(Math.min(1, frame / Math.max(1, durationInFrames)));
  const scale = interpolate(p, [0, 1], [zoomFrom, zoomTo]);
  const tx = interpolate(p, [0, 1], [panXFrom, panXTo]);
  const shakeX =
    shakeOnEntry && frame < 10 ? Math.sin(frame * 2.4) * Math.exp(-frame * 0.35) * 14 : 0;
  const shakeY =
    shakeOnEntry && frame < 10 ? Math.cos(frame * 2.1) * Math.exp(-frame * 0.35) * 10 : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040712" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate3d(${tx + shakeX}px, ${shakeY}px, 0) scale(${scale})`,
          filter: `brightness(${brightness}) contrast(1.08) saturate(1.08)`,
        }}
      />
      <EditorialScrim />
    </AbsoluteFill>
  );
};

export const RealVideoLayer: React.FC<{
  src: string;
  brightness?: number;
  playbackRate?: number;
}> = ({ src, brightness = 0.58, playbackRate = 1.15 }) => {
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#040712" }}>
      <OffthreadVideo
        src={staticFile(src)}
        muted
        playbackRate={playbackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: `brightness(${brightness}) contrast(1.1)`,
        }}
      />
      <EditorialScrim />
    </AbsoluteFill>
  );
};

export const EditorialScrim: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(180deg, rgba(4,7,18,0.86) 0%, rgba(4,7,18,0.28) 28%, rgba(4,7,18,0.34) 64%, rgba(4,7,18,0.92) 100%)",
      pointerEvents: "none",
    }}
  />
);

export const OpticalTransitionFlash: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > 5) return null;
  const opacity = interpolate(frame, [0, 5], [0.36, 0]);
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, rgba(255,215,140,0.9), rgba(255,107,0,0.35))",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

/* ─── Hook Scene: 3D Gazette Document + Crimson/Gold Highlights ────────────── */
export const GazetteDocReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const ry = interpolate(frame, [0, 140], [-14, 8]);
  const rx = interpolate(frame, [0, 140], [10, 4]);
  const hl1 = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 16) / 18)));
  const hl2 = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 48) / 18)));
  const stampPop = spring({ frame: frame - 72, fps, config: { damping: 11, stiffness: 170 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 840,
          backgroundColor: "#F8FAFC",
          borderRadius: 20,
          padding: "36px 40px",
          boxShadow: "0 36px 80px rgba(0,0,0,0.85)",
          border: "4px solid #CBD5E1",
          transform: `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${0.82 + 0.18 * enter})`,
          color: "#0F172A",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "4px solid #FF6B00",
            paddingBottom: 18,
            marginBottom: 24,
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: "#FF6B00" }}>
              MAHARASHTRA STATE GAZETTE • 7th PAY
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 4 }}>
              MPSC PAY MATRIX REVEAL
            </div>
          </div>
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 37,
              background: "#0F172A",
              color: "#FFD700",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 24,
              border: "3px solid #FFD700",
            }}
          >
            GOV
          </div>
        </div>

        {/* Row 1 Highlight: Clerk S-6 */}
        <div style={{ position: "relative", padding: "18px 20px", borderRadius: 12, marginBottom: 18, background: "#F1F5F9" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${hl1 * 100}%`,
              background: "rgba(56, 189, 248, 0.28)",
              borderRadius: 12,
              borderLeft: "8px solid #0284C7",
            }}
          />
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#475569" }}>ENTRY LEVEL • GROUP-C</div>
              <div style={{ fontSize: 36, fontWeight: 900 }}>Clerk-Typist (S-6)</div>
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: "#0369A1" }}>₹19,900</div>
          </div>
        </div>

        {/* Row 2 Highlight: Deputy Collector S-20 */}
        <div style={{ position: "relative", padding: "20px", borderRadius: 12, background: "#FFF1F2" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${hl2 * 100}%`,
              background: "rgba(255, 107, 0, 0.25)",
              borderRadius: 12,
              borderLeft: "8px solid #EA580C",
            }}
          />
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#9A3412" }}>TOP CADRE • CLASS-I</div>
              <div style={{ fontSize: 36, fontWeight: 900 }}>Deputy Collector (S-20)</div>
            </div>
            <div style={{ fontSize: 46, fontWeight: 900, color: "#DC2626" }}>₹56,100</div>
          </div>
        </div>

        {/* Giant Contrast Callout */}
        <div
          style={{
            marginTop: 24,
            padding: "16px 24px",
            borderRadius: 14,
            background: "#0F172A",
            color: "#FFFFFF",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 800 }}>SAME EXAM SYLLABUS • POWER GAP</span>
          <span style={{ fontSize: 44, fontWeight: 900, color: "#FFD700" }}>2.82X JUMP</span>
        </div>

        {/* Slam Stamp placed cleanly below-right of the black callout bar without touching text */}
        {frame >= 72 && (
          <div
            style={{
              position: "absolute",
              right: 26,
              bottom: -24,
              border: "6px solid #DC2626",
              color: "#DC2626",
              padding: "8px 20px",
              borderRadius: 14,
              fontSize: 25,
              fontWeight: 900,
              letterSpacing: 2,
              background: "rgba(255,255,255,0.96)",
              transform: `rotate(-6deg) scale(${interpolate(stampPop, [0, 1], [1.85, 1.0])})`,
              opacity: Math.min(1, stampPop),
              boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
            }}
          >
            SAME PORTAL • MPSC
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ─── Step 1 (Clerk S-6): Torn Newspaper / File Clipping Cutout ────────────── */
export const NewspaperCutoutScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 125 } });
  const slideY = interpolate(enter, [0, 1], [160, 0]);
  const rot = interpolate(enter, [0, 1], [-5, -1.8]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 170 }}>
      <div
        style={{
          width: 880,
          backgroundColor: "#F5F2EB",
          borderRadius: 12,
          padding: "36px 40px",
          position: "relative",
          color: "#111827",
          boxShadow: "0 30px 70px rgba(0,0,0,0.88)",
          transform: `translateY(${slideY}px) rotate(${rot}deg) scale(${0.92 + 0.08 * enter})`,
          borderLeft: "16px solid #38BDF8",
        }}
      >
        {/* Masking Tape Graphic */}
        <div
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            marginLeft: -90,
            width: 180,
            height: 36,
            background: "rgba(250, 204, 21, 0.85)",
            borderRadius: 4,
            transform: "rotate(2deg)",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span
            style={{
              background: "#0284C7",
              color: "#FFFFFF",
              padding: "6px 18px",
              borderRadius: 99,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: 1.5,
            }}
          >
            STEP 01 • ENTRY FILE DESK
          </span>
          <span style={{ fontSize: 26, fontWeight: 900, color: "#0369A1" }}>PAY LEVEL S-6</span>
        </div>

        <div style={{ fontSize: 60, fontWeight: 900, lineHeight: 1.15 }}>लिपिक-टंकलेखक</div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "#475569", marginBottom: 22 }}>
          Clerk-Typist (Group-C Cadre)
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#0F172A",
            color: "#FFFFFF",
            padding: "20px 28px",
            borderRadius: 14,
          }}
        >
          <div>
            <div style={{ fontSize: 20, color: "#94A3B8", fontWeight: 700 }}>FOUNDATION SALARY</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#E2E8F0", marginTop: 4 }}>
              आधिकारिक फ़ाइल, टाइपिंग &amp; डेटा प्रबंधन
            </div>
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, color: "#38BDF8" }}>₹19,900</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Step 2 (GST Tax Assistant S-8): Vox Revenue Flow & Counter ───────────── */
export const VoxRevenueFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const pct = Math.round(interpolate(Math.min(1, frame / 32), [0, 1], [0, 28]));
  const dashOffset = -(frame * 3.5);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 900,
          background: "rgba(7, 15, 28, 0.92)",
          borderRadius: 28,
          border: "3px solid #34D399",
          padding: "32px 36px",
          boxShadow: "0 30px 70px rgba(0,0,0,0.88)",
          transform: `scale(${0.88 + 0.12 * enter})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: "#34D399" }}>
              STEP 02 • STATE GST DEPARTMENT
            </div>
            <div style={{ fontSize: 56, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
              कर सहाय्यक (Tax Assistant)
            </div>
          </div>
          <div
            style={{
              background: "rgba(52, 211, 153, 0.18)",
              border: "2px solid #34D399",
              borderRadius: 18,
              padding: "12px 22px",
              textAlign: "right",
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 800, color: "#A7F3D0" }}>S-8 BASIC</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: "#34D399" }}>₹25,500</div>
          </div>
        </div>

        {/* Animated Vox Flow SVG */}
        <svg width="820" height="210" viewBox="0 0 820 210" style={{ marginTop: 22 }}>
          <line
            x1="150"
            y1="82"
            x2="410"
            y2="82"
            stroke="#34D399"
            strokeWidth="5"
            strokeDasharray="12 8"
            strokeDashoffset={dashOffset}
          />
          <line
            x1="410"
            y1="82"
            x2="670"
            y2="82"
            stroke="#FFD700"
            strokeWidth="5"
            strokeDasharray="12 8"
            strokeDashoffset={dashOffset}
          />

          <rect x="20" y="34" width="210" height="96" rx="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
          <text x="125" y="76" textAnchor="middle" fill="#94A3B8" fontSize="20" fontWeight="800">LEVEL S-6</text>
          <text x="125" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900">₹19,900</text>

          <rect x="295" y="24" width="230" height="116" rx="22" fill="#064E3B" stroke="#34D399" strokeWidth="4" />
          <text x="410" y="70" textAnchor="middle" fill="#A7F3D0" fontSize="22" fontWeight="800">SALARY HIKE</text>
          <text x="410" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="46" fontWeight="900">+{pct}%</text>

          <rect x="590" y="34" width="210" height="96" rx="18" fill="#0F172A" stroke="#FFD700" strokeWidth="3" />
          <text x="695" y="76" textAnchor="middle" fill="#FDE047" fontSize="20" fontWeight="800">GST AUDIT</text>
          <text x="695" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900">₹25,500</text>

          <text x="410" y="190" textAnchor="middle" fill="#CBD5E1" fontSize="26" fontWeight="800">
            राज्य GST रिटर्न जांच, टैक्स रिकॉर्ड &amp; विभागीय प्रोमोशन
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Step 3 (Excise SI S-12): Raid Evidence Stamp Dossier ──────────────────── */
export const RaidDossierStamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const stampScale = spring({ frame: frame - 14, fps, config: { damping: 10, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 880,
          background: "linear-gradient(135deg, rgba(24,14,10,0.92), rgba(10,14,26,0.95))",
          border: "4px solid #FBBF24",
          borderRadius: 24,
          padding: "36px 40px",
          position: "relative",
          boxShadow: "0 32px 80px rgba(0,0,0,0.9)",
          transform: `scale(${0.88 + 0.12 * enter})`,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: "#FBBF24" }}>
          STEP 03 • UNIFORM POWER • S-12
        </div>
        <div style={{ fontSize: 58, fontWeight: 900, color: "#FFFFFF", marginTop: 22 }}>
          दुय्यम निरीक्षक (Excise)
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "#FCD34D", marginBottom: 24 }}>
          Sub-Inspector — State Excise Department
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(255,255,255,0.06)",
            borderRadius: 16,
            padding: "20px 26px",
            border: "2px solid rgba(251,191,36,0.45)",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: "#E2E8F0" }}>
            खाकी वर्दी • अवैध तस्करी पर छापेमारी
          </div>
          <div style={{ fontSize: 50, fontWeight: 900, color: "#FBBF24" }}>₹32,000</div>
        </div>

        {/* Red Slam Ink Stamp placed cleanly above the title in top-right reserve area */}
        {frame >= 14 && (
          <div
            style={{
              position: "absolute",
              right: 26,
              top: 18,
              border: "6px solid #EF4444",
              color: "#EF4444",
              background: "rgba(24,5,10,0.95)",
              padding: "6px 18px",
              borderRadius: 12,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: 2,
              transform: `rotate(-6deg) scale(${interpolate(stampScale, [0, 1], [1.85, 1.0])})`,
              boxShadow: "0 12px 30px rgba(239,68,68,0.4)",
            }}
          >
            RAID AUTHORITY
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ─── Step 4 (PSI & STI S-14): Dual Command Split + 2 Metallic Stars ──────── */
export const AuthoritySplitScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftX = interpolate(spring({ frame, fps, config: { damping: 14 } }), [0, 1], [-180, 0]);
  const rightX = interpolate(spring({ frame: frame - 6, fps, config: { damping: 14 } }), [0, 1], [180, 0]);
  const starPop = spring({ frame: frame - 12, fps, config: { damping: 10, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 140 }}>
      {/* Top 2-Star Header Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          background: "rgba(15, 23, 42, 0.94)",
          border: "3px solid #F97316",
          padding: "16px 34px",
          borderRadius: 99,
          marginBottom: 24,
          transform: `scale(${0.85 + 0.15 * starPop})`,
          boxShadow: "0 20px 50px rgba(0,0,0,0.85)",
        }}
      >
        <svg width="96" height="44" viewBox="0 0 96 44">
          <polygon points="22,2 28,15 42,17 32,27 34,41 22,34 10,41 12,27 2,17 16,15" fill="#FFD700" />
          <polygon points="74,2 80,15 94,17 84,27 86,41 74,34 62,41 64,27 54,17 68,15" fill="#FFD700" />
        </svg>
        <span style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>STEP 04 • GROUP-B (S-14)</span>
        <span style={{ fontSize: 38, fontWeight: 900, color: "#F97316" }}>₹38,600</span>
      </div>

      {/* Dual Authority Split Cards */}
      <div style={{ display: "flex", gap: 22, width: 920 }}>
        <div
          style={{
            flex: 1,
            background: "rgba(30, 15, 10, 0.92)",
            border: "3px solid #F97316",
            borderRadius: 24,
            padding: "28px 24px",
            transform: `translateX(${leftX}px)`,
            boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: "#FB923C", letterSpacing: 1.5 }}>UNIFORM COMMAND</div>
          <div style={{ fontSize: 48, fontWeight: 900, color: "#FFFFFF", marginTop: 6 }}>PSI</div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#CBD5E1", marginTop: 10, lineHeight: 1.4 }}>
            Police Sub-Inspector • थाने का प्रभार, क़ानून-व्यवस्था &amp; जांच अधिकार
          </div>
        </div>

        <div
          style={{
            flex: 1,
            background: "rgba(10, 22, 42, 0.92)",
            border: "3px solid #38BDF8",
            borderRadius: 24,
            padding: "28px 24px",
            transform: `translateX(${rightX}px)`,
            boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: "#38BDF8", letterSpacing: 1.5 }}>TAX ENFORCEMENT</div>
          <div style={{ fontSize: 48, fontWeight: 900, color: "#FFFFFF", marginTop: 6 }}>STI</div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#CBD5E1", marginTop: 10, lineHeight: 1.4 }}>
            State Tax Inspector • जीएसटी ऑडिट, असेसमेंट &amp; राजस्व अधिकार
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Step 5 & 6: Animated Maharashtra SVG Map + Radar Lock ────────────────── */
export const MaharashtraMapScene: React.FC<{
  mode: "mantralaya" | "district";
}> = ({ mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const pulse = (frame % 30) / 30;
  const routeDraw = Easing.out(Easing.cubic)(Math.min(1, frame / 35));

  const isAso = mode === "mantralaya";
  const accent = isAso ? "#A78BFA" : "#00E676";

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 900,
          background: "rgba(7, 11, 24, 0.90)",
          borderRadius: 28,
          border: `3px solid ${accent}`,
          padding: "28px 34px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.92)",
          transform: `scale(${0.9 + 0.1 * enter})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: accent }}>
              {isAso ? "STEP 05 • S-16 POWER HUB" : "STEP 06 • S-20 RAJYA SEVA PEAK"}
            </div>
            <div style={{ fontSize: 52, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
              {isAso ? "सहायक कक्ष अधिकारी (ASO)" : "उपजिल्हाधिकारी (SDM)"}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#CBD5E1" }}>BASIC PAY</div>
            <div style={{ fontSize: 48, fontWeight: 900, color: accent }}>
              {isAso ? "₹44,900" : "₹56,100"}
            </div>
          </div>
        </div>

        {/* Stylized Maharashtra Map SVG */}
        <svg width="830" height="330" viewBox="0 0 830 330" style={{ marginTop: 14 }}>
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor="#070B18" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="830" height="330" rx="20" fill="#0B1222" />
          {/* Vox Lat/Long Topographic Grid */}
          {[75, 150, 225, 300, 375, 450, 525, 600, 675, 750].map((gx) => (
            <line key={`vx-${gx}`} x1={gx} y1="0" x2={gx} y2="330" stroke="#1E293B" strokeWidth="1" />
          ))}
          {[65, 130, 195, 260].map((gy) => (
            <line key={`hz-${gy}`} x1="0" y1={gy} x2="830" y2={gy} stroke="#1E293B" strokeWidth="1" />
          ))}
          <circle cx="415" cy="165" r="190" fill="url(#mapGlow)" />

          {/* Stylized Maharashtra Silhouette Polygon */}
          <path
            d="M145 145 L175 88 L265 68 L395 56 L545 48 L675 68 L725 110 L690 170 L610 198 L495 225 L365 248 L245 288 L178 272 L150 205 Z"
            fill="#131F38"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Administrative Network Route */}
          <path
            d="M172 178 Q315 115 445 145 T645 105"
            fill="none"
            stroke="#FFD700"
            strokeWidth="4"
            strokeDasharray="380"
            strokeDashoffset={380 * (1 - routeDraw)}
          />

          {/* Major Administrative Division Hubs */}
          <circle cx="255" cy="195" r="6" fill="#38BDF8" />
          <text x="255" y="219" textAnchor="middle" fill="#94A3B8" fontSize="15" fontWeight="800">PUNE</text>

          <circle cx="268" cy="118" r="6" fill="#38BDF8" />
          <text x="268" y="102" textAnchor="middle" fill="#94A3B8" fontSize="15" fontWeight="800">NASHIK</text>

          <circle cx="410" cy="148" r="6" fill="#38BDF8" />
          <text x="410" y="132" textAnchor="middle" fill="#94A3B8" fontSize="14" fontWeight="800">SAMBHAJINAGAR</text>

          <circle cx="235" cy="258" r="6" fill="#38BDF8" />
          <text x="235" y="278" textAnchor="middle" fill="#94A3B8" fontSize="14" fontWeight="800">KOLHAPUR</text>

          <circle cx="545" cy="112" r="6" fill="#38BDF8" />
          <text x="545" y="96" textAnchor="middle" fill="#94A3B8" fontSize="14" fontWeight="800">AMRAVATI</text>

          <circle cx="645" cy="105" r="6" fill="#38BDF8" />
          <text x="645" y="88" textAnchor="middle" fill="#94A3B8" fontSize="15" fontWeight="800">NAGPUR</text>

          {isAso ? (
            <>
              {/* Pulsing Radar Lock on Mumbai Mantralaya */}
              <circle cx="172" cy="178" r={16 + pulse * 34} fill="none" stroke="#A78BFA" strokeWidth="3" opacity={1 - pulse} />
              <circle cx="172" cy="178" r="11" fill="#FFD700" />
              <rect x="210" y="148" width="265" height="44" rx="10" fill="#1E1B4B" stroke="#A78BFA" strokeWidth="2" />
              <text x="342" y="177" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="900">
                MUMBAI MANTRALAYA
              </text>
            </>
          ) : (
            <>
              {/* Multi-District Command Pings across all divisions */}
              {[
                [172, 178],
                [255, 195],
                [410, 148],
                [545, 112],
                [645, 105],
              ].map(([cx, cy], idx) => (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r={10 + pulse * 22} fill="none" stroke="#00E676" strokeWidth="2.5" opacity={1 - pulse} />
                  <circle cx={cx} cy={cy} r="7" fill="#FFD700" />
                </g>
              ))}
              <rect x="380" y="264" width="420" height="46" rx="12" fill="#064E3B" stroke="#00E676" strokeWidth="2.5" />
              <text x="590" y="294" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="900">
                36 DISTRICTS • IAS PROMOTION TRACK
              </text>
            </>
          )}
        </svg>

        <div style={{ marginTop: 14, fontSize: 27, fontWeight: 800, color: "#E2E8F0", textAlign: "center" }}>
          {isAso
            ? "सीधे मुंबई मंत्रालय पोस्टिंग & राज्य नीति ड्राफ्टिंग"
            : "ज़िले की सर्वोच्च प्रशासनिक कमान • सीधा IAS प्रमोशन ट्रैक"}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Persistent Brand HUD, Word-Synced Captions & Finale Crest ────────────── */
export const DocHudOverlay: React.FC<{
  chapter: string;
  accent: string;
  progress: number;
}> = ({ chapter, accent, progress }) => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top 8px Progress Bar */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 8, background: "#101422" }}>
        <div style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%`, height: "100%", background: accent }} />
      </div>

      {/* Left Brand Pill & Right Chapter Pill */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 42,
          right: 42,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "rgba(11, 14, 29, 0.88)",
            border: "2.5px solid #FF6B00",
            borderRadius: 99,
            padding: "10px 26px 10px 12px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.65)",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              background: "linear-gradient(135deg, #FF6B00, #FFD700)",
              color: "#0A0A1A",
              fontWeight: 900,
              fontSize: 21,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            SM
          </div>
          <span style={{ fontSize: 25, fontWeight: 900, letterSpacing: 1.2, color: "#FFFFFF" }}>
            SELECTION <span style={{ color: "#FFD700" }}>MAFIA</span>
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "rgba(11, 14, 29, 0.88)",
            border: `2.5px solid ${accent}`,
            borderRadius: 99,
            padding: "12px 26px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.65)",
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />
          <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: 1.2, color: "#FFFFFF" }}>{chapter}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface CaptionChunk {
  start: number;
  end: number;
  words: ReadonlyArray<{ text: string; start: number; end: number; beat_idx: number }>;
}

export const KineticCaptions: React.FC<{ chunks: CaptionChunk[]; timeSec: number }> = ({ chunks, timeSec }) => {
  const activeChunk = chunks.find((c) => timeSec >= c.start && timeSec <= c.end);
  if (!activeChunk) return null;

  let activeIdx = 0;
  activeChunk.words.forEach((w, idx) => {
    if (timeSec >= w.start) activeIdx = idx;
  });

  const pop = Math.min(1, Math.max(0, (timeSec - activeChunk.start) / 0.08));
  const scale = 1.0 + 0.06 * (1 - Math.pow(1 - pop, 3));

  return (
    <div
      style={{
        position: "absolute",
        top: 1435,
        left: 60,
        right: 60,
        textAlign: "center",
        transform: `scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 18px",
          textShadow: "0 5px 10px rgba(0,0,0,0.98), 0 0 18px rgba(0,0,0,0.92)",
        }}
      >
        {activeChunk.words.map((w, idx) => (
          <span
            key={`${w.text}-${idx}`}
            style={{
              fontWeight: 900,
              fontSize: idx === activeIdx ? 60 : 50,
              color: idx === activeIdx ? "#FFD700" : "#FFFFFF",
              lineHeight: 1.2,
            }}
          >
            {w.text}
          </span>
        ))}
      </div>
    </div>
  );
};

export const OutroBrandCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const ry = interpolate(Math.min(1, frame / 22), [0, 1], [-24, 0]);
  const sweepX = interpolate(Math.max(0, Math.min(1, (frame - 12) / 34)), [0, 1], [-500, 1100]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 230 }}>
      <div
        style={{
          width: 900,
          textAlign: "center",
          transform: `perspective(1200px) rotateY(${ry}deg) scale(${0.86 + 0.14 * enter})`,
          position: "relative",
          overflow: "hidden",
          padding: "40px 24px",
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            margin: "0 auto 24px",
            borderRadius: 34,
            background: "#0E1326",
            border: "6px solid #FF8C00",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 64,
            fontWeight: 900,
            color: "#FFD700",
            boxShadow: "0 0 40px rgba(255,107,0,0.6)",
          }}
        >
          SM
        </div>
        <div style={{ fontSize: 78, fontWeight: 900, letterSpacing: 2, color: "#FFFFFF", textShadow: "0 8px 24px #000" }}>
          SELECTION <span style={{ color: "#FFD700" }}>MAFIA</span>
        </div>
        <div
          style={{
            display: "inline-block",
            marginTop: 18,
            padding: "14px 44px",
            borderRadius: 99,
            background: "linear-gradient(90deg, #FF6B00, #FFD700)",
            color: "#0A0A1A",
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 1.5,
          }}
        >
          MISSION SE ACHIEVEMENT TAK
        </div>
        <div style={{ marginTop: 22, fontSize: 23, fontWeight: 800, letterSpacing: 2, color: "#E2E8F0" }}>
          MISSION • AMBITION • FOCUS • INTEGRITY • ACHIEVEMENT
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 34 }}>
          <div style={{ background: "#FF0033", color: "#FFF", padding: "18px 34px", borderRadius: 99, fontSize: 28, fontWeight: 900 }}>
            FOLLOW / SUBSCRIBE
          </div>
          <div style={{ background: "#0088CC", color: "#FFF", padding: "18px 34px", borderRadius: 99, fontSize: 28, fontWeight: 900 }}>
            JOIN TELEGRAM
          </div>
        </div>

        {/* Specular Light Sweep */}
        {frame >= 12 && frame <= 46 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: sweepX,
              width: 140,
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,235,180,0.38), transparent)",
              transform: "skewX(-24deg)",
              pointerEvents: "none",
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};
