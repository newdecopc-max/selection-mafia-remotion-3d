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
import {
  CaptionChunk,
  CinemaPhotoLayer,
  DocHudOverlay,
  KineticCaptions,
  OpticalTransitionFlash,
  OutroBrandCard,
  RealVideoLayer,
} from "./components/DocMotion";
import { MpscFunnel3D } from "./components/MpscFunnel3D";
import { RrbTrack3D } from "./components/RrbTrack3D";
import { World3D } from "./components/World3D";

const { fontFamily } = loadFont();

export interface GenericBeat {
  id: string;
  chapter: string;
  accent: string;
  start: number;
  end: number;
  duration: number;
  beat_idx: number;
}

export interface GenericWord {
  text: string;
  start: number;
  end: number;
  beat_idx: number;
}

export interface GenericVideoProps {
  audioFile: string;
  total_duration: number;
  fps: number;
  total_frames: number;
  scene3d_theme: "funnel" | "track" | "pillars";
  bg_hook: string;
  bg_stats: string;
  bg_highlights: string;
  bg_outro: string;
  hook_card: {
    badge: string;
    top_label: string;
    top_value: string;
    bottom_label: string;
    bottom_value: string;
  };
  stats_grid: {
    kicker: string;
    items: Array<{ label: string; value: string; color: string }>;
  };
  scene3d_banner: {
    kicker: string;
    title: string;
    accent: string;
  };
  highlights_card: {
    kicker: string;
    items: Array<{ title: string; sub: string; color: string }>;
  };
  outro_banner: {
    kicker: string;
    title: string;
    accent: string;
  };
  beats: ReadonlyArray<GenericBeat>;
  words: ReadonlyArray<GenericWord>;
}

const TopBanner: React.FC<{ kicker: string; title: string; accent: string }> = ({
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

export const GenericRecruitmentV5: React.FC<GenericVideoProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beats = props.beats;

  const fStart = (sec: number) => Math.round(sec * fps);
  const fDur = (startSec: number, endSec: number) => Math.max(1, fStart(endSec) - fStart(startSec));

  const activeBeat =
    beats.find((b) => t >= b.start && t < b.end) ?? beats[beats.length - 1];

  const captionChunks: CaptionChunk[] = useMemo(() => {
    const out: CaptionChunk[] = [];
    for (const b of props.beats) {
      const bw = props.words.filter((w) => w.beat_idx === b.beat_idx);
      for (let i = 0; i < bw.length; i += 3) {
        const grp = bw.slice(i, i + 3);
        if (!grp.length) continue;
        const st = grp[0].start;
        const en = i + 3 < bw.length ? bw[i + 3].start : Math.min(b.end - 0.03, grp[grp.length - 1].end + 0.25);
        out.push({ start: st, end: Math.max(st + 0.18, en), words: grp });
      }
    }
    return out;
  }, [props.beats, props.words]);

  const b0 = beats[0];
  const b1 = beats[1] ?? b0;
  const b2 = beats[2] ?? b1;
  const b3 = beats[3] ?? b2;
  const b4 = beats[4] ?? b3;

  const b4Mid = b4.start + b4.duration * 0.35;

  const renderMediaLayer = (src: string, brightness = 0.54) => {
    if (src.endsWith(".mp4")) {
      return <RealVideoLayer src={src} brightness={brightness} playbackRate={1.15} />;
    }
    return <CinemaPhotoLayer src={src} zoomFrom={1.0} zoomTo={1.14} panXFrom={-16} panXTo={16} brightness={brightness} />;
  };

  const render3DScene = (durFrames: number) => {
    if (props.scene3d_theme === "track") return <RrbTrack3D durationInFrames={durFrames} />;
    if (props.scene3d_theme === "pillars") return <World3D mode="flythrough" durationInFrames={durFrames} />;
    return <MpscFunnel3D durationInFrames={durFrames} />;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#040712", fontFamily, color: "#FFFFFF" }}>
      <Audio src={staticFile(props.audioFile)} volume={1} />

      {/* ── BEAT 0: Hook Shock Slam ── */}
      <Sequence from={0} durationInFrames={fDur(0, b1.start)}>
        {renderMediaLayer(props.bg_hook, 0.52)}
        <HookSlamView hook={props.hook_card} />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 1: 4-Box Official Pattern / Vacancy Grid ── */}
      <Sequence from={fStart(b1.start)} durationInFrames={fDur(b1.start, b2.start)}>
        {renderMediaLayer(props.bg_stats, 0.5)}
        <StatsGridView stats={props.stats_grid} />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 2: True Three.js 3D Stage (Music Drop) ── */}
      <Sequence from={fStart(b2.start)} durationInFrames={fDur(b2.start, b3.start)}>
        {render3DScene(fDur(b2.start, b3.start))}
        <TopBanner
          kicker={props.scene3d_banner.kicker}
          title={props.scene3d_banner.title}
          accent={props.scene3d_banner.accent}
        />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 3: Highlights / Action Checklist ── */}
      <Sequence from={fStart(b3.start)} durationInFrames={fDur(b3.start, b4.start)}>
        {renderMediaLayer(props.bg_highlights, 0.52)}
        <HighlightsGridView highlights={props.highlights_card} />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4A: Mission CTA Banner ── */}
      <Sequence from={fStart(b4.start)} durationInFrames={fDur(b4.start, b4Mid)}>
        {renderMediaLayer(props.bg_outro, 0.68)}
        <TopBanner
          kicker={props.outro_banner.kicker}
          title={props.outro_banner.title}
          accent={props.outro_banner.accent}
        />
        <OpticalTransitionFlash />
      </Sequence>

      {/* ── BEAT 4B: Selection Mafia Brand Finale ── */}
      <Sequence from={fStart(b4Mid)} durationInFrames={fDur(b4Mid, props.total_duration)}>
        {renderMediaLayer(props.bg_outro, 0.44)}
        <OutroBrandCard />
        <OpticalTransitionFlash />
      </Sequence>

      <DocHudOverlay
        chapter={activeBeat.chapter}
        accent={activeBeat.accent}
        progress={t / Math.max(0.1, props.total_duration)}
      />
      <KineticCaptions chunks={captionChunks} timeSec={t} />
    </AbsoluteFill>
  );
};

const HookSlamView: React.FC<{ hook: GenericVideoProps["hook_card"] }> = ({ hook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 12, stiffness: 155 } });
  const s2 = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 155 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 220 }}>
      <div style={{ width: 920, textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(255, 61, 0, 0.22)",
            border: "2px solid #FF5252",
            borderRadius: 999,
            padding: "10px 28px",
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#FF8A80",
            marginBottom: 24,
            transform: `scale(${0.86 + 0.14 * s1})`,
          }}
        >
          {hook.badge}
        </div>
        <div
          style={{
            background: "rgba(8, 12, 24, 0.90)",
            border: "3px solid #FF3D00",
            borderRadius: 28,
            padding: "28px 36px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
            transform: `scale(${interpolate(s1, [0, 1], [0.82, 1])})`,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 2, color: "#FCA5A5" }}>
            {hook.top_label}
          </div>
          <div style={{ fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.08, marginTop: 6 }}>
            {hook.top_value}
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
            transform: `translateY(${interpolate(s2, [0, 1], [36, 0])}px) scale(${0.9 + 0.1 * s2})`,
            opacity: Math.min(1, s2),
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 2, color: "#86EFAC" }}>
            {hook.bottom_label}
          </div>
          <div style={{ fontSize: 72, fontWeight: 900, color: "#00E676", lineHeight: 1.08, marginTop: 6 }}>
            {hook.bottom_value}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const StatsGridView: React.FC<{ stats: GenericVideoProps["stats_grid"] }> = ({ stats }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 210 }}>
      <div style={{ width: 920 }}>
        <div
          style={{
            textAlign: "center",
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#FBBF24",
            marginBottom: 22,
          }}
        >
          {stats.kicker}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {stats.items.slice(0, 4).map((item, idx) => {
            const p = spring({ frame: frame - idx * 6, fps, config: { damping: 13, stiffness: 130 } });
            return (
              <div
                key={item.label}
                style={{
                  background: "rgba(8, 13, 28, 0.92)",
                  border: `3px solid ${item.color}`,
                  borderRadius: 24,
                  padding: "24px 22px",
                  textAlign: "center",
                  boxShadow: "0 18px 42px rgba(0,0,0,0.88)",
                  transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px)`,
                  opacity: Math.min(1, p),
                }}
              >
                <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 2, color: "#94A3B8" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 42, fontWeight: 900, color: item.color, marginTop: 8 }}>
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const HighlightsGridView: React.FC<{ highlights: GenericVideoProps["highlights_card"] }> = ({
  highlights,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 210 }}>
      <div style={{ width: 920 }}>
        <div
          style={{
            textAlign: "center",
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#C4B5FD",
            marginBottom: 22,
          }}
        >
          {highlights.kicker}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {highlights.items.slice(0, 6).map((c, idx) => {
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
                <div style={{ fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>{c.title}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
