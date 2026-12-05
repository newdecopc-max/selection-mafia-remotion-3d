import React from "react";
import { Composition } from "remotion";
import { MpscPowerLadder3D } from "./MpscPowerLadder3D";
import { MpscDocumentaryV4 } from "./MpscDocumentaryV4";
import { MpscGroupCRealityV5 } from "./MpscGroupCRealityV5";
import { GenericRecruitmentV5, GenericVideoProps } from "./GenericRecruitmentV5";
import { RrbSmartSyllabusV4 } from "./RrbSmartSyllabusV4";
import { RrbSmartSyllabusV5 } from "./RrbSmartSyllabusV5";
import { DOC_TIMING } from "./docTiming";
import { MPSC_GROUPC_TIMING } from "./mpscGroupCTiming";
import { RRB_TIMING } from "./rrbTiming";
import { RRB_V5_TIMING } from "./rrbV5Timing";

const DEFAULT_GENERIC_PROPS: GenericVideoProps = {
  audioFile: "mpsc_groupc_v5_master.mp3",
  total_duration: 15,
  fps: 30,
  total_frames: 450,
  scene3d_theme: "track",
  bg_hook: "broll/hook_study.jpg",
  bg_stats: "broll/clock_1080.mp4",
  bg_highlights: "broll/s16_mantralaya.jpg",
  bg_outro: "broll/s20_collector.jpg",
  hook_card: {
    badge: "SELECTION MAFIA • VERIFIED",
    top_label: "OFFICIAL ALERT",
    top_value: "NEW UPDATE",
    bottom_label: "MISSION",
    bottom_value: "2026–27",
  },
  stats_grid: {
    kicker: "KEY DETAILS",
    items: [
      { label: "VACANCIES", value: "VERIFIED", color: "#FFD700" },
      { label: "MODE", value: "ONLINE", color: "#38BDF8" },
      { label: "LEVEL", value: "ALL INDIA", color: "#00E676" },
      { label: "SOURCE", value: "OFFICIAL", color: "#A78BFA" },
    ],
  },
  scene3d_banner: {
    kicker: "3D ROADMAP",
    title: "STEP-BY-STEP STRATEGY",
    accent: "#00E676",
  },
  highlights_card: {
    kicker: "ACTION PLAN",
    items: [
      { title: "Official PDF", sub: "Verify First", color: "#38BDF8" },
      { title: "Smart Syllabus", sub: "High ROI", color: "#34D399" },
      { title: "PYQ Practice", sub: "Daily Mock", color: "#FBBF24" },
      { title: "Zero Rumors", sub: "Pure Focus", color: "#FB7185" },
    ],
  },
  outro_banner: {
    kicker: "FOLLOW & COMMENT",
    title: "MISSION SE ACHIEVEMENT TAK",
    accent: "#FF6B00",
  },
  beats: [
    { id: "hook", chapter: "ALERT", accent: "#FF3D00", start: 0, end: 3, duration: 3, beat_idx: 0 },
    { id: "stats", chapter: "FACTS", accent: "#FBBF24", start: 3, end: 6, duration: 3, beat_idx: 1 },
    { id: "scene3d", chapter: "3D VIEW", accent: "#00E676", start: 6, end: 9, duration: 3, beat_idx: 2 },
    { id: "highlights", chapter: "PLAN", accent: "#A78BFA", start: 9, end: 12, duration: 3, beat_idx: 3 },
    { id: "outro", chapter: "JOIN", accent: "#FF6B00", start: 12, end: 15, duration: 3, beat_idx: 4 },
  ],
  words: [],
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GenericRecruitmentV5"
        component={GenericRecruitmentV5}
        durationInFrames={DEFAULT_GENERIC_PROPS.total_frames}
        fps={DEFAULT_GENERIC_PROPS.fps}
        width={1080}
        height={1920}
        defaultProps={DEFAULT_GENERIC_PROPS}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(30, props.total_frames || 450),
          fps: props.fps || 30,
        })}
      />
      <Composition
        id="MpscGroupCRealityV5"
        component={MpscGroupCRealityV5}
        durationInFrames={MPSC_GROUPC_TIMING.total_frames}
        fps={MPSC_GROUPC_TIMING.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="RrbSmartSyllabusV5"
        component={RrbSmartSyllabusV5}
        durationInFrames={RRB_V5_TIMING.total_frames}
        fps={RRB_V5_TIMING.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="RrbSmartSyllabusV4"
        component={RrbSmartSyllabusV4}
        durationInFrames={RRB_TIMING.total_frames}
        fps={RRB_TIMING.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="MpscDocumentaryV4"
        component={MpscDocumentaryV4}
        durationInFrames={DOC_TIMING.total_frames}
        fps={DOC_TIMING.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="MpscPowerLadder3D"
        component={MpscPowerLadder3D}
        durationInFrames={1260}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
