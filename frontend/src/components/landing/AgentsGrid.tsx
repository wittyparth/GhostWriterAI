/**
 * AgentsGrid - Premium bento grid showcasing the 5 AI agents
 * Consistent styling, proper rendering for all agents
 */
export function AgentsGrid() {
  return (
    <div className="dark bg-[#0B0E10] text-white font-display overflow-x-hidden">
      {/* Custom Styles */}
      <style>{`
        .glass-panel {
          background: rgba(17, 22, 24, 0.6);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .glass-panel:hover {
          border-color: rgba(13, 185, 242, 0.4);
          box-shadow: 0 12px 40px rgba(13, 185, 242, 0.15);
          transform: translateY(-4px);
        }
        .animate-pulse-slow {
          animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .scanline::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent, rgba(13, 185, 242, 0.08), transparent);
          transform: translateY(-100%);
          animation: scanline 4s linear infinite;
          pointer-events: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
      `}</style>

      <main className="py-24 px-4 md:px-8 relative">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-[#0db9f2]/8 blur-[150px] rounded-full pointer-events-none z-0"></div>

        {/* Consistent Container Width */}
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0db9f2]/10 border border-[#0db9f2]/30 text-[#0db9f2] text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0db9f2] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0db9f2]"></span>
              </span>
              Live Neural Architecture
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              The 5-Agent{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0db9f2] to-cyan-300">
                Master Grid
              </span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Watch our autonomous agents craft, validate, and optimize your content in real-time.
            </p>
          </div>

          {/* BENTO GRID - Properly structured for 5 agents */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            
            {/* AGENT 1: VALIDATOR */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                    <span className="material-symbols-outlined text-emerald-400">verified_user</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white uppercase tracking-wider block">Agent 01</span>
                    <span className="text-xs font-mono text-emerald-400">THE VALIDATOR</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center flex-grow py-6 relative z-10">
                <div className="relative size-28">
                  <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                    <path 
                      className="text-white/10" 
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5"
                    />
                    <path 
                      className="text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.6)]" 
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeDasharray="89, 100" 
                      strokeLinecap="round" 
                      strokeWidth="2.5"
                    />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="text-3xl font-bold text-white">8.9</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-widest">Score</div>
                  </div>
                </div>
                <div className="mt-6 px-4 py-1.5 border-2 border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-bold text-sm rounded-lg uppercase tracking-widest rotate-[-4deg] shadow-[0_0_20px_rgba(16,185,129,0.2)] group-hover:scale-110 transition-transform duration-300">
                  Approved
                </div>
              </div>
              <div className="relative z-10 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Safety Check</span>
                  <span className="text-emerald-400 font-mono font-bold">PASSED</span>
                </div>
              </div>
            </div>

            {/* AGENT 2: STRATEGIST - Spans 2 columns */}
            <div className="glass-panel rounded-2xl p-0 overflow-hidden group lg:col-span-2 flex flex-col relative">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              <div className="p-6 pb-4 relative z-10 flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                    <span className="material-symbols-outlined text-purple-400">hub</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white uppercase tracking-wider block">Agent 02</span>
                    <span className="text-xs font-mono text-purple-400">THE STRATEGIST</span>
                  </div>
                </div>
                <div className="px-3 py-1.5 bg-purple-500/10 rounded-lg border border-purple-500/30 text-[10px] text-purple-400 font-mono uppercase tracking-wider">
                  Blueprint Active
                </div>
              </div>
              <div className="flex-grow relative w-full min-h-[200px] p-6 pt-2">
                {/* Connection Lines SVG */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <path 
                    d="M100 100 C 200 100, 220 60, 320 60" 
                    fill="none" 
                    stroke="#a855f7" 
                    strokeDasharray="6 4" 
                    strokeOpacity="0.5" 
                    strokeWidth="2"
                  />
                  <path 
                    d="M100 100 C 200 100, 220 140, 320 140" 
                    fill="none" 
                    stroke="#a855f7" 
                    strokeDasharray="6 4" 
                    strokeOpacity="0.5" 
                    strokeWidth="2"
                  />
                  <circle className="animate-pulse" cx="320" cy="60" fill="#a855f7" r="4" />
                  <circle className="animate-pulse" cx="320" cy="140" fill="#a855f7" r="4" style={{ animationDelay: '0.3s' }} />
                </svg>
                
                {/* Root Node */}
                <div className="absolute top-1/2 left-12 transform -translate-y-1/2 flex flex-col items-center gap-2 z-20 hover:scale-110 transition-transform cursor-pointer">
                  <div className="size-14 rounded-xl bg-[#0B0E10] border-2 border-purple-500/50 shadow-[0_0_25px_rgba(168,85,247,0.25)] flex items-center justify-center">
                    <span className="material-symbols-outlined text-white">lightbulb</span>
                  </div>
                  <span className="text-xs font-bold text-white bg-[#0B0E10] px-3 py-1 rounded-lg border border-white/10">Core Idea</span>
                </div>
                
                {/* Child Node 1 */}
                <div className="absolute top-[30%] left-[55%] transform -translate-y-1/2 flex flex-col items-center gap-2 z-20 hover:scale-110 transition-transform cursor-pointer">
                  <div className="size-11 rounded-lg bg-[#0B0E10] border border-purple-500/40 flex items-center justify-center group-hover:border-purple-500/60 transition-colors">
                    <span className="material-symbols-outlined text-purple-400 text-lg">auto_stories</span>
                  </div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider bg-black/60 backdrop-blur px-2 py-0.5 rounded">Story</span>
                </div>
                
                {/* Child Node 2 */}
                <div className="absolute top-[70%] left-[55%] transform -translate-y-1/2 flex flex-col items-center gap-2 z-20 hover:scale-110 transition-transform cursor-pointer">
                  <div className="size-11 rounded-lg bg-[#0B0E10] border border-purple-500/40 flex items-center justify-center group-hover:border-purple-500/60 transition-colors">
                    <span className="material-symbols-outlined text-purple-400 text-lg">format_list_bulleted</span>
                  </div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider bg-black/60 backdrop-blur px-2 py-0.5 rounded">Framework</span>
                </div>
                
                {/* Output Node */}
                <div className="absolute top-1/2 right-8 transform -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-2">
                  <div className="px-4 py-2.5 rounded-lg bg-[#0B0E10] border-2 border-dashed border-purple-500/30 text-xs text-gray-400">
                    Processing...
                  </div>
                </div>
              </div>
            </div>

            {/* AGENT 3: WRITER */}
            <div className="glass-panel rounded-2xl p-0 flex flex-col overflow-hidden group relative">
              <div className="bg-[#0B0E10]/80 border-b border-white/5 p-4 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="size-3 rounded-full bg-red-500/60"></div>
                  <div className="size-3 rounded-full bg-yellow-500/60"></div>
                  <div className="size-3 rounded-full bg-green-500/60"></div>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">writer_agent.exe</span>
              </div>
              <div className="flex items-center gap-3 p-4 pb-2">
                <div className="size-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-blue-400">edit_note</span>
                </div>
                <div>
                  <span className="text-sm font-bold text-white uppercase tracking-wider block">Agent 03</span>
                  <span className="text-xs font-mono text-blue-400">THE WRITER</span>
                </div>
              </div>
              <div className="p-4 pt-2 flex flex-col gap-3 font-mono text-xs text-gray-300 flex-grow">
                <div className="flex items-center justify-between opacity-60">
                  <span>&gt; Generating hooks...</span>
                  <span className="animate-pulse">_</span>
                </div>
                {/* Hook 1 */}
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-colors cursor-pointer">
                  <p className="mb-2 text-gray-200 text-[13px]">"Stop doing cold outreach. Try this..."</p>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-500">Variant A</span>
                    <div className="flex items-center gap-1 text-blue-400 text-[10px] font-bold">
                      <span className="material-symbols-outlined text-[10px]">bolt</span>
                      <span>92/100</span>
                    </div>
                  </div>
                </div>
                {/* Hook 2 */}
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-colors cursor-pointer">
                  <p className="mb-2 text-gray-200 text-[13px]">"I lost $10k on ads. Here's what I learned..."</p>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-500">Variant B</span>
                    <div className="flex items-center gap-1 text-amber-400 text-[10px] font-bold">
                      <span className="material-symbols-outlined text-[10px]">bolt</span>
                      <span>88/100</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AGENT 4: VISUAL */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col group overflow-hidden relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center">
                    <span className="material-symbols-outlined text-pink-400">palette</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white uppercase tracking-wider block">Agent 04</span>
                    <span className="text-xs font-mono text-pink-400">THE VISUAL</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="size-2 rounded-full bg-pink-500"></div>
                  <div className="size-2 rounded-full bg-white/20"></div>
                  <div className="size-2 rounded-full bg-white/20"></div>
                </div>
              </div>
              <div className="text-[11px] text-gray-400 mb-4 font-mono">Generating carousel assets...</div>
              {/* Carousel Preview */}
              <div className="relative w-full h-32 flex items-center justify-center bg-[#0B0E10]/60 rounded-xl border border-white/5 overflow-hidden flex-grow">
                <div className="flex items-center gap-3 px-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-3">
                  {/* Slide 1 */}
                  <div className="snap-center shrink-0 w-24 h-24 bg-gradient-to-br from-pink-900/40 to-pink-900/20 rounded-lg border border-pink-500/30 flex flex-col p-2.5 shadow-lg hover:scale-105 transition-transform">
                    <div className="h-2.5 w-14 bg-pink-500/40 rounded-full mb-2"></div>
                    <div className="h-2 w-full bg-pink-500/20 rounded-full mb-1"></div>
                    <div className="h-2 w-16 bg-pink-500/20 rounded-full mb-1"></div>
                    <div className="mt-auto h-8 w-full bg-[#0B0E10]/60 rounded flex items-center justify-center">
                      <div className="size-4 rounded-full bg-pink-500/30"></div>
                    </div>
                  </div>
                  {/* Slide 2 */}
                  <div className="snap-center shrink-0 w-24 h-24 bg-gradient-to-br from-pink-900/40 to-pink-900/20 rounded-lg border border-pink-500/30 flex flex-col p-2.5 shadow-lg hover:scale-105 transition-transform">
                    <div className="flex gap-2 mb-2">
                      <div className="size-6 bg-pink-500/30 rounded"></div>
                      <div className="h-2.5 w-12 bg-pink-500/40 rounded-full mt-1.5"></div>
                    </div>
                    <div className="h-2 w-full bg-pink-500/20 rounded-full mb-1"></div>
                    <div className="h-2 w-full bg-pink-500/20 rounded-full"></div>
                  </div>
                  {/* Slide 3 */}
                  <div className="snap-center shrink-0 w-24 h-24 bg-gradient-to-br from-pink-900/20 to-pink-900/10 rounded-lg border border-pink-500/20 flex flex-col p-2.5 opacity-60">
                    <div className="h-full w-full flex items-center justify-center text-pink-500/50">
                      <span className="material-symbols-outlined text-2xl">add_photo_alternate</span>
                    </div>
                  </div>
                </div>
                {/* Swipe hint */}
                <div className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/50 backdrop-blur text-white pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-xs">swipe</span>
                </div>
              </div>
            </div>

            {/* AGENT 5: OPTIMIZER */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col group relative scanline overflow-hidden">
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                    <span className="material-symbols-outlined text-amber-400">query_stats</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white uppercase tracking-wider block">Agent 05</span>
                    <span className="text-xs font-mono text-amber-400">THE OPTIMIZER</span>
                  </div>
                </div>
                <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-lg">
                  <span className="material-symbols-outlined text-xs">trending_up</span>
                  +12k
                </span>
              </div>
              <div className="flex-grow flex items-end justify-center relative z-10 w-full min-h-[120px]">
                {/* Chart */}
                <svg className="w-full h-28 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
                  {/* Grid Lines */}
                  <line stroke="#333" strokeDasharray="2 2" strokeWidth="0.5" x1="0" x2="100" y1="10" y2="10" />
                  <line stroke="#333" strokeDasharray="2 2" strokeWidth="0.5" x1="0" x2="100" y1="25" y2="25" />
                  <line stroke="#333" strokeDasharray="2 2" strokeWidth="0.5" x1="0" x2="100" y1="40" y2="40" />
                  {/* Area Fill */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 45 L10 40 L30 35 L50 20 L70 25 L90 5 L100 10 L100 50 L0 50 Z" fill="url(#chartGradient)" />
                  {/* Line */}
                  <path 
                    className="drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]" 
                    d="M0 45 L10 40 L30 35 L50 20 L70 25 L90 5 L100 10" 
                    fill="none" 
                    stroke="#f59e0b" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2.5"
                  />
                  {/* Dot */}
                  <circle className="animate-pulse shadow-lg" cx="90" cy="5" fill="#fff" r="4" />
                </svg>
                {/* Tooltip */}
                <div className="absolute top-2 right-2 bg-[#0B0E10]/90 border border-amber-500/30 px-3 py-1.5 rounded-lg text-[11px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  Reach: <span className="text-amber-400 font-bold">12,403</span>
                </div>
              </div>
              <div className="relative z-10 mt-4 pt-3 border-t border-white/5 flex justify-between text-[10px] text-gray-500 font-mono">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span className="text-amber-400 font-bold">Fri</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AgentsGrid;
