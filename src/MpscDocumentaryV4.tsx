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
import { DOC_TIMING } from "./docTiming";
import { World3D } from "./components/World3D";
import {
  AuthoritySplitScreen,
  CaptionChunk,
  CinemaPhotoLayer,
  DocHudOverlay,
  GazetteDocReveal,
  KineticCaptions,
  MaharashtraMapScene,
  NewspaperCutoutScene,
  OpticalTransitionFlash,
  OutroBrandCard,
  RaidDossierStamp,
  RealVideoLayer,
  VoxRevenueFlow,
} from "./components/DocMotion";

const { fontFamily } = loadFont();

const HookHeadlineSlam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
  const scale = interpolate(pop, [0, 1], [0.8, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 140 }}>
      <div style={{ textAlign: "center", transform: `scale(${scale})`, textShadow: "0 10px 28px rgba(0,0,0,0.95)" }}>
        <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: 4, color: "#FF8C00" }}>
          SAME SYLLABUS • SAME EXAM
        </div>
        <div style={{ fontSize: 102, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.1, marginTop: 12 }}>
          ₹19,900 <span style={{ color: "#FFD700" }}>vs</span> ₹56,100
        </div>
        <div style={{ fontSize: 54, fontWeight: 900, color: "#FFD700", marginTop: 14 }}>
          इतना बड़ा फ़र्क़ कैसे?
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BannerOverlay: React.FC<{ kicker: string; title: string; accent: string; bottom?: boolean }> = ({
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
          background: "rgba(7, 11, 24, 0.88)",
          border: `3px solid ${accent}`,
          borderRadius: 24,
          padding: "16px 34px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.85)",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 3, color: accent }}>{kicker}</div>
        <div style={{ fontSize: 42, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>{title}</div>
      </div>
    </div>
  );
};

export const MpscDocumentaryV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beats = DOC_TIMING.beats;

  const fStart = (sec: number) => Math.round(sec * fps);
  const fDur = (startSec: number, endSec: number) => Math.max(1, fStart(endSec) - fStart(startSec));

  const activeBeat =
    beats.find((b) => t >= b.start && t < b.end) ?? beats[beats.length - 1];

  const captionChunks: CaptionChunk[] = useMemo(() => {
    const out: CaptionChunk[] = [];
    for (const b of DOC_TIMING.beats) {
      const bw = DOC_TIMING.words.filter((w) => w.beat_idx === b.beat_idx);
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
  const b2 = beats[2]; // step 1 & 2
  const b3 = beats[3]; // step 3 & 4
  const b4 = beats[4]; // step 5 ASO (drop)
  const b5 = beats[5]; // step 6 SDM
  const b6 = beats[6]; // outro

  // Sub-cut split points aligned naturally with narration cadence
  const b0Split = b0.duration * 0.36;
  const b2Mid1 = b2.start + b2.duration * 0.28; // real typing -> clerk cutout
  const b2Mid2 = b2.start + b2.duration * 0.56; // clerk cutout -> GST flowchart
  const b3Mid = b3.start + b3.duration * 0.46; // Excise -> PSI/STI split
  const b4Mid = b4.start + b4.duration * 0.54; // Map -> Mantralaya bright reveal
  const b5Mid1 = b5.start + b5.duration * 0.40; // District Map -> Collectorate SUV
  const b5Mid2 = b5.start + b5.duration * 0.72; // Collectorate SUV -> 3D Summit Orbit

  return (
    <AbsoluteFill style={{ backgroundColor: "#040712", fontFamily, color: "#FFFFFF" }}>
      <Audio src={staticFile("mpsc_doc_master.mp3")} volume={1} />

      {/* ── BEAT 0A: Late Night Study Hook ── */}
      <Sequence from={0} durationInFrames={fDur(0, b0Split)}>
        <CinemaPhotoLayer src="broll/hook_study.jpg" zoomFrom={1.0} zoomTo={1.12} panXFrom={-25} panXTo={15} brightness={0.56} />
        <HookHeadlineSlam />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 0B: Real Ticking Clock Video + 3D Gazette Reveal ── */}
      <Sequence from={fStart(b0Split)} durationInFrames={fDur(b0Split, b1.start)}>
        <RealVideoLayer src="broll/clock_1080.mp4" brightness={0.5} playbackRate={1.15} />
        <GazetteDocReveal />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 1: True Three.js 3D Colonnade Flythrough (15% 3D World) ── */}
      <Sequence from={fStart(b1.start)} durationInFrames={fDur(b1.start, b2.start)}>
        <World3D mode="flythrough" durationInFrames={fDur(b1.start, b2.start)} />
        <BannerOverlay kicker="3D ARCHITECTURAL VIEW" title="6 LEVELS OF MAHARASHTRA POWER" accent="#FBBF24" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2A: Real Typing Video Entry -> Foundation ── */}
      <Sequence from={fStart(b2.start)} durationInFrames={fDur(b2.start, b2Mid1)}>
        <RealVideoLayer src="broll/typing_1080.mp4" brightness={0.68} playbackRate={1.25} />
        <BannerOverlay kicker="STEP 01 • GROUP-C" title="लिपिक-टंकलेखक | S-6 | ₹19,900" accent="#38BDF8" bottom />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2B: Clerk Files B-Roll + Newspaper Clipping Cutout ── */}
      <Sequence from={fStart(b2Mid1)} durationInFrames={fDur(b2Mid1, b2Mid2)}>
        <CinemaPhotoLayer src="broll/s6_clerk.jpg" zoomFrom={1.03} zoomTo={1.15} panXFrom={20} panXTo={-20} brightness={0.58} />
        <NewspaperCutoutScene />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2C: State GST Dusk B-Roll + Vox Revenue Flowchart ── */}
      <Sequence from={fStart(b2Mid2)} durationInFrames={fDur(b2Mid2, b3.start)}>
        <CinemaPhotoLayer src="broll/s8_gst.jpg" zoomFrom={1.0} zoomTo={1.14} panXFrom={-18} panXTo={24} brightness={0.55} />
        <VoxRevenueFlow />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 3A: Khaki Uniform Cap/Stars B-Roll + Raid Evidence Stamp ── */}
      <Sequence from={fStart(b3.start)} durationInFrames={fDur(b3.start, b3Mid)}>
        <CinemaPhotoLayer src="broll/s12_excise.jpg" zoomFrom={1.04} zoomTo={1.17} panXFrom={-15} panXTo={20} brightness={0.62} shakeOnEntry />
        <RaidDossierStamp />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 3B: 2-Star Police Dusk Officer B-Roll + PSI/STI Split ── */}
      <Sequence from={fStart(b3Mid)} durationInFrames={fDur(b3Mid, b4.start)}>
        <CinemaPhotoLayer src="broll/s14_psi.jpg" zoomFrom={1.02} zoomTo={1.15} panXFrom={22} panXTo={-18} brightness={0.6} />
        <AuthoritySplitScreen />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4A (DROP!): Animated Maharashtra SVG Map -> Mumbai Mantralaya ── */}
      <Sequence from={fStart(b4.start)} durationInFrames={fDur(b4.start, b4Mid)}>
        <CinemaPhotoLayer src="broll/s16_mantralaya.jpg" zoomFrom={1.0} zoomTo={1.1} brightness={0.45} shakeOnEntry />
        <MaharashtraMapScene mode="mantralaya" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4B: Full-Bleed Mantralaya Corridor Glory Shot ── */}
      <Sequence from={fStart(b4Mid)} durationInFrames={fDur(b4Mid, b5.start)}>
        <CinemaPhotoLayer src="broll/s16_mantralaya.jpg" zoomFrom={1.04} zoomTo={1.18} panXFrom={-10} panXTo={10} brightness={0.86} />
        <BannerOverlay kicker="STEP 05 • S-16 • ₹44,900" title="ASO — DIRECT MUMBAI MANTRALAYA" accent="#A78BFA" bottom />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 5A: District Command Radar Map (Deputy Collector S-20) ── */}
      <Sequence from={fStart(b5.start)} durationInFrames={fDur(b5.start, b5Mid1)}>
        <CinemaPhotoLayer src="broll/s20_collector.jpg" zoomFrom={1.0} zoomTo={1.09} brightness={0.45} shakeOnEntry />
        <MaharashtraMapScene mode="district" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 5B: Full-Bleed Deputy Collector SUV & Heritage Portico ── */}
      <Sequence from={fStart(b5Mid1)} durationInFrames={fDur(b5Mid1, b5Mid2)}>
        <CinemaPhotoLayer src="broll/s20_collector.jpg" zoomFrom={1.02} zoomTo={1.15} panXFrom={-18} panXTo={16} brightness={0.88} />
        <BannerOverlay kicker="STEP 06 • S-20 • ₹56,100" title="उपजिल्हाधिकारी (SDM) → IAS TRACK" accent="#00E676" bottom />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 5C: True Three.js 3D Summit Orbit around S-20 Crown ── */}
      <Sequence from={fStart(b5Mid2)} durationInFrames={fDur(b5Mid2, b6.start)}>
        <World3D mode="summit" durationInFrames={fDur(b5Mid2, b6.start)} />
        <BannerOverlay kicker="THE SUMMIT" title="S-20 DEPUTY COLLECTOR • TOP CADRE" accent="#FB7185" />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 6: Selection MAFIA Brand Finale ── */}
      <Sequence from={fStart(b6.start)} durationInFrames={fDur(b6.start, DOC_TIMING.total_duration)}>
        <CinemaPhotoLayer src="broll/s20_collector.jpg" zoomFrom={1.06} zoomTo={1.16} brightness={0.44} shakeOnEntry />
        <OutroBrandCard />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── Persistent Top HUD & Word-Synced Borderless Kinetic Captions ── */}
      <DocHudOverlay
        chapter={activeBeat.chapter}
        accent={activeBeat.accent}
        progress={t / DOC_TIMING.total_duration}
      />
      <KineticCaptions chunks={captionChunks} timeSec={t} />
    </AbsoluteFill>
  );
};
