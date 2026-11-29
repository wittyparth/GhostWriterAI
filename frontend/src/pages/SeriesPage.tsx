import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { planSeries, type SeriesPost } from "@/services/studio";
import { useGenerationStore } from "@/stores/generationStore";

const PLACEHOLDER =
  "Paste anything real from your week: notes, a changelog, PR titles, results you measured, what went wrong.\n\nThe plan will only use facts that are in here.";

export default function SeriesPage() {
  const navigate = useNavigate();
  const store = useGenerationStore();
  const [notes, setNotes] = useState("");

  const plan = useMutation({
    mutationFn: () => planSeries(notes.trim(), 4),
    onError: (e: Error) => toast.error(e.message || "Could not plan the series"),
  });

  const writePost = (post: SeriesPost) => {
    store.setRawIdea(post.idea);
    store.setPreferredFormat(post.format);
    navigate("/app/generate");
  };

  const data = plan.data;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <Layers className="h-6 w-6" /> Series Planner
        </h1>
        <p className="text-muted-foreground">
          Turn a week of real work into a connected series. Each post builds on the last, and later posts remember earlier ones.
        </p>
      </div>

      <Card className="p-5 space-y-4">
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={PLACEHOLDER}
          className="min-h-[170px] resize-none"
          maxLength={6000}
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-mono">{notes.length} / 6000</span>
          <Button onClick={() => plan.mutate()} disabled={notes.trim().length < 20 || plan.isPending} className="gap-2">
            {plan.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {plan.isPending ? "Planning your series..." : "Plan my series"}
          </Button>
        </div>
      </Card>

      {data && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold">{data.series_title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{data.arc}</p>
          </div>
          <div className="relative space-y-3 pl-6 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-border">
            {data.posts.map((p, i) => (
              <motion.div key={p.order} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}>
                <div className="absolute -left-0 mt-5 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
                  {p.order}
                </div>
                <Card className="p-4 ml-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge>{p.role}</Badge>
                    <Badge variant="secondary" className="capitalize">{p.format}</Badge>
                    {p.pillar && <span className="text-xs text-muted-foreground">{p.pillar}</span>}
                  </div>
                  <p className="text-sm leading-relaxed">{p.idea}</p>
                  <p className="text-xs text-muted-foreground mt-2">Why here: {p.why}</p>
                  <div className="mt-3">
                    <Button size="sm" variant="outline" onClick={() => writePost(p)} className="gap-2">
                      Write this post <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
