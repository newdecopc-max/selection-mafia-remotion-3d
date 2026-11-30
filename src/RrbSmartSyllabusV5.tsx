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
import { RRB_V5_TIMING } from "./rrbV5Timing";
import { RrbTrack3D } from "./components/RrbTrack3D";
import {
  CaptionChunk,
  CinemaPhotoLayer,
  KineticCaptions,
  OpticalTransitionFlash,
} from "./components/DocMotion";
import {
  DmInboxMockupScene,
  OverloadStrikeScene,
  PdfFanningFlipScene,
  RrbPlatformTopBar,
  StationDepartureBoard,
  TicketLockFinale,
} from "./components/RrbGuideMotion";

const { fontFamily } = loadFont();

const TrackOverlayTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 210,
        left: 60,
        right: 60,
        textAlign: "center",
        transform: `translateY(${interpolate(pop, [0, 1], [30, 0])}px) scale(${0.92 + 0.08 * pop})`,
        opacity: Math.min(1, pop),
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "rgba(6, 19, 38, 0.88)",
          border: "3px solid #10B981",
          borderRadius: 20,
          padding: "14px 32px",
          boxShadow: "0 18px 46px rgba(0,0,0,0.85)",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2.5, color: "#34D399" }}>
          ALL RAILWAY EXAMS • GREEN SIGNAL
        </div>
        <div style={{ fontSize: 40, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
          NTPC • GROUP-D • ALP • RPF • JE
        </div>
      </div>
    </div>
  );
};

export const RrbSmartSyllabusV5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beats = RRB_V5_TIMING.beats;

  const fStart = (sec: number) => Math.round(sec * fps);
  const fDur = (startSec: number, endSec: number) => Math.max(1, fStart(endSec) - fStart(startSec));

  const activeBeat = beats.find((b) => t >= b.start && t < b.end) ?? beats[beats.length - 1];

  const captionChunks: CaptionChunk[] = useMemo(() => {
    const out: CaptionChunk[] = [];
    for (const b of RRB_V5_TIMING.beats) {
      const bw = RRB_V5_TIMING.words.filter((w) => w.beat_idx === b.beat_idx);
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

  const b0 = beats[0]; // overload
  const b1 = beats[1]; // track3d
  const b2 = beats[2]; // pdf_flip
  const b3 = beats[3]; // platform_board
  const b4 = beats[4]; // dm_funnel
  const b5 = beats[5]; // ticket_lock

  return (
    <AbsoluteFill style={{ backgroundColor: "#061326", fontFamily, color: "#FFFFFF" }}>
      <Audio src={staticFile("rrb_v5_master.mp3")} volume={1} />

      {/* ── BEAT 0: 500-Page Overload Red X Strikeout -> 8 Pages ── */}
      <Sequence from={0} durationInFrames={fDur(0, b1.start)}>
        <CinemaPhotoLayer src="broll/rrb_book_chaos.jpg" zoomFrom={1.0} zoomTo={1.12} panXFrom={-15} panXTo={15} brightness={0.58} />
        <OverloadStrikeScene />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 1: True 3D Railway Track & Green Signal Flythrough ── */}
      <Sequence from={fStart(b1.start)} durationInFrames={fDur(b1.start, b2.start)}>
        <RrbTrack3D durationInFrames={fDur(b1.start, b2.start)} />
        <TrackOverlayTitle />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2: 3D Fanning Physical PDF Page Flip + Yellow Highlighter ── */}
      <Sequence from={fStart(b2.start)} durationInFrames={fDur(b2.start, b3.start)}>
        <CinemaPhotoLayer src="broll/rrb_train_dusk.jpg" zoomFrom={1.0} zoomTo={1.14} panXFrom={-16} panXTo={18} brightness={0.50} />
        <PdfFanningFlipScene />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 3: Authentic Indian Railways Yellow/Black Departure Board ── */}
      <Sequence from={fStart(b3.start)} durationInFrames={fDur(b3.start, b4.start)}>
        <CinemaPhotoLayer src="broll/rrb_train_dusk.jpg" zoomFrom={1.05} zoomTo={1.16} panXFrom={16} panXTo={-14} brightness={0.46} shakeOnEntry />
        <StationDepartureBoard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4: Interactive Follow + Comment "RRB" -> Direct DM Arrival ── */}
      <Sequence from={fStart(b4.start)} durationInFrames={fDur(b4.start, b5.start)}>
        <CinemaPhotoLayer src="broll/rrb_officer_sunrise.jpg" zoomFrom={1.0} zoomTo={1.10} brightness={0.48} shakeOnEntry />
        <DmInboxMockupScene />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 5: Indian Railways Boarding Ticket CTA Finale ── */}
      <Sequence from={fStart(b5.start)} durationInFrames={fDur(b5.start, RRB_V5_TIMING.total_duration)}>
        <CinemaPhotoLayer src="broll/rrb_officer_sunrise.jpg" zoomFrom={1.03} zoomTo={1.14} panXFrom={-10} panXTo={10} brightness={0.78} />
        <TicketLockFinale />
        <OpticalTransitionFlash />
      </Sequence>

      <RrbPlatformTopBar tag={activeBeat.tag} progress={t / RRB_V5_TIMING.total_duration} />
      <KineticCaptions chunks={captionChunks} timeSec={t} />
    </AbsoluteFill>
  );
};
