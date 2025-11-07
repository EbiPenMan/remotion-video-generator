import React from "react";
import { Series ,staticFile } from "remotion";
import {
  CaptionedVideo
} from "../CaptionedVideo";

import {
  Overlay
} from "../Overlay";
 
export const Main: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={120}>
        <CaptionedVideo src={staticFile("0918.mp4")} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>
        <Overlay />
      </Series.Sequence>
    </Series>
  );
};