import React from "react";
import { Composition } from "remotion";
import { MpscPowerLadder3D } from "./MpscPowerLadder3D";
import { MpscDocumentaryV4 } from "./MpscDocumentaryV4";
import { MpscGroupCRealityV5 } from "./MpscGroupCRealityV5";
import { RrbSmartSyllabusV4 } from "./RrbSmartSyllabusV4";
import { RrbSmartSyllabusV5 } from "./RrbSmartSyllabusV5";
import { DOC_TIMING } from "./docTiming";
import { MPSC_GROUPC_TIMING } from "./mpscGroupCTiming";
import { RRB_TIMING } from "./rrbTiming";
import { RRB_V5_TIMING } from "./rrbV5Timing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
