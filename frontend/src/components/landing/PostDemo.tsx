import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Target, Pen, Zap, FileText, Check, CheckCircle, Sparkles, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

/**
 * PostGenerationDemo - Full interactive demo of the post generation flow
 * Shows all agent steps cycling through with dummy data
 * Full light/dark theme support
 */

type DemoStep = "validator" | "strategist" | "writer" | "optimizer" | "review";

const DEMO_STEPS: DemoStep[] = ["validator", "strategist", "writer", "optimizer", "review"];

const STEP_LABELS: Record<DemoStep, string> = {
  validator: "Validator",
  strategist: "Strategist",
  writer: "Writer",
  optimizer: "Optimizer",
  review: "Review"
};

const STEP_ICONS: Record<DemoStep, React.ElementType> = {
  validator: Search,
  strategist: Target,
  writer: Pen,
  optimizer: Zap,
  review: FileText
};

// Dummy data for each step
const DEMO_DATA = {
  rawIdea: "Share how I went from 0 to 10k LinkedIn followers in 90 days using AI tools",
  
  validator: {
    decision: "APPROVE",
    quality_score: 8.7,
    brand_alignment_score: 9.2,
    reasoning: "Strong personal story with measurable results. Highly relevant to your audience interested in growth and AI tools.",
    concerns: ["Consider adding specific tools used", "Might be perceived as humble-bragging"],
    suggestions: ["Include specific tactics", "Add a failure point for authenticity", "End with actionable advice"]
  },
  
  strategist: {
    recommended_format: "text",
    format_reasoning: "Personal story posts perform best as text-only content. The narrative arc will drive engagement.",
    structure_type: "story_arc",
    tone: "conversational",
    hook_types: ["contrarian", "number_hook", "personal_story"],
    psychological_triggers: ["curiosity", "social_proof", "authority", "fear_of_missing_out"]
  },
  
  writer: {
    hooks: [
      { version: 1, text: "90 days ago I had 47 LinkedIn followers.\n\nToday? 10,247.\n\nHere's exactly what happened 👇", hook_type: "number_hook", score: 9.2, reasoning: "Strong contrast with specific numbers creates curiosity" },
      { version: 2, text: "Everyone told me LinkedIn was dead.\n\nI proved them wrong with these 5 AI tools.", hook_type: "contrarian", score: 8.8, reasoning: "Contrarian angle with promise of valuable tools" },
      { version: 3, text: "I was mass-posting content for months.\n\nZero growth. Then I discovered AI.", hook_type: "personal_story", score: 8.5, reasoning: "Relatable pain point with transformation promise" }
    ],
    body_content: `Week 1-2: The Setup
→ Defined my niche: AI + Productivity
→ Studied 50 viral posts in my space
→ Created my content pillars

Week 3-4: The System
→ Used AI to analyze winning hooks
→ Built a content calendar (3x/week)
→ Started engaging 30 min daily

Week 5-8: The Compound Effect
→ First post hit 5K impressions
→ Comments started rolling in
→ Connection requests daily

Week 9-12: The Explosion
→ One post went mega-viral (50K views)
→ Got featured in a newsletter
→ Inbound leads started flowing

The real secret? Consistency + AI-powered optimization.`,
    cta: "What's holding you back from growing on LinkedIn?\n\nDrop a comment below—I'll reply to everyone 👇",
    hashtags: ["LinkedInGrowth", "AITools", "PersonalBrand", "ContentCreation"],
    formatting_metadata: { word_count: 156, line_count: 24, reading_time_seconds: 45 }
  },
  
  optimizer: {
    quality_score: 9.1,
    brand_consistency_score: 9.4,
    predicted_impressions_min: 25000,
    predicted_impressions_max: 75000,
    predicted_engagement_rate: 4.8,
    improvements: ["Optimized line breaks for mobile", "Adjusted emoji placement", "Enhanced CTA clarity"]
  }
};

export function PostDemo() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  
  const [currentStep, setCurrentStep] = useState<DemoStep>("validator");
  const [selectedHookIndex, setSelectedHookIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const currentStepIndex = DEMO_STEPS.indexOf(currentStep);

  // Auto-cycle through steps
  useEffect(() => {
    if (!autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const currentIndex = DEMO_STEPS.indexOf(prev);
        return DEMO_STEPS[(currentIndex + 1) % DEMO_STEPS.length];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const goToStep = (step: DemoStep) => {
    setAutoPlay(false);
    setCurrentStep(step);
  };

  const goNext = () => {
    setAutoPlay(false);
    const nextIndex = (currentStepIndex + 1) % DEMO_STEPS.length;
    setCurrentStep(DEMO_STEPS[nextIndex]);
  };

  const goPrev = () => {
    setAutoPlay(false);
    const prevIndex = currentStepIndex === 0 ? DEMO_STEPS.length - 1 : currentStepIndex - 1;
    setCurrentStep(DEMO_STEPS[prevIndex]);
  };

  // Theme-aware accent color
  const accent = isDark ? "#0db9f2" : "#0891B2";

  return (
    <div className={`font-display transition-colors duration-500 ${
      isDark ? 'bg-[#0B0E10] text-white' : 'bg-[#F8FAFC] text-black'
    }`}>
      <style>{`
        .glass-panel-dark {
          background: rgba(17, 22, 24, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .glass-panel-light {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 4px 24px rgba(15, 23, 42, 0.08);
        }
        .agent-validator { background: #10B981; }
        .agent-strategist { background: #8B5CF6; }
        .agent-writer { background: #3B82F6; }
        .agent-optimizer { background: #F59E0B; }
        .agent-review { background: #EC4899; }
        .text-agent-validator { color: #10B981; }
        .text-agent-strategist { color: #8B5CF6; }
        .text-agent-writer { color: #3B82F6; }
        .text-agent-optimizer { color: #F59E0B; }
        .text-agent-review { color: #EC4899; }
        .border-agent-validator { border-color: rgba(16, 185, 129, 0.4); }
        .border-agent-strategist { border-color: rgba(139, 92, 246, 0.4); }
        .border-agent-writer { border-color: rgba(59, 130, 246, 0.4); }
        .border-agent-optimizer { border-color: rgba(245, 158, 11, 0.4); }
        .border-agent-review { border-color: rgba(236, 72, 153, 0.4); }
      `}</style>

      <section className="py-24 px-4 md:px-8 relative">
        {/* Background */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[600px] blur-[150px] rounded-full pointer-events-none z-0 ${
          isDark ? 'bg-[#0db9f2]/5' : 'bg-[#0891B2]/5'
        }`}></div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
              isDark 
                ? 'bg-pink-500/10 border border-pink-500/30 text-pink-400'
                : 'bg-pink-500/10 border border-pink-500/30 text-pink-600'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
              </span>
              Interactive Demo
            </div>
            <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              Watch The{" "}
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${
                isDark ? 'from-[#0db9f2] to-cyan-300' : 'from-[#0891B2] to-cyan-500'
              }`}>
                Magic Happen
              </span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-slate-600'
            }`}>
              Experience the full post generation flow. Click any step to explore.
            </p>
          </div>

          {/* Step Navigation */}
          <div className="mb-8">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {DEMO_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[step];
                const isActive = step === currentStep;
                const isPast = index < currentStepIndex;
                
                return (
                  <div key={step} className="flex-1 flex flex-col items-center relative">
                    {/* Connector */}
                    {index < DEMO_STEPS.length - 1 && (
                      <div className={`absolute top-4 left-1/2 w-full h-0.5 transition-colors duration-300 ${
                        isPast ? "bg-emerald-500" : isDark ? "bg-white/10" : "bg-slate-200"
                      }`} />
                    )}
                    
                    {/* Step button */}
                    <button
                      onClick={() => goToStep(step)}
                      className={`relative z-10 size-8 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                        isActive ? `agent-${step} border-transparent text-white scale-110` :
                        isPast ? "bg-emerald-500 border-emerald-500 text-white" :
                        isDark 
                          ? "bg-[#0B0E10] border-white/20 text-white/50 hover:border-white/40"
                          : "bg-white border-slate-200 text-slate-400 hover:border-slate-400"
                      }`}
                    >
                      {isPast ? <Check className="size-4" /> : <Icon className="size-3.5" />}
                    </button>
                    
                    {/* Label */}
                    <span className={`mt-2 text-xs font-medium transition-colors ${
                      isActive ? `text-agent-${step}` : 
                      isPast ? "text-emerald-500" : 
                      isDark ? "text-gray-500" : "text-slate-400"
                    }`}>
                      {STEP_LABELS[step]}
                    </span>
                  </div>
                );
              })}
            </div>
            
            {/* Progress bar */}
            <div className={`mt-4 h-1 rounded-full overflow-hidden max-w-3xl mx-auto ${
              isDark ? 'bg-white/5' : 'bg-slate-200'
            }`}>
              <motion.div
                className={`h-full rounded-full ${
                  isDark ? 'bg-gradient-to-r from-[#0db9f2] to-cyan-400' : 'bg-gradient-to-r from-[#0891B2] to-cyan-500'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${((currentStepIndex + 1) / DEMO_STEPS.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Main Content Area */}
          <div className={`rounded-2xl overflow-hidden ${isDark ? 'glass-panel-dark' : 'glass-panel-light'}`}>
            {/* Agent Header */}
            <div className={`p-4 border-b flex items-center justify-between ${
              isDark ? 'border-white/5' : 'border-slate-100'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`agent-${currentStep} size-10 rounded-lg flex items-center justify-center`}>
                  {(() => { const Icon = STEP_ICONS[currentStep]; return <Icon className="size-5 text-white" />; })()}
                </div>
                <div>
                  <h3 className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>{STEP_LABELS[currentStep]} Agent</h3>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      <Check className="size-3" /> Complete
                    </span>
                    <span className={`text-xs font-mono ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>2.4s</span>
                  </div>
                </div>
              </div>
              
              {/* Navigation */}
              <div className="flex items-center gap-2">
                <button onClick={goPrev} className={`size-8 rounded-lg flex items-center justify-center transition-colors ${
                  isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-slate-100 hover:bg-slate-200'
                }`}>
                  <ChevronLeft className="size-4" />
                </button>
                <button onClick={goNext} className={`size-8 rounded-lg flex items-center justify-center transition-colors ${
                  isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-slate-100 hover:bg-slate-200'
                }`}>
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>

            {/* Step Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* VALIDATOR STEP */}
                  {currentStep === "validator" && (
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {/* Idea Input */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Your Idea</h4>
                          <p className={isDark ? 'text-white' : 'text-black'}>"{DEMO_DATA.rawIdea}"</p>
                        </div>
                        
                        {/* Decision */}
                        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                          <div className="flex items-center gap-3">
                            <CheckCircle className="size-6 text-emerald-500" />
                            <div>
                              <h4 className="font-semibold text-emerald-500">Idea Approved</h4>
                              <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{DEMO_DATA.validator.reasoning}</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Suggestions */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            <Sparkles className="size-4" style={{ color: accent }} /> Suggestions
                          </h4>
                          <ul className="space-y-2">
                            {DEMO_DATA.validator.suggestions.map((s, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm">
                                <span style={{ color: accent }}>→</span>
                                <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Scores */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className={`p-4 rounded-xl border text-center ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.validator.quality_score}</div>
                            <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Quality Score</div>
                            <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}>
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${DEMO_DATA.validator.quality_score * 10}%` }}></div>
                            </div>
                          </div>
                          <div className={`p-4 rounded-xl border text-center ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.validator.brand_alignment_score}</div>
                            <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Brand Alignment</div>
                            <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}>
                              <div className="h-full bg-purple-500 rounded-full" style={{ width: `${DEMO_DATA.validator.brand_alignment_score * 10}%` }}></div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Agent Thoughts */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Agent Thoughts</h4>
                          <div className="space-y-2 text-sm">
                            {["Analyzing content idea...", "Checking brand voice alignment...", "Evaluating viral potential...", "Assessment complete ✓"].map((t, i) => (
                              <div key={i} className={`p-2 rounded-lg border-l-2 border-emerald-500/40 ${
                                isDark ? 'bg-white/5 text-gray-300' : 'bg-white text-slate-700'
                              }`}>{t}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STRATEGIST STEP */}
                  {currentStep === "strategist" && (
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {/* Format Recommendation */}
                        <div className="p-5 rounded-xl bg-purple-500/10 border border-purple-500/30">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="size-10 rounded-lg bg-purple-500 flex items-center justify-center">
                              <FileText className="size-5 text-white" />
                            </div>
                            <div>
                              <h4 className={`font-semibold capitalize ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.strategist.recommended_format} Post Recommended</h4>
                            </div>
                          </div>
                          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{DEMO_DATA.strategist.format_reasoning}</p>
                        </div>
                        
                        {/* Structure & Tone */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className={`p-4 rounded-xl border ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <h4 className={`text-xs mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Structure</h4>
                            <p className={`font-medium capitalize ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.strategist.structure_type.replace(/_/g, " ")}</p>
                          </div>
                          <div className={`p-4 rounded-xl border ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <h4 className={`text-xs mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Tone</h4>
                            <p className={`font-medium capitalize ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.strategist.tone}</p>
                          </div>
                        </div>
                        
                        {/* Hook Types */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Recommended Hook Types</h4>
                          <div className="flex flex-wrap gap-2">
                            {DEMO_DATA.strategist.hook_types.map(h => (
                              <span key={h} className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-500 text-xs capitalize">
                                {h.replace(/_/g, " ")}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Psychological Triggers */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Psychological Triggers</h4>
                          <div className="flex flex-wrap gap-2">
                            {DEMO_DATA.strategist.psychological_triggers.map(t => (
                              <span key={t} className={`px-3 py-1 rounded-full text-xs capitalize ${
                                isDark ? 'bg-white/5 border border-white/10 text-gray-300' : 'bg-slate-100 border border-slate-200 text-slate-700'
                              }`}>
                                {t.replace(/_/g, " ")}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        {/* Agent Thoughts */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Agent Thoughts</h4>
                          <div className="space-y-2 text-sm">
                            {["Analyzing content format options...", "Story arc will maximize engagement...", "Identifying psychological hooks...", "Strategy defined ✓"].map((t, i) => (
                              <div key={i} className={`p-2 rounded-lg border-l-2 border-purple-500/40 ${
                                isDark ? 'bg-white/5 text-gray-300' : 'bg-white text-slate-700'
                              }`}>{t}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* WRITER STEP */}
                  {currentStep === "writer" && (
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {/* Hook Variations */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Hook Variations</h4>
                          <div className="space-y-2">
                            {DEMO_DATA.writer.hooks.map((hook, i) => (
                              <div 
                                key={i}
                                onClick={() => setSelectedHookIndex(i)}
                                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                                  selectedHookIndex === i 
                                    ? "bg-blue-500/10 border-blue-500/50" 
                                    : isDark 
                                      ? "bg-white/5 border-white/10 hover:border-white/30"
                                      : "bg-white border-slate-200 hover:border-slate-400"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span className={`size-6 rounded flex items-center justify-center text-xs font-medium shrink-0 ${
                                    selectedHookIndex === i ? "bg-blue-500 text-white" : isDark ? "bg-white/10" : "bg-slate-200"
                                  }`}>{hook.version}</span>
                                  <div className="flex-1">
                                    <p className={`text-sm whitespace-pre-line ${isDark ? 'text-white' : 'text-black'}`}>{hook.text}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                      <span className={`px-2 py-0.5 rounded text-xs capitalize ${isDark ? 'bg-white/10 text-gray-400' : 'bg-slate-100 text-slate-600'}`}>{hook.hook_type.replace(/_/g, " ")}</span>
                                      <span className="flex items-center gap-1 text-amber-500 text-xs">
                                        <Star className="size-3 fill-amber-500" /> {hook.score}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Body Content */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Body Content</h4>
                          <div className={`p-4 rounded-lg text-sm whitespace-pre-line max-h-[200px] overflow-y-auto ${
                            isDark ? 'bg-[#0B0E10]/50 text-gray-300' : 'bg-white text-slate-700'
                          }`}>
                            {DEMO_DATA.writer.body_content}
                          </div>
                        </div>
                        
                        {/* CTA */}
                        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
                          <h4 className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Call to Action</h4>
                          <p className={`text-sm whitespace-pre-line ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.writer.cta}</p>
                        </div>
                        
                        {/* Hashtags & Stats */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className={`p-4 rounded-xl border ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <h4 className={`text-xs mb-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Hashtags</h4>
                            <div className="flex flex-wrap gap-1">
                              {DEMO_DATA.writer.hashtags.map(t => (
                                <span key={t} className={`px-2 py-0.5 rounded text-xs ${
                                  isDark ? 'bg-[#0db9f2]/20 text-[#0db9f2]' : 'bg-[#0891B2]/10 text-[#0891B2]'
                                }`}>#{t}</span>
                              ))}
                            </div>
                          </div>
                          <div className={`p-4 rounded-xl border ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="grid grid-cols-3 gap-2 text-center">
                              <div>
                                <div className={`text-lg font-bold ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.writer.formatting_metadata.word_count}</div>
                                <div className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Words</div>
                              </div>
                              <div>
                                <div className={`text-lg font-bold ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.writer.formatting_metadata.line_count}</div>
                                <div className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Lines</div>
                              </div>
                              <div>
                                <div className={`text-lg font-bold ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.writer.formatting_metadata.reading_time_seconds}s</div>
                                <div className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Read</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* OPTIMIZER STEP */}
                  {currentStep === "optimizer" && (
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {/* Quality Scores */}
                        <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                          <div className="flex items-center gap-4">
                            <div className="relative size-24">
                              <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                                <path className={isDark ? "text-white/10" : "text-slate-200"} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="2.5"/>
                                <path className="text-amber-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${DEMO_DATA.optimizer.quality_score * 10}, 100`} strokeLinecap="round" strokeWidth="2.5"/>
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.optimizer.quality_score}</span>
                                <span className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>/10</span>
                              </div>
                            </div>
                            <div className="flex-1 space-y-3">
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>Quality Score</span>
                                  <span className={isDark ? 'text-white' : 'text-black'}>{DEMO_DATA.optimizer.quality_score}</span>
                                </div>
                                <div className={`h-1.5 rounded-full ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}><div className="h-full bg-amber-500 rounded-full" style={{ width: `${DEMO_DATA.optimizer.quality_score * 10}%` }}></div></div>
                              </div>
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>Brand Consistency</span>
                                  <span className={isDark ? 'text-white' : 'text-black'}>{DEMO_DATA.optimizer.brand_consistency_score}</span>
                                </div>
                                <div className={`h-1.5 rounded-full ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}><div className="h-full bg-emerald-500 rounded-full" style={{ width: `${DEMO_DATA.optimizer.brand_consistency_score * 10}%` }}></div></div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Improvements */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Optimizations Applied</h4>
                          <ul className="space-y-2">
                            {DEMO_DATA.optimizer.improvements.map((imp, i) => (
                              <li key={i} className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                                <Check className="size-4 text-emerald-500" /> {imp}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Predicted Performance */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Predicted Performance</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className={`p-4 rounded-lg text-center ${isDark ? 'bg-[#0B0E10]/50' : 'bg-white'}`}>
                              <div className={`text-xl font-bold font-mono ${isDark ? 'text-white' : 'text-black'}`}>
                                {(DEMO_DATA.optimizer.predicted_impressions_min / 1000).toFixed(0)}K - {(DEMO_DATA.optimizer.predicted_impressions_max / 1000).toFixed(0)}K
                              </div>
                              <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Impressions</div>
                            </div>
                            <div className={`p-4 rounded-lg text-center ${isDark ? 'bg-[#0B0E10]/50' : 'bg-white'}`}>
                              <div className="text-xl font-bold font-mono" style={{ color: accent }}>
                                {DEMO_DATA.optimizer.predicted_engagement_rate}%
                              </div>
                              <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Engagement Rate</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Agent Thoughts */}
                        <div className={`p-4 rounded-xl border ${
                          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                        }`}>
                          <h4 className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Agent Thoughts</h4>
                          <div className="space-y-2 text-sm">
                            {["Running final optimization pass...", "Optimizing for LinkedIn algorithm...", "Predicting engagement metrics...", "Optimization complete ✓"].map((t, i) => (
                              <div key={i} className={`p-2 rounded-lg border-l-2 border-amber-500/40 ${
                                isDark ? 'bg-white/5 text-gray-300' : 'bg-white text-slate-700'
                              }`}>{t}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* REVIEW STEP */}
                  {currentStep === "review" && (
                    <div className="grid lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {/* Success Banner */}
                        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
                          <div className="size-10 rounded-lg bg-emerald-500 flex items-center justify-center">
                            <Check className="size-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-emerald-500">Your Post is Ready</h4>
                            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>All AI agents have completed their work</p>
                          </div>
                        </div>
                        
                        {/* Final Scores */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className={`p-4 rounded-xl border text-center ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.optimizer.quality_score}/10</div>
                            <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Quality Score</div>
                          </div>
                          <div className={`p-4 rounded-xl border text-center ${
                            isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="text-2xl font-bold" style={{ color: accent }}>{DEMO_DATA.optimizer.predicted_engagement_rate}%</div>
                            <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Predicted Engagement</div>
                          </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-3">
                          <button className={`p-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 ${
                            isDark 
                              ? 'bg-[#0db9f2] text-[#0B0E10]'
                              : 'bg-[#0891B2] text-white'
                          }`}>
                            📋 Copy Post
                          </button>
                          <button className={`p-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
                            isDark 
                              ? 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}>
                            📅 Schedule
                          </button>
                        </div>
                      </div>
                      
                      {/* LinkedIn Preview */}
                      <div className={`rounded-xl overflow-hidden ${
                        isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-slate-200 shadow-sm'
                      }`}>
                        <div className={`p-4 border-b flex items-center gap-3 ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                          <div className={`size-11 rounded-full flex items-center justify-center font-bold text-sm ${
                            isDark 
                              ? 'bg-gradient-to-br from-[#0db9f2] to-cyan-400 text-[#0B0E10]'
                              : 'bg-gradient-to-br from-[#0891B2] to-cyan-500 text-white'
                          }`}>YN</div>
                          <div>
                            <div className={`font-medium ${isDark ? 'text-white' : 'text-black'}`}>Your Name</div>
                            <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Your Title • Just now • 🌐</div>
                          </div>
                        </div>
                        <div className="p-4 max-h-[280px] overflow-y-auto text-sm">
                          <p className={`font-bold whitespace-pre-line ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.writer.hooks[selectedHookIndex].text}</p>
                          <p className={`mt-3 whitespace-pre-line ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{DEMO_DATA.writer.body_content}</p>
                          <p className={`font-medium mt-3 whitespace-pre-line ${isDark ? 'text-white' : 'text-black'}`}>{DEMO_DATA.writer.cta}</p>
                          <p className="mt-3" style={{ color: accent }}>
                            {DEMO_DATA.writer.hashtags.map(t => `#${t}`).join(" ")}
                          </p>
                        </div>
                        <div className={`p-3 border-t flex justify-between text-xs ${
                          isDark ? 'border-white/5 text-gray-400' : 'border-slate-100 text-slate-500'
                        }`}>
                          <button className="flex items-center gap-1 hover:text-current transition-colors">👍 Like</button>
                          <button className="flex items-center gap-1 hover:text-current transition-colors">💬 Comment</button>
                          <button className="flex items-center gap-1 hover:text-current transition-colors">🔄 Repost</button>
                          <button className="flex items-center gap-1 hover:text-current transition-colors">📤 Send</button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Auto-play toggle */}
          <div className="flex justify-center mt-6">
            <button 
              onClick={() => setAutoPlay(!autoPlay)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                autoPlay 
                  ? isDark 
                    ? 'bg-[#0db9f2]/20 text-[#0db9f2] border border-[#0db9f2]/30'
                    : 'bg-[#0891B2]/10 text-[#0891B2] border border-[#0891B2]/30'
                  : isDark 
                    ? 'bg-white/5 text-gray-400 border border-white/10'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'
              }`}
            >
              {autoPlay ? "⏸ Auto-playing" : "▶ Start Auto-play"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PostDemo;
