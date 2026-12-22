import { Composition } from "remotion";
import { Main } from "./Main";
import { DURATION, FPS } from "./timeline";

export const RemotionRoot: React.FC = () => (
  <Composition id="TVPSS2027" component={Main} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} defaultProps={{ audio: true }} />
);
