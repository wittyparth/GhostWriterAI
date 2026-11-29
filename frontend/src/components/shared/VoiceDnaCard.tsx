import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Dna, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { analyzeVoice, type VoiceDna } from "@/services/studio";

const METERS: { key: string; label: string; max: number; unit?: string }[] = [
  { key: "avg_sentence_words", label: "Avg sentence length", max: 30, unit: " words" },
  { key: "sentence_variety", label: "Rhythm variety", max: 12 },
  { key: "numbers_per_100_words", label: "Numbers per 100 words", max: 20 },
  { key: "question_rate", label: "Questions per sentence", max: 0.5 },
];

function Chips({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <p className="text-xs text-muted-foreground mb-1.5">{title}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <Badge key={it} variant="secondary" className="font-normal">{it}</Badge>
        ))}
      </div>
    </div>
  );
}

/** Learns a measurable voice fingerprint from the author's own writing and saves it to the profile. */
export function VoiceDnaCard() {
  const [text, setText] = useState("");
  const learn = useMutation({
    mutationFn: () => {
      const samples = text.split(/\n\s*---+\s*\n/).map((s) => s.trim()).filter(Boolean);
      return analyzeVoice(samples, true);
    },
    onSuccess: () => toast.success("Voice DNA saved. Every agent now writes in your voice."),
    onError: (e: Error) => toast.error(e.message || "Could not analyse your voice"),
  });
  const dna: VoiceDna | undefined = learn.data;

  return (
    <Card className="p-6 space-y-4">
      <div>
        <h3 className="font-semibold flex items-center gap-2"><Dna className="h-5 w-5" /> Voice DNA</h3>
        <p className="text-sm text-muted-foreground">
          Paste 1 to 3 things you have written. We measure how you write and teach every agent to match it. Separate samples with a line of ---
        </p>
      </div>
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your own writing here..."
        className="min-h-[130px] resize-none"
      />
      <Button onClick={() => learn.mutate()} disabled={text.trim().length < 80 || learn.isPending} className="gap-2">
        {learn.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Dna className="h-4 w-4" />}
        {learn.isPending ? "Reading your writing..." : "Learn my voice"}
      </Button>

      {dna && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 pt-2 border-t">
          {dna.summary && <p className="text-sm leading-relaxed pt-3">{dna.summary}</p>}
          <div className="grid sm:grid-cols-2 gap-3">
            {METERS.map((m) => {
              const v = dna.metrics?.[m.key] ?? 0;
              return (
                <div key={m.key}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{m.label}</span>
                    <span className="font-mono">{v}{m.unit ?? ""}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (v / m.max) * 100)}%` }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <Chips title="How you open" items={dna.openers} />
          <Chips title="Signature moves" items={dna.signature_moves} />
          <Chips title="Your vocabulary" items={dna.vocabulary} />
          <Chips title="You never say" items={dna.never_say} />
        </motion.div>
      )}
    </Card>
  );
}
