import "./index.css";
import { Composition, Folder } from "remotion";
import { VideoComposition } from "./Composition";
import { TOTAL_DURATION, FPS } from "./types";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="outreach">
        {/* Main video composition - 30 seconds at 30fps */}
        <Composition
          id="PersonalOutreach"
          component={VideoComposition}
          durationInFrames={TOTAL_DURATION}
          fps={FPS}
          width={1280}
          height={720}
          defaultProps={{
            prospectName: 'Sarah',
            companyName: 'Acme Corp',
            featureHighlight: 'openai',
          }}
        />
      </Folder>
    </>
  );
};