import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";

/**
 * BrandVoiceEngine - A stunning React component showcasing the Brand Voice Engine
 * Converted from brand.html and themed to match the AgentsGrid page
 */
export function BrandVoiceEngine() {
  const { isAuthenticated } = useAuthStore();
  
  // Interactive slider states
  const [formality, setFormality] = useState(82);
  const [humor, setHumor] = useState(45);
  const [emotion, setEmotion] = useState(60);
  const [technicality, setTechnicality] = useState(95);

  return (
    <div className="dark min-h-screen bg-[#111c21] text-white font-display overflow-x-hidden antialiased selection:bg-[#19a1e6]/30">
      {/* Custom Styles */}
      <style>{`
        .glass-card {
          background: rgba(16, 20, 24, 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }
        
        .glass-panel {
          background: rgba(28, 35, 38, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }
        
        .glow-text {
          text-shadow: 0 0 20px rgba(25, 161, 230, 0.5);
        }

        .neon-blue { box-shadow: 0 0 10px #19a1e6, 0 0 20px #19a1e6; }
        .neon-purple { box-shadow: 0 0 10px #8b5cf6, 0 0 20px #8b5cf6; }
        
        .grid-bg {
          background-size: 40px 40px;
          background-image: radial-gradient(circle, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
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

      {/* Navbar - matching AgentsGrid style */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#111c21]/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-6 lg:px-12 max-w-7xl mx-auto w-full">
          <Link to="/" className="flex items-center gap-3 text-white">
            <div className="flex items-center justify-center size-8 rounded-lg bg-[#19a1e6]/20 text-[#19a1e6]">
              <span className="material-symbols-outlined text-[20px]">smart_toy</span>
            </div>
            <h2 className="text-lg font-bold tracking-tight">GhostWriterAI</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-gray-300 hover:text-white transition-colors" to="/#features">Features</Link>
            <Link className="text-sm font-medium text-gray-300 hover:text-white transition-colors" to="/agents">Agents</Link>
            <Link className="text-sm font-medium text-[#19a1e6] hover:text-white transition-colors" to="/brand">Brand Voice</Link>
          </nav>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link 
                to="/app/dashboard" 
                className="flex h-9 items-center justify-center rounded-lg bg-[#19a1e6] px-4 text-sm font-bold text-white shadow-[0_0_15px_rgba(25,161,230,0.4)] hover:shadow-[0_0_25px_rgba(25,161,230,0.6)] hover:bg-[#19a1e6]/90 transition-all"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden md:flex text-sm font-medium text-gray-300 hover:text-white transition-colors">Log In</Link>
                <Link 
                  to="/signup" 
                  className="flex h-9 items-center justify-center rounded-lg bg-[#19a1e6] px-4 text-sm font-bold text-white shadow-[0_0_15px_rgba(25,161,230,0.4)] hover:shadow-[0_0_25px_rgba(25,161,230,0.6)] hover:bg-[#19a1e6]/90 transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="relative min-h-screen w-full flex flex-col items-center justify-center py-12 md:py-24 overflow-hidden">
        {/* Ambient Background Effects - Using AgentsGrid colors */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#19a1e6]/10 rounded-full blur-[120px] mix-blend-screen"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] mix-blend-screen"></div>
          <div className="absolute inset-0 grid-bg opacity-20"></div>
        </div>
        
        <div className="layout-container relative z-10 w-full max-w-[1400px] px-6 md:px-12 flex flex-col gap-16 lg:gap-24">
          {/* Section Header */}
          <div className="flex flex-col items-start gap-4 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19a1e6]/10 border border-[#19a1e6]/20 text-xs font-bold tracking-widest uppercase text-[#19a1e6] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#19a1e6] animate-pulse"></span>
              Brand Voice Engine v2.4
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
              The 27-Parameter <br/>Identity Matrix
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl font-light">
              Forget generic LLM outputs. Our Advanced RAG Pipeline and Multi-Agent Iteration process funnel 27 distinct parameters into a bespoke engineering profile for your brand.
            </p>
          </div>

          {/* Main Interactive Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            {/* Left Column: DNA Visualization */}
            <div className="lg:col-span-7 flex flex-col gap-8 relative group">
              <div className="relative h-[600px] w-full rounded-2xl border border-white/5 bg-[#0e1216] overflow-hidden p-8 flex flex-col justify-between">
                {/* Abstract DNA visualization background */}
                <div 
                  className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none bg-cover bg-center"
                  style={{
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDIyyL-n1GdXrfjXpqhCviHBoBec9P2f8WBeRjJarFonwfypHcuMKMASAmhrFyooZ031ubm7XlppuPFqODVi2Sf3XzmKlq1oH6I5xjUlEr2MyqW4Fz2mONal3p-QKmsaxOJzimbHLtilWKF2JNEz_hw9MX-9dxo3XtPVVmVoWcqbej6PFPPEt8DybqgKg5kIm4mGKsU8JdjhhqbD5tXsKk1eWJt-4yxhE3-cwacc03vDJeOILNc6TBJRteviqZ_6aMytMIcTp72vrf6')"
                  }}
                ></div>
                
                {/* Content Overlay on DNA */}
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-lg">
                      We don't prompt. <br/>
                      <span className="text-white glow-text">We replicate your soul.</span>
                    </h1>
                    <div className="flex flex-wrap gap-3">
                      <div className="px-3 py-1.5 rounded bg-[#19a1e6]/20 border border-[#19a1e6]/30 text-[#19a1e6] text-xs font-mono uppercase tracking-wider">
                        Advanced RAG Pipeline
                      </div>
                      <div className="px-3 py-1.5 rounded bg-purple-500/20 border border-purple-500/30 text-purple-400 text-xs font-mono uppercase tracking-wider">
                        Multi-Agent Iteration
                      </div>
                    </div>
                  </div>

                  {/* Interactive Nodes Overlay */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
                    {/* Node 1 - Voice & Personality */}
                    <div className="group/node p-4 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 hover:border-[#19a1e6]/50 transition-all duration-300 cursor-default backdrop-blur-sm">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#19a1e6]/20 flex items-center justify-center text-[#19a1e6] border border-[#19a1e6]/20 group-hover/node:neon-blue transition-all">
                          <span className="material-symbols-outlined text-[18px]">psychology</span>
                        </div>
                        <span className="text-sm font-bold text-gray-200">Voice & Personality</span>
                      </div>
                      <p className="text-xs text-gray-400 group-hover/node:text-gray-300">Calibrating tone, humor, and empathy levels across 8 sub-vectors.</p>
                      {/* Hover Expand Details */}
                      <div className="h-0 overflow-hidden group-hover/node:h-auto group-hover/node:mt-3 transition-all">
                        <div className="grid grid-cols-2 gap-2 text-[10px] text-[#19a1e6] font-mono uppercase">
                          <span>&gt; Witty: 87%</span>
                          <span>&gt; Empathetic: 42%</span>
                          <span>&gt; Directness: 90%</span>
                          <span>&gt; Sarcasm: 12%</span>
                        </div>
                      </div>
                    </div>

                    {/* Node 2 - Professional Context */}
                    <div className="group/node p-4 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 cursor-default backdrop-blur-sm">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover/node:neon-purple transition-all">
                          <span className="material-symbols-outlined text-[18px]">hub</span>
                        </div>
                        <span className="text-sm font-bold text-gray-200">Professional Context</span>
                      </div>
                      <p className="text-xs text-gray-400 group-hover/node:text-gray-300">Defining industry jargon, blacklist terms, and audience expectations.</p>
                    </div>

                    {/* Node 3 - Content Strategy */}
                    <div className="group/node p-4 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 cursor-default backdrop-blur-sm">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-400 border border-cyan-400/20 group-hover/node:neon-blue transition-all">
                          <span className="material-symbols-outlined text-[18px]">auto_graph</span>
                        </div>
                        <span className="text-sm font-bold text-gray-200">Content Strategy</span>
                      </div>
                      <p className="text-xs text-gray-400 group-hover/node:text-gray-300">Structuring outputs for specific platform goals and engagement metrics.</p>
                    </div>

                    {/* Stats Mini */}
                    <div className="p-4 flex flex-col justify-center">
                      <div className="flex justify-between items-end border-b border-white/10 pb-2 mb-2">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Parameters</span>
                        <span className="text-2xl font-bold text-white">27</span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Precision</span>
                        <span className="text-xl font-bold text-[#19a1e6]">99.8%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: The Voice Tuner */}
            <div className="lg:col-span-5 relative">
              {/* Glass Card */}
              <div className="glass-card rounded-xl p-8 sticky top-24 w-full">
                {/* Header of Card */}
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#19a1e6]">tune</span>
                    Voice Tuner
                  </h3>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-mono uppercase text-gray-400 tracking-widest">Live Sync</span>
                  </div>
                </div>

                {/* RAG Status Pulse */}
                <div className="mb-8 p-4 rounded-lg bg-black/30 border border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#19a1e6]/5 to-transparent animate-shimmer"></div>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path 
                          className="text-gray-800" 
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="3"
                        />
                        <path 
                          className="text-[#19a1e6] animate-dash" 
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeDasharray="75, 100" 
                          strokeLinecap="round" 
                          strokeWidth="3"
                        />
                      </svg>
                      <span className="absolute text-[10px] font-bold text-white">RAG</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-white">Retrieving Context...</span>
                      <span className="text-[10px] text-gray-500 font-mono">Syncing with Knowledge Base (12ms)</span>
                    </div>
                  </div>
                </div>

                {/* Sliders */}
                <div className="space-y-6">
                  {/* Slider 1 - Formality */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Formality</span>
                      <span className="text-[#19a1e6] font-mono text-xs">{formality}/100</span>
                    </div>
                    <div className="relative h-1 w-full rounded bg-gray-700/50">
                      <div 
                        className="absolute h-full bg-gradient-to-r from-[#19a1e6]/50 to-[#19a1e6] rounded transition-all" 
                        style={{ width: `${formality}%` }}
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
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-grab pointer-events-none transition-all"
                        style={{ left: `${formality}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>

                  {/* Slider 2 - Humor & Wit */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Humor & Wit</span>
                      <span className="text-purple-400 font-mono text-xs">{humor}/100</span>
                    </div>
                    <div className="relative h-1 w-full rounded bg-gray-700/50">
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
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-grab pointer-events-none transition-all"
                        style={{ left: `${humor}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>

                  {/* Slider 3 - Emotion */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Emotion</span>
                      <span className="text-cyan-400 font-mono text-xs">{emotion}/100</span>
                    </div>
                    <div className="relative h-1 w-full rounded bg-gray-700/50">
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
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-grab pointer-events-none transition-all"
                        style={{ left: `${emotion}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>

                  {/* Slider 4 - Technicality */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">Technicality</span>
                      <span className="text-gray-400 font-mono text-xs">{technicality}/100</span>
                    </div>
                    <div className="relative h-1 w-full rounded bg-gray-700/50">
                      <div 
                        className="absolute h-full bg-white rounded transition-all" 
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
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-grab pointer-events-none transition-all"
                        style={{ left: `${technicality}%`, transform: 'translate(-50%, -50%)' }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Multi-Agent Progress */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    {/* Circular Progress */}
                    <div className="relative w-12 h-12 flex-shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path 
                          className="text-gray-800" 
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2"
                        />
                        <path 
                          className="text-white animate-dash-slow" 
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeDasharray="60, 100" 
                          strokeLinecap="round" 
                          strokeWidth="2"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold">3/5</span>
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Fine-Tuning</span>
                        <span className="text-[10px] text-[#19a1e6] animate-pulse">Processing...</span>
                      </div>
                      <div className="text-xs text-gray-400 font-mono">
                        <span className="text-gray-600">Validator Aligning...</span> <br/>
                        <span className="text-white">Strategist Structuring...</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note - Matching AgentsGrid */}
        <div className="mt-12 text-center text-sm text-gray-500 relative z-10 flex flex-col md:flex-row items-center gap-4">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">lock</span>
            End-to-End Encrypted
          </span>
          <span className="hidden md:block w-1 h-1 bg-gray-700 rounded-full"></span>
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
