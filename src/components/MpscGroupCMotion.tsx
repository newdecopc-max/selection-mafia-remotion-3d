import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const ShockNumbersHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam1 = spring({ frame, fps, config: { damping: 12, stiffness: 160 } });
  const slam2 = spring({ frame: frame - 12, fps, config: { damping: 12, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 220 }}>
      <div style={{ width: 920, textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(255, 23, 68, 0.22)",
            border: "2px solid #FF5252",
            borderRadius: 999,
            padding: "10px 28px",
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#FF8A80",
            marginBottom: 26,
            transform: `scale(${0.85 + 0.15 * slam1})`,
          }}
        >
          MPSC GROUP-C • ADVT 017/2026
        </div>

        <div
          style={{
            background: "rgba(8, 12, 24, 0.90)",
            border: "3px solid #FF3D00",
            borderRadius: 28,
            padding: "30px 36px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
            transform: `scale(${interpolate(slam1, [0, 1], [0.82, 1])})`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 2, color: "#FCA5A5" }}>
            TOTAL APPLICANTS
          </div>
          <div style={{ fontSize: 102, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.05, marginTop: 4 }}>
            17,00,000<span style={{ color: "#FF3D00" }}>+</span>
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            background: "rgba(6, 28, 22, 0.92)",
            border: "3px solid #00E676",
            borderRadius: 28,
            padding: "24px 36px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
            transform: `translateY(${interpolate(slam2, [0, 1], [40, 0])}px) scale(${0.9 + 0.1 * slam2})`,
            opacity: Math.min(1, slam2),
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 2, color: "#86EFAC" }}>
            TOTAL REVISED VACANCIES
          </div>
          <div style={{ fontSize: 88, fontWeight: 900, color: "#00E676", lineHeight: 1.05, marginTop: 4 }}>
            16,717 SEATS
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const MythRealityQuestionCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 220 }}>
      <div
        style={{
          width: 900,
          background: "rgba(9, 13, 28, 0.90)",
          border: "3px solid #FFD700",
          borderRadius: 30,
          padding: "38px 42px",
          textAlign: "center",
          boxShadow: "0 26px 64px rgba(0,0,0,0.92)",
          transform: `perspective(1000px) rotateX(${interpolate(pop, [0, 1], [14, 0])}deg) scale(${0.9 + 0.1 * pop})`,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 3, color: "#FFD700" }}>
          MATH ON PAPER vs EXAM REALITY
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.18, marginTop: 18 }}>
          100+ Forms / Seat?
        </div>
        <div
          style={{
            marginTop: 22,
            display: "inline-block",
            background: "#FF3D00",
            borderRadius: 16,
            padding: "12px 28px",
            fontSize: 34,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          असली Competition इतना नहीं है!
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CorrigendumExpansionCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 13, stiffness: 120 } });
  const strike = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 16) / 14)));
  const countUp = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 22) / 28)));
  const displayVal = Math.round(5707 + (16717 - 5707) * countUp).toLocaleString("en-IN");

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 220 }}>
      <div
        style={{
          width: 920,
          background: "#F8FAFC",
          color: "#0F172A",
          borderRadius: 24,
          padding: "38px 42px",
          boxShadow: "0 28px 70px rgba(0,0,0,0.92)",
          borderLeft: "18px solid #F59E0B",
          transform: `rotate(-1.2deg) scale(${0.88 + 0.12 * enter})`,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: 2.5, color: "#B45309" }}>
          OFFICIAL CORRIGENDUM • ADVT 017/2026
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 20 }}>
          <div style={{ position: "relative", fontSize: 56, fontWeight: 900, color: "#64748B" }}>
            5,707
            <div
              style={{
                position: "absolute",
                left: -6,
                top: "50%",
                height: 8,
                width: `${strike * 108}%`,
                background: "#DC2626",
                transform: "rotate(-6deg)",
              }}
            />
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, color: "#F59E0B" }}>→</div>
          <div style={{ fontSize: 82, fontWeight: 900, color: "#059669", lineHeight: 1 }}>
            {displayVal}
          </div>
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, color: "#1E293B", marginTop: 18 }}>
          +11,010 Extra Seats Added • 27 Cadres Combined
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const FunnelTierOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tiers = [
    { label: "17,00,000+ TOTAL FORMS", sub: "Only Registration Count", color: "#FF5252", delay: 0 },
    { label: "EXAM-DAY ABSENTEES", sub: "Thousands Skip OMR Paper", color: "#FBBF24", delay: 14 },
    { label: "MAINS SHORTLISTING", sub: "Multi-Fold Prelims Qualifiers", color: "#38BDF8", delay: 28 },
    { label: "SERIOUS CUTOFF ZONE", sub: "Your Real Competition!", color: "#00E676", delay: 42 },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 220, pointerEvents: "none" }}>
      <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 16 }}>
        {tiers.map((t, i) => {
          const s = spring({ frame: frame - t.delay, fps, config: { damping: 14, stiffness: 125 } });
          return (
            <div
              key={t.label}
              style={{
                background: "rgba(6, 10, 22, 0.88)",
                border: `3px solid ${t.color}`,
                borderRadius: 20,
                padding: "16px 28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transform: `translateX(${interpolate(s, [0, 1], [-80, 0])}px)`,
                opacity: Math.min(1, s),
                boxShadow: "0 14px 36px rgba(0,0,0,0.8)",
              }}
            >
              <div>
                <div style={{ fontSize: 30, fontWeight: 900, color: t.color }}>{t.label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#E2E8F0", marginTop: 2 }}>{t.sub}</div>
              </div>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 999,
                  background: t.color,
                  color: "#040712",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  fontWeight: 900,
                }}
              >
                {i + 1}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const ExamTimerHud: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 125 } });
  const cards = [
    { k: "EXAM DATE", v: "24 JAN 2027", c: "#FFD700" },
    { k: "TIME LIMIT", v: "60 MINUTES", c: "#38BDF8" },
    { k: "TOTAL QUESTIONS", v: "100 MCQs", c: "#00E676" },
    { k: "NEGATIVE MARKING", v: "-0.25 MARKS", c: "#FF5252" },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 220 }}>
      <div
        style={{
          width: 920,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          transform: `scale(${0.9 + 0.1 * enter})`,
        }}
      >
        {cards.map((item, idx) => {
          const p = spring({ frame: frame - idx * 6, fps, config: { damping: 13, stiffness: 130 } });
          return (
            <div
              key={item.k}
              style={{
                background: "rgba(8, 13, 28, 0.92)",
                border: `3px solid ${item.c}`,
                borderRadius: 24,
                padding: "26px 24px",
                textAlign: "center",
                boxShadow: "0 18px 42px rgba(0,0,0,0.88)",
                transform: `translateY(${interpolate(p, [0, 1], [35, 0])}px)`,
                opacity: Math.min(1, p),
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: "#94A3B8" }}>
                {item.k}
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, color: item.c, marginTop: 8 }}>
                {item.v}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const AccuracyVsGuessCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const bar = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 10) / 28)));

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 220 }}>
      <div
        style={{
          width: 920,
          background: "rgba(8, 12, 26, 0.92)",
          border: "3px solid #38BDF8",
          borderRadius: 28,
          padding: "32px 36px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.9)",
          transform: `scale(${0.9 + 0.1 * enter})`,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: 2.5, color: "#38BDF8", textAlign: "center" }}>
          36 SECONDS PER QUESTION • ACCURACY WINS
        </div>

        <div style={{ marginTop: 26 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 900, color: "#FCA5A5" }}>
            <span>Blind Tukka (90 Attempt • Low Accuracy)</span>
            <span>Penalty Trap</span>
          </div>
          <div style={{ height: 26, background: "#1E293B", borderRadius: 999, marginTop: 10, overflow: "hidden" }}>
            <div style={{ width: `${54 * bar}%`, height: "100%", background: "#FF3D00", borderRadius: 999 }} />
          </div>
        </div>

        <div style={{ marginTop: 26 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 900, color: "#86EFAC" }}>
            <span>Smart Accuracy (Controlled Attempts)</span>
            <span>Mains Cutoff Safe</span>
          </div>
          <div style={{ height: 26, background: "#1E293B", borderRadius: 999, marginTop: 10, overflow: "hidden" }}>
            <div style={{ width: `${88 * bar}%`, height: "100%", background: "#00E676", borderRadius: 999 }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CadresGatewayGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cadres = [
    { title: "लिपिक-टंकलेखक", sub: "Clerk-Typist", color: "#38BDF8" },
    { title: "कर सहायक", sub: "Tax Assistant", color: "#34D399" },
    { title: "तलाठी / महसूल", sub: "Village Revenue Officer", color: "#FBBF24" },
    { title: "उद्योग निरीक्षक", sub: "Industry Inspector", color: "#F97316" },
    { title: "AMVI (RTO)", sub: "Motor Vehicle Inspector", color: "#A78BFA" },
    { title: "+22 अन्य कैडर्स", sub: "Total 27 Cadres", color: "#FB7185" },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 220 }}>
      <div style={{ width: 920 }}>
        <div
          style={{
            textAlign: "center",
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#C4B5FD",
            marginBottom: 22,
          }}
        >
          ONE PRELIMS • 27 CAREER DOORS
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {cadres.map((c, idx) => {
            const p = spring({ frame: frame - idx * 5, fps, config: { damping: 13, stiffness: 135 } });
            return (
              <div
                key={c.title}
                style={{
                  background: "rgba(9, 13, 28, 0.92)",
                  border: `3px solid ${c.color}`,
                  borderRadius: 22,
                  padding: "20px 22px",
                  boxShadow: "0 16px 38px rgba(0,0,0,0.85)",
                  transform: `scale(${0.86 + 0.14 * p})`,
                  opacity: Math.min(1, p),
                }}
              >
                <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF" }}>{c.title}</div>
                <div style={{ fontSize: 21, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
