import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import timelineData from "./timeline.json";
import { Stage, SetName } from "./components/Stage";
import { SplitPhoneStage } from "./components/SplitPhone";
import { Puppet, CharSpec } from "./components/Puppet";
import {
  ChapterCard,
  SpeechBubble,
  SfxText,
  BedProp,
} from "./components/Overlays";
import { InsertOverlay, InsertSpec } from "./components/Inserts";

interface SceneItem {
  start: number;
  end: number;
  set: SetName | "split-phone";
  vignette?: boolean;
  camera?: string;
  bed?: boolean;
  fadeOut?: boolean;
  chars?: CharSpec[];
  sfx?: { text: string; x: number; y: number };
  insert?: InsertSpec;
  split?: {
    leftSet: "saudi-room" | "saudi-worksite";
    rightSet: Extract<SetName, "home-day" | "home-night" | "yard">;
    rightChar: string;
  };
}

interface BubbleItem {
  speaker: string;
  side: "left" | "right";
  text: string;
  start: number;
  end: number;
}

interface ChapterItem {
  title: string;
  start: number;
  end: number;
}

const SCENES = timelineData.scenes as SceneItem[];
const BUBBLES = timelineData.bubbles as BubbleItem[];
const CHAPTERS = timelineData.chapters as ChapterItem[];

export const VillageCartoon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Active scene lookup
  let sIdx = SCENES.findIndex((s) => t >= s.start && t < s.end);
  if (sIdx === -1) {
    sIdx = t < SCENES[0].start ? 0 : SCENES.length - 1;
  }
  const scene = SCENES[sIdx];
  const sStartFrame = Math.floor(scene.start * fps);
  const sEndFrame = Math.ceil(scene.end * fps);
  const localFrame = Math.max(0, frame - sStartFrame);
  const durationFrames = Math.max(15, sEndFrame - sStartFrame);

  // Active word-timed bubble (ONLY during exact quote word span!)
  const activeBubble = BUBBLES.find((b) => t >= b.start && t <= b.end) || null;
  const bubbleLocalFrame = activeBubble
    ? Math.max(0, frame - Math.floor(activeBubble.start * fps))
    : 0;

  // Active word-timed chapter card (title only, no timestamps!)
  const activeChapter = CHAPTERS.find((c) => t >= c.start && t <= c.end) || null;
  const chapterLocalFrame = activeChapter
    ? Math.max(0, frame - Math.floor(activeChapter.start * fps))
    : 0;

  // Soft 6-frame crossfade on set change
  const prevScene = sIdx > 0 ? SCENES[sIdx - 1] : null;
  const setChanged = prevScene && prevScene.set !== scene.set;
  const fadeIn = setChanged
    ? interpolate(localFrame, [0, 6], [0.3, 1], { extrapolateRight: "clamp" })
    : 1;

  // Slow fade to black on ending walk-away
  const fadeToBlack = scene.fadeOut
    ? interpolate(localFrame, [Math.floor(durationFrames * 0.35), durationFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0705", overflow: "hidden" }}>
      <Audio src={staticFile("voice-full.wav")} />

      <AbsoluteFill style={{ opacity: fadeIn }}>
        {scene.set === "split-phone" && scene.split ? (
          <SplitPhoneStage
            leftSet={scene.split.leftSet}
            rightSet={scene.split.rightSet}
            rightChar={scene.split.rightChar}
            speakerSide={activeBubble ? activeBubble.side : null}
            localFrame={localFrame}
          />
        ) : (
          <Stage
            set={scene.set as SetName}
            vignette={scene.vignette}
            camera={scene.camera}
            localFrame={localFrame}
            durationFrames={durationFrames}
          />
        )}

        {scene.bed && <BedProp />}

        {scene.chars?.map((ch, idx) => (
          <Puppet
            key={`${sIdx}-${idx}-${ch.img}`}
            char={ch}
            localFrame={localFrame}
            durationFrames={durationFrames}
          />
        ))}

        {scene.insert && (
          <InsertOverlay
            insert={scene.insert}
            localFrame={localFrame}
            durationFrames={durationFrames}
            currentTimeSec={t}
          />
        )}

        {activeChapter && (
          <ChapterCard title={activeChapter.title} localFrame={chapterLocalFrame} />
        )}

        {activeBubble && (
          <SpeechBubble
            speaker={activeBubble.speaker}
            text={activeBubble.text}
            side={activeBubble.side}
            localFrame={bubbleLocalFrame}
          />
        )}

        {scene.sfx && (
          <SfxText
            text={scene.sfx.text}
            x={scene.sfx.x}
            y={scene.sfx.y}
            localFrame={localFrame}
          />
        )}
      </AbsoluteFill>

      {fadeToBlack > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#0B0705",
            opacity: fadeToBlack,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
