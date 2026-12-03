import React from "react";
import { Composition } from "remotion";
import { VillageCartoon } from "./VillageCartoon";
import { CharacterSheet } from "./components/CharacterSheet";

// Total audio duration: 585.430204s at 30fps = 17563 frames
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VillageCartoon"
        component={VillageCartoon}
        durationInFrames={17563}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CharacterSheet"
        component={CharacterSheet}
        durationInFrames={1}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
