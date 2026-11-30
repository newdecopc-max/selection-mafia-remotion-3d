import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/* ─── Hook B: Random 100+ PDFs vs 1 Smart 8-Page Railway Guide ─────────────── */
export const RrbComparisonCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 125 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div style={{ width: 900, transform: `scale(${0.86 + 0.14 * enter})` }}>
        {/* Top Red Trap */}
        <div
          style={{
            background: "rgba(42, 9, 18, 0.94)",
            border: "3.5px solid #FF1744",
            borderRadius: 24,
            padding: "24px 32px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 900, letterSpacing: 2, color: "#FF5252" }}>
            90% CROWD • WRONG DIRECTION
          </div>
          <div style={{ fontSize: 46, fontWeight: 900, color: "#FFFFFF", marginTop: 6 }}>
            मोटी Books + Outdated Notes
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#FCA5A5", marginTop: 6 }}>
            Time Waste • Syllabus Overload • Confusion
          </div>
        </div>

        {/* VS Pill */}
        <div style={{ textAlign: "center", margin: "-18px 0" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 36,
              background: "#FFD700",
              color: "#0A0A1A",
              fontSize: 30,
              fontWeight: 900,
              boxShadow: "0 10px 26px rgba(0,0,0,0.7)",
            }}
          >
            VS
          </span>
        </div>

        {/* Bottom Green Smart PDF */}
        <div
          style={{
            background: "rgba(7, 34, 25, 0.94)",
            border: "3.5px solid #00E676",
            borderRadius: 24,
            padding: "24px 32px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 900, letterSpacing: 2, color: "#00E676" }}>
            SMART ASPIRANTS • 8-PAGE TRACKER
          </div>
          <div style={{ fontSize: 46, fontWeight: 900, color: "#FFFFFF", marginTop: 6 }}>
            243 Topics + 9 Exam Patterns
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#86EFAC", marginTop: 6 }}>
            Exam-Focused Study • Direct Selection Track
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Beat 2A: Authentic 3D Replica of Actual PDF Page 1 with Animated Ticks ── */
export const RrbPdfPage1Card: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const ry = interpolate(frame, [0, 140], [-14, 10]);

  const sampleTopics = [
    "Indus Valley Civilization",
    "Mauryan Empire • Asoka",
    "Gupta Period",
    "The Delhi Sultanate",
    "Battle of Panipat",
    "Shivaji & The Peshwas",
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 850,
          background: "#FFFFFF",
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: "0 34px 80px rgba(0,0,0,0.9)",
          border: "4px solid #CBD5E1",
          transform: `perspective(1200px) rotateX(6deg) rotateY(${ry}deg) scale(${0.86 + 0.14 * enter})`,
          color: "#0F172A",
        }}
      >
        {/* Dark Navy Official Header matching actual PDF */}
        <div style={{ background: "#0F172A", padding: "22px 28px", borderBottom: "5px solid #F59E0B" }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#FBBF24", letterSpacing: 1.5 }}>
            ★ SELECTION MAFIA — OFFICIAL STUDY GUIDE
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
            SMART SYLLABUS FOR ALL RAILWAY EXAMS
          </div>
        </div>

        {/* Section 01 Card */}
        <div style={{ padding: "22px 28px" }}>
          <div
            style={{
              background: "#FFFBEB",
              border: "2.5px solid #FDE68A",
              borderRadius: 14,
              padding: "18px 22px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: "#B45309" }}>
                01 • History (Ancient &amp; Medieval)
              </span>
              <span
                style={{
                  background: "#FEF3C7",
                  color: "#B45309",
                  padding: "4px 14px",
                  borderRadius: 99,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                CHECKBOX TRACKER
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 20px" }}>
              {sampleTopics.map((topic, idx) => {
                const checked = frame >= 18 + idx * 10;
                return (
                  <div key={topic} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, fontWeight: 700 }}>
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 6,
                        border: `2.5px solid ${checked ? "#059669" : "#D97706"}`,
                        background: checked ? "#059669" : "transparent",
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 17,
                        fontWeight: 900,
                      }}
                    >
                      {checked ? "OK" : ""}
                    </div>
                    <span style={{ color: checked ? "#065F46" : "#1E293B" }}>{topic}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ marginTop: 14, textAlign: "right", fontSize: 20, fontWeight: 800, color: "#64748B" }}>
            Page 1 of 8 • 12 Complete Subjects Inside
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Beat 2B: 12-Subject / 243-Topic Matrix Grid ─────────────────────────── */
export const RrbMatrix243Card: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const subjects = [
    { name: "Modern History", count: "41", col: "#F97316" },
    { name: "Polity & Const.", count: "28", col: "#38BDF8" },
    { name: "General Science", count: "25", col: "#34D399" },
    { name: "Geography", count: "23", col: "#A78BFA" },
    { name: "Mathematics", count: "22", col: "#FBBF24" },
    { name: "Reasoning", count: "20", col: "#FB7185" },
    { name: "Static GK", count: "18", col: "#38BDF8" },
    { name: "Ancient + Med.", count: "30", col: "#F97316" },
    { name: "CA + Non-Verbal", count: "36", col: "#00E676" },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 900,
          background: "rgba(7, 11, 24, 0.93)",
          border: "3px solid #38BDF8",
          borderRadius: 28,
          padding: "28px 32px",
          boxShadow: "0 30px 70px rgba(0,0,0,0.9)",
          transform: `scale(${0.88 + 0.12 * enter})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 2, color: "#38BDF8" }}>
              PAGES 1 TO 5 • COMPLETE COVERAGE
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>12 Subjects • 243 Topics</div>
          </div>
          <div
            style={{
              background: "#0284C7",
              color: "#FFFFFF",
              padding: "10px 22px",
              borderRadius: 16,
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            100% HIGH-YIELD
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          {subjects.map((s, idx) => {
            const pop = spring({ frame: frame - idx * 3, fps, config: { damping: 14, stiffness: 150 } });
            return (
              <div
                key={s.name}
                style={{
                  background: "#0F172A",
                  border: `2px solid ${s.col}`,
                  borderRadius: 16,
                  padding: "14px 16px",
                  transform: `scale(${0.8 + 0.2 * pop})`,
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 800, color: "#CBD5E1" }}>{s.name}</div>
                <div style={{ fontSize: 34, fontWeight: 900, color: s.col, marginTop: 2 }}>{s.count} Topics</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── Beat 3: Pages 6–8 Official 9 Railway Exam Patterns Table ─────────────── */
export const RrbExamPatternsCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const stampPop = spring({ frame: frame - 24, fps, config: { damping: 10, stiffness: 180 } });

  const patterns = [
    { exam: "RRB NTPC CBT-1 & 2", qs: "100 / 120 Qs", time: "90 mins", col: "#38BDF8" },
    { exam: "RRB Group-D CBT-1", qs: "100 Qs", time: "90 mins", col: "#34D399" },
    { exam: "RPF Constable & SI", qs: "120 Qs", time: "90 mins", col: "#FBBF24" },
    { exam: "RRB ALP Stage I & II", qs: "75 / 175 Qs", time: "60m / 2.5h", col: "#F97316" },
    { exam: "RRB JE + Paramedical + Min.", qs: "100 Qs Each", time: "90 mins", col: "#A78BFA" },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 900,
          background: "rgba(7, 11, 24, 0.94)",
          border: "3px solid #00E676",
          borderRadius: 28,
          padding: "28px 34px",
          position: "relative",
          boxShadow: "0 30px 80px rgba(0,0,0,0.92)",
          transform: `scale(${0.88 + 0.12 * enter})`,
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 2, color: "#00E676" }}>
          PAGES 6 TO 8 • OFFICIAL EXAM BLUEPRINT
        </div>
        <div style={{ fontSize: 46, fontWeight: 900, color: "#FFFFFF", marginTop: 6, marginBottom: 18 }}>
          All 9 Railway Exam Patterns
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {patterns.map((p, idx) => {
            const slide = spring({ frame: frame - idx * 4, fps, config: { damping: 14 } });
            return (
              <div
                key={p.exam}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#0F172A",
                  borderLeft: `8px solid ${p.col}`,
                  borderRadius: 12,
                  padding: "13px 20px",
                  transform: `translateX(${interpolate(slide, [0, 1], [60, 0])}px)`,
                }}
              >
                <span style={{ fontSize: 26, fontWeight: 900, color: "#FFFFFF" }}>{p.exam}</span>
                <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
                  <span style={{ fontSize: 24, fontWeight: 800, color: p.col }}>{p.qs}</span>
                  <span
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      padding: "4px 12px",
                      borderRadius: 8,
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#E2E8F0",
                    }}
                  >
                    {p.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {frame >= 24 && (
          <div
            style={{
              position: "absolute",
              right: 26,
              top: 20,
              border: "5px solid #FFD700",
              color: "#FFD700",
              background: "rgba(10, 14, 28, 0.95)",
              padding: "6px 18px",
              borderRadius: 12,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: 1.5,
              transform: `rotate(-5deg) scale(${interpolate(stampPop, [0, 1], [1.7, 1])})`,
            }}
          >
            ZERO TIME WASTE
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ─── Beat 4A: Follow + Comment "RRB" -> Direct DM Funnel Card ─────────────── */
export const RrbDmCtaCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 125 } });
  const step2 = spring({ frame: frame - 14, fps, config: { damping: 12, stiffness: 150 } });
  const step3 = spring({ frame: frame - 30, fps, config: { damping: 12, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          width: 890,
          background: "rgba(7, 11, 24, 0.94)",
          border: "4px solid #FF6B00",
          borderRadius: 30,
          padding: "32px 36px",
          boxShadow: "0 34px 80px rgba(0,0,0,0.92)",
          transform: `scale(${0.86 + 0.14 * enter})`,
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 900, letterSpacing: 2, color: "#FFD700", textAlign: "center" }}>
          GET THIS 8-PAGE PDF FREE IN YOUR DM
        </div>

        {/* Step 1: Follow */}
        <div
          style={{
            marginTop: 22,
            background: "#064E3B",
            border: "3px solid #00E676",
            borderRadius: 20,
            padding: "18px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>1. FOLLOW THIS ACCOUNT</span>
          <span style={{ background: "#00E676", color: "#052E16", padding: "6px 18px", borderRadius: 99, fontSize: 22, fontWeight: 900 }}>
            REQUIRED
          </span>
        </div>

        {/* Step 2: Comment RRB */}
        <div
          style={{
            marginTop: 16,
            background: "#431407",
            border: "3px solid #FF6B00",
            borderRadius: 20,
            padding: "18px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            transform: `scale(${0.92 + 0.08 * step2})`,
          }}
        >
          <span style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>2. COMMENT IN BOX</span>
          <span style={{ background: "#FFD700", color: "#0A0A1A", padding: "8px 28px", borderRadius: 14, fontSize: 34, fontWeight: 900, letterSpacing: 2 }}>
            RRB
          </span>
        </div>

        {/* Step 3: Direct DM Sent */}
        <div
          style={{
            marginTop: 16,
            background: "#0F172A",
            border: "3px solid #38BDF8",
            borderRadius: 20,
            padding: "18px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            transform: `scale(${0.92 + 0.08 * step3})`,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 900, color: "#E2E8F0" }}>3. PDF DIRECTLY IN YOUR DM!</span>
          <span style={{ fontSize: 26, fontWeight: 900, color: "#38BDF8" }}>INSTANT DM</span>
        </div>

        {/* Red Warning Strip */}
        <div
          style={{
            marginTop: 22,
            background: "rgba(220, 38, 38, 0.22)",
            border: "2px solid #EF4444",
            borderRadius: 14,
            padding: "12px 18px",
            textAlign: "center",
            fontSize: 26,
            fontWeight: 900,
            color: "#FCA5A5",
          }}
        >
          NOTE: बिना FOLLOW किए DM नहीं आएगा!
        </div>
      </div>
    </AbsoluteFill>
  );
};
