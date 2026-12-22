import { Composition } from "remotion";
import { Kolaj, TAMAT } from "./kolaj/Kolaj";
import { Main } from "./Main";
import { DURATION, FPS } from "./timeline";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Kolaj2027" component={Kolaj} width={1920} height={1080} fps={30} durationInFrames={Math.round(TAMAT * 30)} defaultProps={{ audio: true }} />
    <Composition id="TVPSS2027" component={Main} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} defaultProps={{ audio: true }} />
  </>
);
