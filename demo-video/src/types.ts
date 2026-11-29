export type Zoom = { cx: number; cy: number; scale: number }; // cx, cy = focus point 0..1 of the clip frame

export type Segment = {
  clipStart: number;       // seconds into recording
  clipEnd: number;         // seconds into recording
  caption: string;         // burned-in caption (also exported to .srt)
  say?: string;            // narration text; templates/tts/gen_narration.py turns it into audio + narrationSec
  narration?: string;      // file under public/, e.g. "audio/s1.wav"
  narrationSec?: number;   // measured length of that file (scripts/measure_narration.mjs fills it)
  zoom?: Zoom;             // ease-in zoom towards a focus point for this segment
  minSec?: number;         // lower bound on segment length (default 1.5)
};

export type Storyboard = {
  clip: string;            // file under public/, e.g. "clips/demo.webm"
  clipVertical?: string;   // optional native 9:16 recording (viewport 1080x1920 / mobile) used for Demo9x16
  fps: number;
  brand: { bg: string; fg: string; accent: string; font: string };
  title: { headline: string; sub?: string; sec: number };
  endCard: { headline: string; cta: string; sec: number };
  music?: string;          // optional file under public/, ducked under narration
  segments: Segment[];
};
