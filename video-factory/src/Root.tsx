import {Composition} from "remotion";
import {StarterVideo} from "./StarterVideo";
import {CalmClinicalFlow} from "./styles/calm-clinical-flow";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="CalmClinicalFlowHorizontal"
        component={CalmClinicalFlow}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{format: "horizontal" as const}}
      />
      <Composition
        id="CalmClinicalFlowVertical"
        component={CalmClinicalFlow}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{format: "vertical" as const}}
      />
      <Composition
        id="StarterHorizontal"
        component={StarterVideo}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{format: "horizontal" as const}}
      />
      <Composition
        id="StarterVertical"
        component={StarterVideo}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{format: "vertical" as const}}
      />
    </>
  );
};
