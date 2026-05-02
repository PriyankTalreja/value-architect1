import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";
import { NorthStarVideo } from "./northstar/NorthStarVideo";

export const RemotionRoot = () => (
  <>
    <Composition
      id="main"
      component={MainVideo}
      durationInFrames={515}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="northstar"
      component={NorthStarVideo}
      durationInFrames={1105}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
