import { Composition, staticFile } from "remotion";
import board from "../public/storyboard.json";
import { Demo, planSegments, totalFrames } from "./Demo";
import type { Storyboard } from "./types";

const sb = board as Storyboard;
const frames = totalFrames(sb);

const sizes = {
  Demo16x9: { width: 1920, height: 1080 },
  Demo1x1: { width: 1080, height: 1080 },
  Demo9x16: { width: 1080, height: 1920 },
} as const;

export const Root = () => (
  <>
    {Object.entries(sizes).map(([id, s]) => (
      <Composition
        key={id}
        id={id}
        component={Demo}
        durationInFrames={frames}
        fps={sb.fps}
        width={s.width}
        height={s.height}
        defaultProps={{ sb, plan: planSegments(sb), clipUrlDefault: staticFile(sb.clip), clipUrl: id === "Demo9x16" && sb.clipVertical ? staticFile(sb.clipVertical) : staticFile(sb.clip) }}
      />
    ))}
  </>
);
