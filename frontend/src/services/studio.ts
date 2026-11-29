import { authFetch } from "./auth";

export interface SeriesPost {
  order: number;
  role: string;
  idea: string;
  pillar: string;
  format: "carousel" | "text";
  why: string;
}

export interface SeriesPlan {
  series_title: string;
  arc: string;
  posts: SeriesPost[];
}

export interface VoiceDna {
  metrics: Record<string, number>;
  summary?: string;
  openers?: string[];
  signature_moves?: string[];
  vocabulary?: string[];
  never_say?: string[];
  tone?: { formality: number; humor: number; emotion: number; technicality: number };
}

export async function planSeries(notes: string, count = 4): Promise<SeriesPlan> {
  return authFetch<SeriesPlan>("/api/v1/studio/series/plan", {
    method: "POST",
    body: JSON.stringify({ notes, count }),
  });
}

export async function analyzeVoice(samples: string[], apply: boolean): Promise<VoiceDna> {
  return authFetch<VoiceDna>("/api/v1/studio/voice-dna", {
    method: "POST",
    body: JSON.stringify({ samples, apply }),
  });
}
