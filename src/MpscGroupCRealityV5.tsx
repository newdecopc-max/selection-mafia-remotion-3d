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
import { MPSC_GROUPC_TIMING } from "./mpscGroupCTiming";
import { MpscFunnel3D } from "./components/MpscFunnel3D";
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
  AccuracyVsGuessCard,
  CadresGatewayGrid,
  CorrigendumExpansionCard,
  ExamTimerHud,
  FunnelTierOverlay,
  MaharashtraGroupCMapCard,
  MythRealityQuestionCard,
  ShockNumbersHook,
} from "./components/MpscGroupCMotion";

const { fontFamily } = loadFont();

const TopCalloutBanner: React.FC<{ kicker: string; title: string; accent: string }> = ({
  kicker,
  title,
  accent,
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
        top: 210,
        textAlign: "center",
        transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px) scale(${0.92 + 0.08 * pop})`,
        opacity: Math.min(1, pop),
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "rgba(7, 11, 24, 0.90)",
          border: `3px solid ${accent}`,
          borderRadius: 22,
          padding: "14px 34px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.85)",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 3, color: accent }}>{kicker}</div>
        <div style={{ fontSize: 40, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>{title}</div>
      </div>
    </div>
  );
};

export const MpscGroupCRealityV5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beats = MPSC_GROUPC_TIMING.beats;

  const fStart = (sec: number) => Math.round(sec * fps);
  const fDur = (startSec: number, endSec: number) => Math.max(1, fStart(endSec) - fStart(startSec));

  const activeBeat =
    beats.find((b) => t >= b.start && t < b.end) ?? beats[beats.length - 1];

  const captionChunks: CaptionChunk[] = useMemo(() => {
    const out: CaptionChunk[] = [];
    for (const b of MPSC_GROUPC_TIMING.beats) {
      const bw = MPSC_GROUPC_TIMING.words.filter((w) => w.beat_idx === b.beat_idx);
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
  const b1 = beats[1]; // expansion
  const b2 = beats[2]; // funnel_3d (drop)
  const b3 = beats[3]; // timer_matrix
  const b4 = beats[4]; // cadres_grid
  const b5 = beats[5]; // outro

  const b0Mid = b0.start + b0.duration * 0.46;
  const b1Mid = b1.start + b1.duration * 0.56;
  const b2Mid = b2.start + b2.duration * 0.42;
  const b3Mid = b3.start + b3.duration * 0.50;
  const b4Mid = b4.start + b4.duration * 0.44;
  const b5Mid = b5.start + b5.duration * 0.36;

  return (
    <AbsoluteFill style={{ backgroundColor: "#040712", fontFamily, color: "#FFFFFF" }}>
      <Audio src={staticFile("mpsc_groupc_v5_master.mp3")} volume={1} />

      {/* ── BEAT 0A: 17L+ Forms vs 16,717 Seats Shock Hook ── */}
      <Sequence from={0} durationInFrames={fDur(0, b0Mid)}>
        <CinemaPhotoLayer src="broll/hook_study.jpg" zoomFrom={1.0} zoomTo={1.12} panXFrom={-18} panXTo={18} brightness={0.52} />
        <ShockNumbersHook />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 0B: Real Ticking Clock + Paper Math vs Reality ── */}
      <Sequence from={fStart(b0Mid)} durationInFrames={fDur(b0Mid, b1.start)}>
        <RealVideoLayer src="broll/clock_1080.mp4" brightness={0.48} playbackRate={1.15} />
        <MythRealityQuestionCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 1A: Clerk B-Roll + 5,707 -> 16,717 Corrigendum Reveal ── */}
      <Sequence from={fStart(b1.start)} durationInFrames={fDur(b1.start, b1Mid)}>
        <CinemaPhotoLayer src="broll/s6_clerk.jpg" zoomFrom={1.02} zoomTo={1.15} panXFrom={16} panXTo={-16} brightness={0.56} shakeOnEntry />
        <CorrigendumExpansionCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 1B: Real Typing B-Roll + 27 Cadres Highlight ── */}
      <Sequence from={fStart(b1Mid)} durationInFrames={fDur(b1Mid, b2.start)}>
        <RealVideoLayer src="broll/typing_1080.mp4" brightness={0.62} playbackRate={1.25} />
        <TopCalloutBanner kicker="MEGA EXPANSION" title="16,717 POSTS • 27 CADRES" accent="#FBBF24" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2A (MUSIC DROP!): True Three.js 3D Competition Funnel ── */}
      <Sequence from={fStart(b2.start)} durationInFrames={fDur(b2.start, b2Mid)}>
        <MpscFunnel3D durationInFrames={fDur(b2.start, b2Mid)} />
        <TopCalloutBanner kicker="3D REALITY FUNNEL" title="17 LAKH FORMS → REAL CUTOFF ZONE" accent="#00E676" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2B: 4-Tier Reality Breakdown over Cinema Still ── */}
      <Sequence from={fStart(b2Mid)} durationInFrames={fDur(b2Mid, b3.start)}>
        <CinemaPhotoLayer src="broll/hook_study.jpg" zoomFrom={1.04} zoomTo={1.15} panXFrom={14} panXTo={-14} brightness={0.42} shakeOnEntry />
        <FunnelTierOverlay />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 3A: 24 Jan 2027 • 60 Minutes • 100 Qs • -0.25 HUD ── */}
      <Sequence from={fStart(b3.start)} durationInFrames={fDur(b3.start, b3Mid)}>
        <RealVideoLayer src="broll/clock_1080.mp4" brightness={0.46} playbackRate={1.2} />
        <ExamTimerHud />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 3B: Smart Accuracy vs Blind Tukka Trap ── */}
      <Sequence from={fStart(b3Mid)} durationInFrames={fDur(b3Mid, b4.start)}>
        <CinemaPhotoLayer src="broll/s8_gst.jpg" zoomFrom={1.0} zoomTo={1.14} panXFrom={-15} panXTo={18} brightness={0.54} shakeOnEntry />
        <AccuracyVsGuessCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4A: Maharashtra Group-C Network Map ── */}
      <Sequence from={fStart(b4.start)} durationInFrames={fDur(b4.start, b4Mid)}>
        <CinemaPhotoLayer src="broll/s16_mantralaya.jpg" zoomFrom={1.0} zoomTo={1.12} brightness={0.48} shakeOnEntry />
        <MaharashtraGroupCMapCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4B: 27 Cadres Gateway Grid ── */}
      <Sequence from={fStart(b4Mid)} durationInFrames={fDur(b4Mid, b5.start)}>
        <CinemaPhotoLayer src="broll/s12_excise.jpg" zoomFrom={1.03} zoomTo={1.16} panXFrom={16} panXTo={-16} brightness={0.52} />
        <CadresGatewayGrid />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 5A: 50+ Days Target Lock ── */}
      <Sequence from={fStart(b5.start)} durationInFrames={fDur(b5.start, b5Mid)}>
        <CinemaPhotoLayer src="broll/s20_collector.jpg" zoomFrom={1.02} zoomTo={1.14} panXFrom={-14} panXTo={14} brightness={0.74} shakeOnEntry />
        <TopCalloutBanner kicker="COMMENT: MPSC" title="TARGET LOCK: 24 JANUARY 2027" accent="#FF6B00" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 5B: Selection Mafia Brand Finale ── */}
      <Sequence from={fStart(b5Mid)} durationInFrames={fDur(b5Mid, MPSC_GROUPC_TIMING.total_duration)}>
        <CinemaPhotoLayer src="broll/s20_collector.jpg" zoomFrom={1.06} zoomTo={1.16} brightness={0.44} />
        <OutroBrandCard />
        <OpticalTransitionFlash />
      </Sequence>

      <DocHudOverlay
        chapter={activeBeat.chapter}
        accent={activeBeat.accent}
        progress={t / MPSC_GROUPC_TIMING.total_duration}
      />
      <KineticCaptions chunks={captionChunks} timeSec={t} />
    </AbsoluteFill>
  );
};
