import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/NotoSansDevanagari";
import { RRB_TIMING } from "./rrbTiming";
import { World3D } from "./components/World3D";
import {
  CaptionChunk,
  CinemaPhotoLayer,
  DocHudOverlay,
  KineticCaptions,
  OpticalTransitionFlash,
  OutroBrandCard,
  RealVideoLayer,
} from "./components/DocMotion";
import {
  RrbComparisonCard,
  RrbDmCtaCard,
  RrbExamPatternsCard,
  RrbMatrix243Card,
  RrbPdfPage1Card,
} from "./components/RrbMotion";

const { fontFamily } = loadFont();

const RrbHookSlam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 155 } });
  const scale = interpolate(pop, [0, 1], [0.78, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 150 }}>
      <div style={{ textAlign: "center", transform: `scale(${scale})`, textShadow: "0 10px 28px rgba(0,0,0,0.96)" }}>
        <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: 3, color: "#FF5252" }}>
          RAILWAY ASPIRANTS REALITY
        </div>
        <div style={{ fontSize: 128, fontWeight: 900, color: "#FFD700", lineHeight: 1.05, marginTop: 8 }}>
          90%
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: "#FFFFFF", marginTop: 8 }}>
          गलत Direction में Time Waste!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RrbBanner: React.FC<{ kicker: string; title: string; accent: string; bottom?: boolean }> = ({
  kicker,
  title,
  accent,
  bottom = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        ...(bottom ? { top: 1090 } : { top: 220 }),
        textAlign: "center",
        transform: `translateY(${interpolate(pop, [0, 1], [35, 0])}px) scale(${0.92 + 0.08 * pop})`,
        opacity: Math.min(1, pop),
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "rgba(7, 11, 24, 0.90)",
          border: `3px solid ${accent}`,
          borderRadius: 24,
          padding: "16px 34px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.88)",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2.5, color: accent }}>{kicker}</div>
        <div style={{ fontSize: 40, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>{title}</div>
      </div>
    </div>
  );
};

export const RrbSmartSyllabusV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beats = RRB_TIMING.beats;

  const fStart = (sec: number) => Math.round(sec * fps);
  const fDur = (startSec: number, endSec: number) => Math.max(1, fStart(endSec) - fStart(startSec));

  const activeBeat = beats.find((b) => t >= b.start && t < b.end) ?? beats[beats.length - 1];

  const captionChunks: CaptionChunk[] = useMemo(() => {
    const out: CaptionChunk[] = [];
    for (const b of RRB_TIMING.beats) {
      const bw = RRB_TIMING.words.filter((w) => w.beat_idx === b.beat_idx);
      for (let i = 0; i < bw.length; i += 3) {
        const grp = bw.slice(i, i + 3);
        if (!grp.length) continue;
        const st = grp[0].start;
        const en = i + 3 < bw.length ? bw[i + 3].start : Math.min(b.end - 0.03, grp[grp.length - 1].end + 0.25);
        out.push({ start: st, end: Math.max(st + 0.18, en), words: grp });
      }
    }
    return out;
  }, []);

  const b0 = beats[0]; // hook
  const b1 = beats[1]; // world3d
  const b2 = beats[2]; // syllabus_243
  const b3 = beats[3]; // patterns_9
  const b4 = beats[4]; // dm_cta (drop)
  const b5 = beats[5]; // outro

  const b0Split = b0.duration * 0.42;
  const b2Mid = b2.start + b2.duration * 0.48;
  const b4Mid = b4.start + b4.duration * 0.68;

  return (
    <AbsoluteFill style={{ backgroundColor: "#040712", fontFamily, color: "#FFFFFF" }}>
      <Audio src={staticFile("rrb_syllabus_master.mp3")} volume={1} />

      {/* ── BEAT 0A: Overwhelmed Aspirant Book Chaos ── */}
      <Sequence from={0} durationInFrames={fDur(0, b0Split)}>
        <CinemaPhotoLayer src="broll/rrb_book_chaos.jpg" zoomFrom={1.0} zoomTo={1.13} panXFrom={-15} panXTo={15} brightness={0.55} />
        <RrbHookSlam />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 0B: Real Ticking Clock + Smart vs Chaos Comparison ── */}
      <Sequence from={fStart(b0Split)} durationInFrames={fDur(b0Split, b1.start)}>
        <RealVideoLayer src="broll/clock_1080.mp4" brightness={0.50} playbackRate={1.15} />
        <RrbComparisonCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 1: True Three.js 3D Colonnade Flythrough (All RRB Exams) ── */}
      <Sequence from={fStart(b1.start)} durationInFrames={fDur(b1.start, b2.start)}>
        <World3D mode="flythrough" durationInFrames={fDur(b1.start, b2.start)} />
        <RrbBanner kicker="1 SMART PDF • 8 PAGES" title="NTPC • GROUP-D • ALP • RPF • JE" accent="#FFD700" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2A: Real Typing Video + Authentic 3D PDF Page 1 Replica ── */}
      <Sequence from={fStart(b2.start)} durationInFrames={fDur(b2.start, b2Mid)}>
        <RealVideoLayer src="broll/typing_1080.mp4" brightness={0.55} playbackRate={1.2} />
        <RrbPdfPage1Card />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2B: Express Train Dusk + 12-Subject / 243-Topic Matrix ── */}
      <Sequence from={fStart(b2Mid)} durationInFrames={fDur(b2Mid, b3.start)}>
        <CinemaPhotoLayer src="broll/rrb_train_dusk.jpg" zoomFrom={1.0} zoomTo={1.12} panXFrom={-18} panXTo={18} brightness={0.52} />
        <RrbMatrix243Card />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 3: Express Train Dusk + 9 Official Exam Patterns Table ── */}
      <Sequence from={fStart(b3.start)} durationInFrames={fDur(b3.start, b4.start)}>
        <CinemaPhotoLayer src="broll/rrb_train_dusk.jpg" zoomFrom={1.05} zoomTo={1.16} panXFrom={15} panXTo={-15} brightness={0.48} shakeOnEntry />
        <RrbExamPatternsCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4A (DROP!): Follow + Comment "RRB" -> Direct DM Card ── */}
      <Sequence from={fStart(b4.start)} durationInFrames={fDur(b4.start, b4Mid)}>
        <CinemaPhotoLayer src="broll/rrb_officer_sunrise.jpg" zoomFrom={1.0} zoomTo={1.1} brightness={0.44} shakeOnEntry />
        <RrbDmCtaCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4B: Full-Bleed Railway Officer & Vande Bharat Sunrise ── */}
      <Sequence from={fStart(b4Mid)} durationInFrames={fDur(b4Mid, b5.start)}>
        <CinemaPhotoLayer src="broll/rrb_officer_sunrise.jpg" zoomFrom={1.02} zoomTo={1.14} panXFrom={-12} panXTo={12} brightness={0.86} />
        <RrbBanner kicker="FOLLOW + COMMENT" title="COMMENT 'RRB' FOR FREE PDF" accent="#FF6B00" bottom />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 5: Selection MAFIA Brand Finale ── */}
      <Sequence from={fStart(b5.start)} durationInFrames={fDur(b5.start, RRB_TIMING.total_duration)}>
        <CinemaPhotoLayer src="broll/rrb_officer_sunrise.jpg" zoomFrom={1.05} zoomTo={1.15} brightness={0.45} shakeOnEntry />
        <OutroBrandCard />
        <OpticalTransitionFlash />
      </Sequence>

      <DocHudOverlay
        chapter={activeBeat.chapter}
        accent={activeBeat.accent}
        progress={t / RRB_TIMING.total_duration}
      />
      <KineticCaptions chunks={captionChunks} timeSec={t} />
    </AbsoluteFill>
  );
};
