import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/* ─── Top Railway Platform Strip (Distinct from MPSC HUD) ─────────────────── */
export const RrbPlatformTopBar: React.FC<{ tag: string; progress: number }> = ({ tag, progress }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 10, background: "#0B2545" }}>
      <div style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%`, height: "100%", background: "#F59E0B" }} />
    </div>

    <div
      style={{
        position: "absolute",
        top: 38,
        left: 44,
        right: 44,
        background: "rgba(11, 37, 69, 0.92)",
        border: "2.5px solid #F59E0B",
        borderRadius: 16,
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 12px 28px rgba(0,0,0,0.65)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            background: "#F59E0B",
            color: "#0B2545",
            fontWeight: 900,
            fontSize: 20,
            padding: "4px 12px",
            borderRadius: 8,
          }}
        >
          SM
        </div>
        <span style={{ fontSize: 23, fontWeight: 900, color: "#FFFFFF", letterSpacing: 1 }}>
          RAILWAY SMART SYLLABUS
        </span>
      </div>
      <div style={{ fontSize: 20, fontWeight: 900, color: "#FDE047", letterSpacing: 1 }}>{tag}</div>
    </div>
  </AbsoluteFill>
);

/* ─── Beat 0: 500-Page Overload Red Slash -> 8 Pages Smart Reveal ──────────── */
export const OverloadStrikeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const slash = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 24) / 14)));
  const pop8 = spring({ frame: frame - 46, fps, config: { damping: 11, stiffness: 165 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 140 }}>
      {/* Cluttered 500-Page Chaos Card */}
      <div
        style={{
          width: 840,
          background: "#FAF8F2",
          color: "#1E293B",
          borderRadius: 20,
          padding: "30px 36px",
          position: "relative",
          boxShadow: "0 28px 70px rgba(0,0,0,0.88)",
          transform: `scale(${0.86 + 0.14 * cardIn}) rotate(-1.5deg)`,
          opacity: frame >= 46 ? 0.35 : 1,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 900, color: "#DC2626", letterSpacing: 2 }}>
          OLD WAY • CONFUSION
        </div>
        <div style={{ fontSize: 58, fontWeight: 900, marginTop: 6 }}>500+ Page Books</div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "#475569", marginTop: 6 }}>
          Random Notes • Outdated PDFs • Time Waste
        </div>

        {/* Animated Red X Strikeout */}
        {frame >= 24 && (
          <svg
            width="840"
            height="220"
            viewBox="0 0 840 220"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <line
              x1="40"
              y1="30"
              x2={40 + 760 * slash}
              y2={30 + 160 * slash}
              stroke="#EF4444"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <line
              x1="800"
              y1="30"
              x2={800 - 760 * slash}
              y2={30 + 160 * slash}
              stroke="#EF4444"
              strokeWidth="18"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* Crisp 8-Page Solution Pop */}
      {frame >= 46 && (
        <div
          style={{
            marginTop: -30,
            background: "#0B2545",
            border: "4px solid #10B981",
            borderRadius: 24,
            padding: "24px 44px",
            textAlign: "center",
            boxShadow: "0 26px 65px rgba(0,0,0,0.92)",
            transform: `scale(${0.75 + 0.25 * pop8})`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: "#34D399", letterSpacing: 2 }}>
            SMART DIRECTION
          </div>
          <div style={{ fontSize: 60, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
            सिर्फ़ 8 Pages = पूरा RRB!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ─── Beat 2: 3D Fanning Flip of Actual Crisp White PDF Pages + Highlighter ── */
export const PdfFanningFlipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const flipProgress = Math.min(1, Math.max(0, (frame - 65) / 28));
  const hl1 = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 20) / 22)));
  const hl2 = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 90) / 22)));

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div style={{ position: "relative", width: 860, height: 520, transform: `scale(${0.86 + 0.14 * enter})` }}>
        {/* Back Fan Page 5 (Maths & Reasoning) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#F8FAFC",
            borderRadius: 18,
            border: "3px solid #CBD5E1",
            padding: "28px 34px",
            transform: `translate(${interpolate(flipProgress, [0, 1], [34, 0])}px, ${interpolate(flipProgress, [0, 1], [-22, 0])}px) rotate(${interpolate(flipProgress, [0, 1], [4, -1])}deg)`,
            zIndex: flipProgress > 0.5 ? 3 : 1,
            boxShadow: "0 26px 60px rgba(0,0,0,0.75)",
            color: "#0F172A",
          }}
        >
          <div style={{ background: "#0B2545", color: "#FBBF24", padding: "12px 20px", borderRadius: 10, fontSize: 24, fontWeight: 900 }}>
            PAGE 5 OF 8 • MATHS (22) &amp; REASONING (30)
          </div>
          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, fontSize: 26, fontWeight: 800 }}>
            <div style={{ position: "relative", padding: "10px 14px", background: "#EFF6FF", borderRadius: 10 }}>
              <div style={{ position: "absolute", inset: 0, width: `${hl2 * 100}%`, background: "rgba(250, 204, 21, 0.45)", borderRadius: 10 }} />
              <span style={{ position: "relative" }}>[OK] Percentage &amp; Profit-Loss</span>
            </div>
            <div style={{ padding: "10px 14px", background: "#EFF6FF", borderRadius: 10 }}>[OK] Time, Speed &amp; Distance</div>
            <div style={{ padding: "10px 14px", background: "#F5F3FF", borderRadius: 10 }}>[OK] Coding-Decoding &amp; Puzzle</div>
            <div style={{ padding: "10px 14px", background: "#F5F3FF", borderRadius: 10 }}>[OK] Syllogism &amp; Mirror Image</div>
          </div>
          <div style={{ marginTop: 34, background: "#064E3B", color: "#FFFFFF", padding: "16px 24px", borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 26, fontWeight: 800 }}>TOTAL EXAM-FOCUSED TRACKER</span>
            <span style={{ fontSize: 34, fontWeight: 900, color: "#34D399" }}>243 TOPICS</span>
          </div>
        </div>

        {/* Front Page 1 (Ancient, Medieval, Polity, Science) sliding off */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#FFFFFF",
            borderRadius: 18,
            border: "3px solid #F59E0B",
            padding: "28px 34px",
            transform: `translateX(${interpolate(flipProgress, [0, 1], [0, -980])}px) rotate(${interpolate(flipProgress, [0, 1], [-1.5, -14])}deg)`,
            opacity: flipProgress > 0.85 ? 0 : 1,
            zIndex: 2,
            boxShadow: "0 30px 70px rgba(0,0,0,0.85)",
            color: "#0F172A",
          }}
        >
          <div style={{ background: "#0F172A", color: "#FFFFFF", padding: "14px 20px", borderRadius: 10, borderBottom: "4px solid #F59E0B" }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#FBBF24" }}>PAGE 1–4 • TOPIC CHECKBOX TRACKER</div>
            <div style={{ fontSize: 29, fontWeight: 900 }}>GENERAL AWARENESS &amp; SCIENCE</div>
          </div>
          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, fontSize: 25, fontWeight: 800 }}>
            <div style={{ position: "relative", padding: "10px 14px", background: "#FFFBEB", borderRadius: 10 }}>
              <div style={{ position: "absolute", inset: 0, width: `${hl1 * 100}%`, background: "rgba(250, 204, 21, 0.48)", borderRadius: 10 }} />
              <span style={{ position: "relative" }}>[OK] Modern History (41 Topics)</span>
            </div>
            <div style={{ padding: "10px 14px", background: "#ECFDF5", borderRadius: 10 }}>[OK] Indian Polity (28 Topics)</div>
            <div style={{ padding: "10px 14px", background: "#ECFEFF", borderRadius: 10 }}>[OK] General Science (25 Topics)</div>
            <div style={{ padding: "10px 14px", background: "#F0FDF4", borderRadius: 10 }}>[OK] Geography &amp; GK (41 Topics)</div>
          </div>
          <div style={{ marginTop: 34, fontSize: 24, fontWeight: 800, color: "#B45309", textAlign: "center" }}>
            12 COMPLETE SUBJECTS • SIRF WAHI JO EXAM MEIN AATA HAI
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Beat 3: Indian Railways Split-Flap Platform Departure Board ────────────── */
export const StationDepartureBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const rows = [
    { code: "NTPC", desc: "CBT-1 (100Q) & CBT-2 (120Q)", time: "90 MIN" },
    { code: "GRP-D", desc: "CBT-1 (Sci 25 + Maths 25 + Reas 30)", time: "90 MIN" },
    { code: "RPF", desc: "Constable & SI (120 Questions)", time: "90 MIN" },
    { code: "ALP", desc: "Stage I (75Q) & Stage II (175Q)", time: "1/3 NEG" },
    { code: "JE / PM", desc: "RRB JE • Paramedical • Ministerial", time: "100 Qs" },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 900,
          background: "#111827",
          border: "5px solid #F59E0B",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(0,0,0,0.92)",
          transform: `scale(${0.88 + 0.12 * enter})`,
        }}
      >
        {/* Classic Indian Railways Yellow Station Header */}
        <div
          style={{
            background: "#FACC15",
            color: "#0F172A",
            padding: "16px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: 1 }}>
            PAGES 6–8 • ALL 9 RRB PATTERNS
          </span>
          <span style={{ background: "#0F172A", color: "#FACC15", padding: "4px 14px", borderRadius: 8, fontSize: 22, fontWeight: 900 }}>
            ON TIME
          </span>
        </div>

        {/* Split-Flap LED Rows */}
        <div style={{ padding: "18px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
          {rows.map((r, idx) => {
            const flip = spring({ frame: frame - idx * 5, fps, config: { damping: 14, stiffness: 150 } });
            return (
              <div
                key={r.code}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#030712",
                  border: "2px solid #374151",
                  borderRadius: 10,
                  padding: "12px 18px",
                  transform: `perspective(600px) rotateX(${interpolate(flip, [0, 1], [-85, 0])}deg)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ background: "#1E3A8A", color: "#FDE047", padding: "6px 14px", borderRadius: 8, fontSize: 24, fontWeight: 900, minWidth: 110, textAlign: "center" }}>
                    {r.code}
                  </span>
                  <span style={{ fontSize: 24, fontWeight: 800, color: "#F9FAFB" }}>{r.desc}</span>
                </div>
                <span style={{ fontSize: 22, fontWeight: 900, color: "#34D399" }}>{r.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Beat 4: Interactive Follow + Comment "RRB" -> DM Pop-up Demo ─────────── */
export const DmInboxMockupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const followed = frame >= 24;
  const typedLen = Math.min(3, Math.max(0, Math.floor((frame - 42) / 7)));
  const typedText = "RRB".slice(0, typedLen);
  const dmSlide = spring({ frame: frame - 74, fps, config: { damping: 13, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div style={{ width: 880, transform: `scale(${0.88 + 0.12 * enter})` }}>
        {/* Action 1: Profile Follow Pill */}
        <div
          style={{
            background: "rgba(15, 23, 42, 0.95)",
            border: `3px solid ${followed ? "#10B981" : "#64748B"}`,
            borderRadius: 24,
            padding: "22px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, background: "#F59E0B", color: "#0B2545", fontSize: 28, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
              SM
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>@selection_mafia</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#94A3B8" }}>Step 1: Account Follow Karein</div>
            </div>
          </div>
          <div
            style={{
              background: followed ? "#10B981" : "#2563EB",
              color: "#FFFFFF",
              padding: "12px 28px",
              borderRadius: 14,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            {followed ? "FOLLOWING" : "FOLLOW +"}
          </div>
        </div>

        {/* Action 2: Comment Box Typing "RRB" */}
        <div
          style={{
            marginTop: 18,
            background: "rgba(15, 23, 42, 0.95)",
            border: "3px solid #F59E0B",
            borderRadius: 24,
            padding: "22px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 800, color: "#CBD5E1" }}>Step 2: Comment Box mein likhein</span>
          <div
            style={{
              background: "#020617",
              border: "2.5px solid #FACC15",
              borderRadius: 14,
              padding: "10px 30px",
              minWidth: 160,
              textAlign: "center",
              fontSize: 36,
              fontWeight: 900,
              color: "#FACC15",
              letterSpacing: 3,
            }}
          >
            {typedText || "..."}
          </div>
        </div>

        {/* Action 3: Instant DM Pop-up Arrival */}
        {frame >= 74 && (
          <div
            style={{
              marginTop: 18,
              background: "#064E3B",
              border: "3px solid #34D399",
              borderRadius: 24,
              padding: "20px 28px",
              transform: `translateY(${interpolate(dmSlide, [0, 1], [60, 0])}px)`,
              opacity: Math.min(1, dmSlide),
              boxShadow: "0 24px 60px rgba(16,185,129,0.35)",
            }}
          >
            <div style={{ fontSize: 21, fontWeight: 900, color: "#6EE7B7", letterSpacing: 1.5 }}>
              NEW DIRECT MESSAGE RECEIVED
            </div>
            <div style={{ fontSize: 30, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
              Railway_Smart_Syllabus.pdf (8 Pages) Sent!
            </div>
          </div>
        )}

        {/* Clear Warning */}
        <div
          style={{
            marginTop: 18,
            background: "rgba(127, 29, 29, 0.90)",
            border: "2.5px solid #EF4444",
            borderRadius: 16,
            padding: "12px 20px",
            textAlign: "center",
            fontSize: 27,
            fontWeight: 900,
            color: "#FECACA",
          }}
        >
          NOTE: बिना FOLLOW किए DM नहीं आएगा!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Beat 5: Railway Boarding Pass CTA Finale (Unique to Railway!) ─────────── */
export const TicketLockFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 200 }}>
      <div
        style={{
          width: 880,
          background: "#FAF8F2",
          color: "#0F172A",
          borderRadius: 28,
          overflow: "hidden",
          boxShadow: "0 36px 90px rgba(0,0,0,0.92)",
          transform: `scale(${0.86 + 0.14 * enter})`,
        }}
      >
        <div style={{ background: "#0B2545", color: "#FFFFFF", padding: "22px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 30, fontWeight: 900, color: "#FBBF24" }}>SELECTION MAFIA EXPRESS</span>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#CBD5E1" }}>FREE STUDY PASS</span>
        </div>

        <div style={{ padding: "28px 34px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "3px dashed #CBD5E1", paddingBottom: 20 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#64748B" }}>FROM</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: "#DC2626" }}>CONFUSION</div>
            </div>
            <div style={{ fontSize: 42, fontWeight: 900, color: "#0B2545" }}>-&gt;</div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#64748B" }}>TO</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: "#059669" }}>SELECTION</div>
            </div>
          </div>

          <div style={{ marginTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#475569" }}>UNLOCK 8-PAGE PDF IN DM</div>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#0B2545", marginTop: 4 }}>FOLLOW + COMMENT:</div>
            </div>
            <div style={{ background: "#F59E0B", color: "#0B2545", padding: "14px 36px", borderRadius: 16, fontSize: 46, fontWeight: 900, letterSpacing: 2 }}>
              RRB
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
