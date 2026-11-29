import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, GalleryHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface CarouselSlide {
  slide_number: number;
  layout?: string;
  headline: string;
  body_text?: string | null;
}

interface CarouselPreviewProps {
  /** Visual agent output. Accepts either `{visual_specs:{slides}}` or `{visual_specs:{visual_specs:{slides}}}`. */
  visualOutput?: Record<string, any> | null;
  /** Author line shown on the cover and closing slide. */
  authorName?: string;
  authorTitle?: string;
  /** Brand colours (hex) from the brand profile; used when the agent palette is not usable. */
  brandColors?: string[];
}

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const FALLBACK = ["#0f172a", "#38bdf8", "#a78bfa"];

function readSpecs(output?: Record<string, any> | null) {
  let specs = output?.visual_specs;
  if (specs?.visual_specs) specs = specs.visual_specs;
  const slides: CarouselSlide[] = Array.isArray(specs?.slides) ? specs.slides : [];
  const palette: string[] = Array.isArray(specs?.color_palette) ? specs.color_palette : [];
  return { slides, palette };
}

/** A LinkedIn-style document carousel rendered from the Visual agent's slide specs. */
export function CarouselPreview({ visualOutput, authorName, authorTitle, brandColors }: CarouselPreviewProps) {
  const { slides, palette } = useMemo(() => readSpecs(visualOutput), [visualOutput]);
  const [index, setIndex] = useState(0);

  const colors = useMemo(() => {
    const own = (brandColors ?? []).filter((c) => HEX.test(c));
    const agent = palette.filter((c) => HEX.test(c));
    const accent = own[1] ?? own[0] ?? agent[1] ?? agent[0] ?? FALLBACK[1];
    const accent2 = own[1] ? own[0] : agent[2] ?? FALLBACK[2];
    return { bg: FALLBACK[0], accent, accent2 };
  }, [palette, brandColors]);

  if (slides.length === 0) return null;
  const slide = slides[Math.min(index, slides.length - 1)];
  const isCover = index === 0;
  const isLast = index === slides.length - 1 && slides.length > 1;
  const lines = (slide.body_text ?? "").split("\n").map((l) => l.replace(/^[→•\-\s]+/, "").trim()).filter(Boolean);
  const asList = lines.length > 1;

  const go = (d: number) => setIndex((i) => Math.max(0, Math.min(slides.length - 1, i + d)));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <GalleryHorizontal className="h-4 w-4" /> Carousel · {slides.length} slides
        </h3>
        <span className="text-xs text-muted-foreground font-mono">
          {index + 1} / {slides.length}
        </span>
      </div>

      <Card className="overflow-hidden">
        <div
          className="relative aspect-square w-full overflow-hidden"
          style={{ background: `radial-gradient(120% 90% at 0% 0%, ${colors.accent}33 0%, transparent 55%), ${colors.bg}` }}
        >
          <div
            className="absolute inset-x-0 top-0 h-1.5"
            style={{ background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent2})` }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22 }}
              className={cn("absolute inset-0 flex flex-col p-8 text-white", isCover || isLast ? "justify-center" : "justify-start pt-12")}
            >
              <span className="font-mono text-xs tracking-widest mb-4" style={{ color: colors.accent }}>
                {String(slide.slide_number ?? index + 1).padStart(2, "0")}
              </span>
              <h4 className={cn("font-bold leading-tight text-balance", isCover ? "text-3xl" : "text-2xl")}>{slide.headline}</h4>
              {slide.body_text && !isCover && (
                asList ? (
                  <ul className="mt-6 space-y-3">
                    {lines.map((l, i) => (
                      <li key={i} className="flex gap-3 text-base text-white/85 leading-snug">
                        <span style={{ color: colors.accent }}>→</span>
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 text-lg text-white/85 leading-relaxed">{lines[0] ?? slide.body_text}</p>
                )
              )}
              {(isCover || isLast) && (authorName || authorTitle) && (
                <div className="mt-8 flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center font-semibold text-sm"
                    style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.accent2})` }}
                  >
                    {(authorName ?? "?").charAt(0)}
                  </div>
                  <div className="text-sm leading-tight">
                    <div className="font-medium">{authorName}</div>
                    {authorTitle && <div className="text-white/60">{authorTitle}</div>}
                  </div>
                </div>
              )}
              {isCover && <span className="absolute bottom-6 right-8 text-xs text-white/50">Swipe →</span>}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between p-3 border-t">
          <Button variant="ghost" size="icon" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous slide">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn("h-1.5 rounded-full transition-all", i === index ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/30")}
              />
            ))}
          </div>
          <Button variant="ghost" size="icon" onClick={() => go(1)} disabled={index === slides.length - 1} aria-label="Next slide">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
