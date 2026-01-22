import { Composition } from "remotion";
import { Terminal } from "./Terminal";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Terminal"
      component={Terminal}
      durationInFrames={150}
      fps={30}
      width={1280}
      height={1000}
    />
  );
};
