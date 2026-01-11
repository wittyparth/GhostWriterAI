import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";

/**
 * BrandVoiceEngine - A stunning React component showcasing the Brand Voice Engine
 * Full light/dark theme support while maintaining all existing UI quality
 */
export function BrandVoiceEngine() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  
  // Interactive slider states
  const [formality, setFormality] = useState(82);
  const [humor, setHumor] = useState(45);
  const [emotion, setEmotion] = useState(60);
  const [technicality, setTechnicality] = useState(95);

  // Theme-aware accent
  const accent = isDark ? "#0db9f2" : "#0891B2";

  return (
    <div className={`min-h-screen font-display overflow-x-hidden antialiased transition-colors duration-500 ${
      isDark 
        ? 'bg-[#0B0E10] text-white selection:bg-[#0db9f2]/30' 
        : 'bg-[#F8FAFC] text-black selection:bg-[#0891B2]/30'
    }`}>
      {/* Custom Styles */}
      <style>{`
        .glass-card-dark {
          background: rgba(16, 20, 24, 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }
        
        .glass-card-light {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.1);
        }
        
        .glass-panel-dark {
          background: rgba(28, 35, 38, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }
        
        .glass-panel-light {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 4px 30px rgba(15, 23, 42, 0.05);
        }
        
        .glow-text-dark {
          text-shadow: 0 0 20px rgba(13, 185, 242, 0.5);
        }
        
        .glow-text-light {
          text-shadow: 0 0 20px rgba(8, 145, 178, 0.3);
        }

        .neon-blue-dark { box-shadow: 0 0 10px #0db9f2, 0 0 20px #0db9f2; }
        .neon-blue-light { box-shadow: 0 0 10px #0891B2, 0 0 15px #0891B2; }
        .neon-purple { box-shadow: 0 0 10px #8b5cf6, 0 0 20px #8b5cf6; }
        
        .grid-bg-dark {
          background-size: 40px 40px;
          background-image: radial-gradient(circle, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
        }
        
        .grid-bg-light {
          background-size: 40px 40px;
          background-image: radial-gradient(circle, rgba(15, 23, 42, 0.05) 1px, transparent 1px);
        }

        @keyframes dash {
          0% { stroke-dasharray: 1, 100; stroke-dashoffset: 0; }
          50% { stroke-dasharray: 50, 100; stroke-dashoffset: -35; }
          100% { stroke-dasharray: 50, 100; stroke-dashoffset: -124; }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-dash {
          animation: dash 1.5s ease-in-out infinite;
        }
        
        .animate-dash-slow {
          animation: dash 3s linear infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }

        /* Custom Range Slider */
        input[type=range] {
          -webkit-appearance: none; 
          background: transparent; 
        }
        
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #ffffff;
          cursor: pointer;
          margin-top: -6px; 
          box-shadow: 0 0 10px rgba(255,255,255,0.5);
        }

        input[type=range]::-webkit-slider-runnable-track {
          width: 100%;
          height: 4px;
          cursor: pointer;
          background: #334155;
          border-radius: 2px;
        }
      `}</style>

      <div className="relative min-h-screen w-full flex flex-col items-center justify-center py-12 md:py-24 overflow-hidden">
        {/* Ambient Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[150px] mix-blend-screen ${
            isDark ? 'bg-[#0db9f2]/8' : 'bg-[#0891B2]/5'
          }`}></div>
          <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] mix-blend-screen ${
            isDark ? 'bg-purple-500/10' : 'bg-purple-500/5'
          }`}></div>
          <div className={`absolute inset-0 opacity-20 ${isDark ? 'grid-bg-dark' : 'grid-bg-light'}`}></div>
        </div>
        
        <div className="layout-container relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8 flex flex-col gap-12 lg:gap-16">
          {/* Section Header */}
          <div className="flex flex-col items-start gap-4 max-w-4xl">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-2 ${
              isDark 
                ? 'bg-[#0db9f2]/10 border border-[#0db9f2]/30 text-[#0db9f2]'
                : 'bg-[#0891B2]/10 border border-[#0891B2]/30 text-[#0891B2]'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  isDark ? 'bg-[#0db9f2]' : 'bg-[#0891B2]'
                }`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${
                  isDark ? 'bg-[#0db9f2]' : 'bg-[#0891B2]'
                }`}></span>
              </span>
              Brand Voice Engine
            </div>
            <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              The 27-Parameter{" "}
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${
                isDark ? 'from-[#0db9f2] to-cyan-300' : 'from-[#0891B2] to-cyan-500'
              }`}>Identity Matrix</span>
            </h2>
            <p className={`text-lg md:text-xl max-w-2xl leading-relaxed ${
              isDark ? 'text-gray-400' : 'text-slate-600'
            }`}>
              Forget generic LLM outputs. Our Advanced RAG Pipeline funnels 27 distinct parameters into a bespoke profile for <span className={`font-medium ${isDark ? 'text-white' : 'text-black'}`}>your unique brand voice</span>.
            </p>
          </div>

          {/* Main Interactive Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            {/* Left Column: DNA Visualization */}
            <div className="lg:col-span-7 flex flex-col gap-8 relative group">
              <div className={`relative h-[600px] w-full rounded-2xl border overflow-hidden p-8 flex flex-col justify-between ${
                isDark 
                  ? 'border-white/5 bg-[#0e1216]'
                  : 'border-slate-200 bg-white shadow-lg'
              }`}>
                {/* Abstract DNA visualization background */}
                <div 
                  className={`absolute inset-0 mix-blend-overlay pointer-events-none bg-cover bg-center ${
                    isDark ? 'opacity-40' : 'opacity-20'
                  }`}
                  style={{
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDIyyL-n1GdXrfjXpqhCviHBoBec9P2f8WBeRjJarFonwfypHcuMKMASAmhrFyooZ031ubm7XlppuPFqODVi2Sf3XzmKlq1oH6I5xjUlEr2MyqW4Fz2mONal3p-QKmsaxOJzimbHLtilWKF2JNEz_hw9MX-9dxo3XtPVVmVoWcqbej6PFPPEt8DybqgKg5kIm4mGKsU8JdjhhqbD5tXsKk1eWJt-4yxhE3-cwacc03vDJeOILNc6TBJRteviqZ_6aMytMIcTp72vrf6')"
                  }}
                ></div>
                
                {/* Content Overlay on DNA */}
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="space-y-6">
                    <h1 className={`text-4xl md:text-5xl font-bold leading-tight max-w-lg ${
                      isDark ? 'text-white' : 'text-black'
                    }`}>
                      We don't prompt. <br/>
                      <span className={isDark ? 'text-white glow-text-dark' : 'text-black glow-text-light'}>We replicate your soul.</span>
                    </h1>
                    <div className="flex flex-wrap gap-3">
                      <div className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider ${
                        isDark 
                          ? 'bg-[#0db9f2]/20 border border-[#0db9f2]/30 text-[#0db9f2]'
                          : 'bg-[#0891B2]/10 border border-[#0891B2]/30 text-[#0891B2]'
                      }`}>
                        Advanced RAG Pipeline
                      </div>
                      <div className="px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-500 text-xs font-mono uppercase tracking-wider">
                        Multi-Agent Iteration
                      </div>
                    </div>
                  </div>

                  {/* Interactive Nodes Overlay */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
                    {/* Node 1 - Voice & Personality */}
                    <div className={`group/node p-4 rounded-lg border transition-all duration-300 cursor-default backdrop-blur-sm ${
                      isDark 
                        ? 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-[#0db9f2]/50'
                        : 'border-slate-200 bg-white/50 hover:bg-white hover:border-[#0891B2]/50 hover:shadow-md'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                          isDark 
                            ? 'bg-[#0db9f2]/20 text-[#0db9f2] border-[#0db9f2]/20 group-hover/node:neon-blue-dark'
                            : 'bg-[#0891B2]/10 text-[#0891B2] border-[#0891B2]/20 group-hover/node:neon-blue-light'
                        }`}>
                          <span className="material-symbols-outlined text-[18px]">psychology</span>
                        </div>
                        <span className={`text-sm font-bold ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>Voice & Personality</span>
                      </div>
                      <p className={`text-xs ${isDark ? 'text-gray-400 group-hover/node:text-gray-300' : 'text-slate-500 group-hover/node:text-slate-600'}`}>Calibrating tone, humor, and empathy levels across 8 sub-vectors.</p>
                      {/* Hover Expand Details */}
                      <div className="h-0 overflow-hidden group-hover/node:h-auto group-hover/node:mt-3 transition-all">
                        <div className={`grid grid-cols-2 gap-2 text-[10px] font-mono uppercase ${
                          isDark ? 'text-[#0db9f2]' : 'text-[#0891B2]'
                        }`}>
                          <span>&gt; Witty: 87%</span>
                          <span>&gt; Empathetic: 42%</span>
                          <span>&gt; Directness: 90%</span>
                          <span>&gt; Sarcasm: 12%</span>
                        </div>
                      </div>
                    </div>

                    {/* Node 2 - Professional Context */}
                    <div className={`group/node p-4 rounded-lg border transition-all duration-300 cursor-default backdrop-blur-sm ${
                      isDark 
                        ? 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-purple-500/50'
                        : 'border-slate-200 bg-white/50 hover:bg-white hover:border-purple-500/50 hover:shadow-md'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-500 border border-purple-500/20 group-hover/node:neon-purple transition-all">
                          <span className="material-symbols-outlined text-[18px]">hub</span>
                        </div>
                        <span className={`text-sm font-bold ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>Professional Context</span>
                      </div>
                      <p className={`text-xs ${isDark ? 'text-gray-400 group-hover/node:text-gray-300' : 'text-slate-500 group-hover/node:text-slate-600'}`}>Defining industry jargon, blacklist terms, and audience expectations.</p>
                    </div>

                    {/* Node 3 - Content Strategy */}
                    <div className={`group/node p-4 rounded-lg border transition-all duration-300 cursor-default backdrop-blur-sm ${
                      isDark 
                        ? 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-cyan-400/50'
                        : 'border-slate-200 bg-white/50 hover:bg-white hover:border-cyan-500/50 hover:shadow-md'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-500 border border-cyan-400/20 transition-all">
                          <span className="material-symbols-outlined text-[18px]">auto_graph</span>
                        </div>
                        <span className={`text-sm font-bold ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>Content Strategy</span>
                      </div>
                      <p className={`text-xs ${isDark ? 'text-gray-400 group-hover/node:text-gray-300' : 'text-slate-500 group-hover/node:text-slate-600'}`}>Structuring outputs for specific platform goals and engagement metrics.</p>
                    </div>

                    {/* Stats Mini */}
                    <div className="p-4 flex flex-col justify-center">
                      <div className={`flex justify-between items-end pb-2 mb-2 border-b ${
                        isDark ? 'border-white/10' : 'border-slate-200'
                      }`}>
                        <span className={`text-xs uppercase tracking-wider font-mono ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Parameters</span>
                        <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>27</span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className={`text-xs uppercase tracking-wider font-mono ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Precision</span>
                        <span className="text-xl font-bold" style={{ color: accent }}>99.8%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: The Voice Tuner */}
            <div className="lg:col-span-5 relative">
              {/* Glass Card */}
              <div className={`rounded-xl p-8 sticky top-24 w-full ${isDark ? 'glass-card-dark' : 'glass-card-light'}`}>
                {/* Header of Card */}
                <div className="flex items-center justify-between mb-8">
                  <h3 className={`text-xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-black'}`}>
                    <span className="material-symbols-outlined" style={{ color: accent }}>tune</span>
                    Voice Tuner
                  </h3>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${
                    isDark ? 'bg-black/40 border-white/5' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Live Sync</span>
                  </div>
                </div>

                {/* RAG Status Pulse */}
                <div className={`mb-8 p-4 rounded-lg border relative overflow-hidden ${
                  isDark ? 'bg-black/30 border-white/5' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className={`absolute inset-0 animate-shimmer ${
                    isDark ? 'bg-gradient-to-r from-transparent via-[#0db9f2]/5 to-transparent' : 'bg-gradient-to-r from-transparent via-[#0891B2]/5 to-transparent'
                  }`}></div>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path 
                          className={isDark ? 'text-gray-800' : 'text-slate-300'}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="3"
                        />
                        <path 
                          className="animate-dash" 
                          style={{ color: accent }}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeDasharray="75, 100" 
                          strokeLinecap="round" 
                          strokeWidth="3"
                        />
                      </svg>
                      <span className={`absolute text-[10px] font-bold ${isDark ? 'text-white' : 'text-black'}`}>RAG</span>
                    </div>
                    <div className="flex flex-col">
                      <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-black'}`}>Retrieving Context...</span>
                      <span className={`text-[10px] font-mono ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Syncing with Knowledge Base (12ms)</span>
                    </div>
                  </div>
                </div>

                {/* Sliders */}
                <div className="space-y-6">
                  {/* Slider 1 - Formality */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Formality</span>
                      <span className="font-mono text-xs" style={{ color: accent }}>{formality}/100</span>
                    </div>
                    <div className={`relative h-1 w-full rounded ${isDark ? 'bg-gray-700/50' : 'bg-slate-200'}`}>
                      <div 
                        className="absolute h-full rounded transition-all" 
                        style={{ 
                          width: `${formality}%`,
                          background: `linear-gradient(to right, ${accent}80, ${accent})`
                        }}
                      ></div>
                      <input 
                        className="absolute w-full h-4 -top-1.5 opacity-0 cursor-pointer z-10" 
                        max="100" 
                        min="0" 
                        type="range" 
                        value={formality}
                        onChange={(e) => setFormality(Number(e.target.value))}
                      />
                      <div 
                        className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full cursor-grab pointer-events-none transition-all ${
                          isDark ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'bg-white shadow-lg'
                        }`}
                        style={{ left: `${formality}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>

                  {/* Slider 2 - Humor & Wit */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Humor & Wit</span>
                      <span className="text-purple-500 font-mono text-xs">{humor}/100</span>
                    </div>
                    <div className={`relative h-1 w-full rounded ${isDark ? 'bg-gray-700/50' : 'bg-slate-200'}`}>
                      <div 
                        className="absolute h-full bg-gradient-to-r from-purple-500/50 to-purple-500 rounded transition-all" 
                        style={{ width: `${humor}%` }}
                      ></div>
                      <input 
                        className="absolute w-full h-4 -top-1.5 opacity-0 cursor-pointer z-10" 
                        max="100" 
                        min="0" 
                        type="range" 
                        value={humor}
                        onChange={(e) => setHumor(Number(e.target.value))}
                      />
                      <div 
                        className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full cursor-grab pointer-events-none transition-all ${
                          isDark ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'bg-white shadow-lg'
                        }`}
                        style={{ left: `${humor}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>

                  {/* Slider 3 - Emotion */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Emotion</span>
                      <span className="text-cyan-500 font-mono text-xs">{emotion}/100</span>
                    </div>
                    <div className={`relative h-1 w-full rounded ${isDark ? 'bg-gray-700/50' : 'bg-slate-200'}`}>
                      <div 
                        className="absolute h-full bg-gradient-to-r from-cyan-400/50 to-cyan-400 rounded transition-all" 
                        style={{ width: `${emotion}%` }}
                      ></div>
                      <input 
                        className="absolute w-full h-4 -top-1.5 opacity-0 cursor-pointer z-10" 
                        max="100" 
                        min="0" 
                        type="range" 
                        value={emotion}
                        onChange={(e) => setEmotion(Number(e.target.value))}
                      />
                      <div 
                        className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full cursor-grab pointer-events-none transition-all ${
                          isDark ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'bg-white shadow-lg'
                        }`}
                        style={{ left: `${emotion}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>

                  {/* Slider 4 - Technicality */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Technicality</span>
                      <span className={`font-mono text-xs ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{technicality}/100</span>
                    </div>
                    <div className={`relative h-1 w-full rounded ${isDark ? 'bg-gray-700/50' : 'bg-slate-200'}`}>
                      <div 
                        className={`absolute h-full rounded transition-all ${isDark ? 'bg-white' : 'bg-slate-700'}`}
                        style={{ width: `${technicality}%` }}
                      ></div>
                      <input 
                        className="absolute w-full h-4 -top-1.5 opacity-0 cursor-pointer z-10" 
                        max="100" 
                        min="0" 
                        type="range" 
                        value={technicality}
                        onChange={(e) => setTechnicality(Number(e.target.value))}
                      />
                      <div 
                        className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full cursor-grab pointer-events-none transition-all ${
                          isDark ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'bg-white shadow-lg border border-slate-200'
                        }`}
                        style={{ left: `${technicality}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Multi-Agent Progress */}
                <div className={`mt-8 pt-6 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-4">
                    {/* Circular Progress */}
                    <div className="relative w-12 h-12 flex-shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path 
                          className={isDark ? 'text-gray-800' : 'text-slate-200'}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2"
                        />
                        <path 
                          className={`animate-dash-slow ${isDark ? 'text-white' : 'text-slate-700'}`}
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeDasharray="60, 100" 
                          strokeLinecap="round" 
                          strokeWidth="2"
                        />
                      </svg>
                      <span className={`absolute inset-0 flex items-center justify-center text-[10px] font-bold ${
                        isDark ? 'text-white' : 'text-black'
                      }`}>3/5</span>
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                      <div className="flex justify-between items-center">
                        <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-black'}`}>Fine-Tuning</span>
                        <span className="text-[10px] animate-pulse" style={{ color: accent }}>Processing...</span>
                      </div>
                      <div className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        <span className={isDark ? 'text-gray-600' : 'text-slate-400'}>Validator Aligning...</span> <br/>
                        <span className={isDark ? 'text-white' : 'text-black'}>Strategist Structuring...</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className={`mt-12 text-center text-sm relative z-10 flex flex-col md:flex-row items-center gap-4 ${
          isDark ? 'text-gray-500' : 'text-slate-500'
        }`}>
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">lock</span>
            End-to-End Encrypted
          </span>
          <span className={`hidden md:block w-1 h-1 rounded-full ${isDark ? 'bg-gray-700' : 'bg-slate-300'}`}></span>
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">bolt</span>
            Processed in 1.2s
          </span>
        </div>
      </div>
    </div>
  );
}

export default BrandVoiceEngine;
