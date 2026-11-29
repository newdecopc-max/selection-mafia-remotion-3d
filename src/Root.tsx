import React from "react";
import { Composition } from "remotion";
import { MpscPowerLadder3D } from "./MpscPowerLadder3D";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
