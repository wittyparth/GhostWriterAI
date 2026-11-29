import { History, ShieldCheck, MinusCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface MemoryItem {
  post_id: string;
  title: string;
  date: string;
  snippet: string;
}

export interface FactCheck {
  verified?: { claim: string; source: string }[];
  removed?: string[];
}

interface Props {
  memory?: MemoryItem[];
  factCheck?: FactCheck;
}

/** Shows what the writer remembered from earlier posts and which claims were verified or removed. */
export function MemoryAndFacts({ memory = [], factCheck }: Props) {
  const verified = factCheck?.verified ?? [];
  const removed = factCheck?.removed ?? [];
  if (memory.length === 0 && verified.length === 0 && removed.length === 0) return null;

  return (
    <>
      {memory.length > 0 && (
        <Card className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
            <History className="h-4 w-4" /> Remembered from your earlier posts
          </h3>
          <div className="space-y-2.5">
            {memory.map((m) => (
              <div key={m.post_id} className="rounded-md border border-border p-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-sm font-medium line-clamp-1">{m.title}</p>
                  <Badge variant="secondary" className="shrink-0 text-xs">{m.date}</Badge>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{m.snippet}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {(verified.length > 0 || removed.length > 0) && (
        <Card className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" /> Fact check
            <span className="ml-auto font-mono text-xs">
              {verified.length} verified{removed.length > 0 ? ` · ${removed.length} removed` : ""}
            </span>
          </h3>
          <ul className="space-y-2">
            {verified.map((v, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0 text-success" />
                <span className="flex-1 min-w-0">{v.claim}</span>
                <Badge variant="secondary" className="shrink-0 max-w-[38%] truncate text-xs" title={v.source}>{v.source}</Badge>
              </li>
            ))}
            {removed.map((r, i) => (
              <li key={`r${i}`} className="flex items-start gap-2 text-sm text-muted-foreground">
                <MinusCircle className="h-4 w-4 mt-0.5 shrink-0 text-warning" />
                <span className="flex-1">Removed: {r.replace(/^Removed\s*/i, "")}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
