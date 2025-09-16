import "./index.css";
import { Composition, staticFile } from "remotion";
import {
  CaptionedVideo,
  calculateCaptionedVideoMetadata,
  captionedVideoSchema,
} from "./CaptionedVideo";

import { HelloSkia, helloSkiaSchema } from "./HelloSkia/HelloSkia";


// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="CaptionedVideo"
      component={CaptionedVideo}
      calculateMetadata={calculateCaptionedVideoMetadata}
      schema={captionedVideoSchema}
      width={1080}
      height={1920}
      defaultProps={{
        src: staticFile("sample-video.mp4"),
      }}
    />
      <Composition
        id="HelloSkia"
        component={HelloSkia}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={helloSkiaSchema}
        defaultProps={{ color1: "#0d81ed", color2: "#c14dff" }}
      />
    </>
  );
};
