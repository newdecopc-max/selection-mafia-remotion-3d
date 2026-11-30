import React from "react";
import { Composition } from "remotion";
import { MpscPowerLadder3D } from "./MpscPowerLadder3D";
import { MpscDocumentaryV4 } from "./MpscDocumentaryV4";
import { DOC_TIMING } from "./docTiming";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
