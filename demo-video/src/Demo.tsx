import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, spring } from "remotion";
import type { Segment, Storyboard } from "./types";

export type Planned = { seg: Segment; from: number; frames: number; rate: number };

const FADE = 6; // frames of cross-dissolve between segments

export function planSegments(sb: Storyboard): Planned[] {
  let cursor = Math.round((sb.title.sec) * sb.fps);
  return sb.segments.map((seg) => {
    const span = seg.clipEnd - seg.clipStart;
    const want = Math.max(seg.minSec ?? 1.5, (seg.narrationSec ?? 0) + 0.4);
    const sec = Math.max(want, span / 4);          // never speed the clip up more than 4x
    const rate = Math.min(4, Math.max(0.5, span / sec)); // never slow below 0.5x
    const frames = Math.round(sec * sb.fps);
    const p = { seg, from: cursor, frames, rate };
    cursor += frames;
    return p;
  });
}

export const totalFrames = (sb: Storyboard) => {
  const plan = planSegments(sb);
  const last = plan[plan.length - 1];
  return last.from + last.frames + Math.round(sb.endCard.sec * sb.fps);
};

const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame(); // local to the enclosing Sequence
  return <AbsoluteFill style={{ opacity: interpolate(frame, [0, FADE], [0, 1], { extrapolateRight: "clamp" }) }}>{children}</AbsoluteFill>;
};

const Screen: React.FC<{ clipUrl: string; p: Planned; fps: number; native: boolean }> = ({ clipUrl, p, fps, native }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const z = p.seg.zoom;
  const t = spring({ frame, fps, config: { damping: 200 }, durationInFrames: Math.min(p.frames, 24) });
  const scale = z ? 1 + (z.scale - 1) * t : 1;
  // native: clip already has the output aspect (fill). Otherwise fit-by-width (letterbox in 9:16).
  const clipW = width;
  const clipH = native ? height : width * (9 / 16);
  const top = (height - clipH) / 2;
  const fx = z ? z.cx : 0.5, fy = z ? z.cy : 0.5;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width, height, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top, width: clipW, height: clipH, transformOrigin: `${fx * 100}% ${fy * 100}%`, transform: `scale(${scale})` }}>
        <OffthreadVideo src={clipUrl} trimBefore={Math.round(p.seg.clipStart * fps)} playbackRate={p.rate} muted style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
};

const Caption: React.FC<{ text: string; frames: number; sb: Storyboard; safeBottom: number }> = ({ text, frames, sb, safeBottom }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const o = interpolate(frame, [0, 6, frames - 6, frames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: width * 0.08, right: width * 0.08, bottom: safeBottom, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ background: "rgba(0,0,0,0.72)", color: "#fff", fontFamily: sb.brand.font, fontWeight: 600, fontSize: Math.round(width * (width < 1200 ? 0.05 : 0.03)), lineHeight: 1.25, padding: "0.35em 0.7em", borderRadius: 14, textAlign: "center" }}>{text}</div>
    </div>
  );
};

const Card: React.FC<{ sb: Storyboard; head: string; sub?: string; frames: number }> = ({ sb, head, sub, frames }) => {
  const frame = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const t = spring({ frame, fps, config: { damping: 200 } });
  const out = interpolate(frame, [frames - 6, frames], [1, 0], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill style={{ background: sb.brand.bg, color: sb.brand.fg, fontFamily: sb.brand.font, justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 8%", opacity: out }}>
      <div style={{ fontSize: width * 0.06, fontWeight: 800, lineHeight: 1.1, transform: `translateY(${(1 - t) * 30}px)`, opacity: t }}>{head}</div>
      {sub && <div style={{ marginTop: "0.6em", fontSize: width * 0.028, color: sb.brand.accent, opacity: t }}>{sub}</div>}
    </AbsoluteFill>
  );
};

export const Demo: React.FC<{ sb: Storyboard; plan: Planned[]; clipUrl: string; clipUrlDefault: string }> = ({ sb, plan, clipUrl, clipUrlDefault }) => {
  const { width, height, fps } = useVideoConfig();
  const vertical = height > width;
  const safeBottom = vertical ? height * 0.22 : height * 0.07; // keep captions above platform UI in 9:16
  const titleF = Math.round(sb.title.sec * fps);
  const endFrom = plan[plan.length - 1].from + plan[plan.length - 1].frames;
  const total = endFrom + Math.round(sb.endCard.sec * fps);
  return (
    <AbsoluteFill style={{ background: sb.brand.bg }}>
      <Sequence durationInFrames={titleF}><Card sb={sb} head={sb.title.headline} sub={sb.title.sub} frames={titleF} /></Sequence>
      {plan.map((p, i) => (
        <Sequence key={i} from={p.from} durationInFrames={p.frames + FADE} premountFor={fps}>
          <FadeIn>
            <Screen clipUrl={clipUrl} p={p} fps={fps} native={vertical && clipUrl !== clipUrlDefault} />
            <Caption text={p.seg.caption} frames={p.frames} sb={sb} safeBottom={safeBottom} />
          </FadeIn>
          {p.seg.narration && <Audio src={staticFile(p.seg.narration)} />}
        </Sequence>
      ))}
      <Sequence from={endFrom} durationInFrames={total - endFrom}><Card sb={sb} head={sb.endCard.headline} sub={sb.endCard.cta} frames={total - endFrom} /></Sequence>
      {sb.music && <Audio src={staticFile(sb.music)} loop volume={(f) => interpolate(f, [0, 15, total - 30, total], [0, 0.12, 0.12, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}
    </AbsoluteFill>
  );
};
