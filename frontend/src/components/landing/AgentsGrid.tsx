import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";

/**
 * AgentsGrid - A stunning bento grid showcasing the 5 AI agents
 * Converted from agents.html for the landing page
 */
export function AgentsGrid() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="dark min-h-screen bg-[#111c21] text-white font-display overflow-x-hidden flex flex-col">
      {/* Custom Styles */}
      <style>{`
        .glass-panel {
          background: rgba(28, 35, 38, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }
        .glass-panel:hover {
          border-color: rgba(25, 161, 230, 0.3);
          box-shadow: 0 0 20px rgba(25, 161, 230, 0.1);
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
          background: linear-gradient(to bottom, transparent, rgba(25, 161, 230, 0.1), transparent);
          transform: translateY(-100%);
          animation: scanline 3s linear infinite;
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

      {/* Navbar */}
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
            <Link className="text-sm font-medium text-[#19a1e6] hover:text-white transition-colors" to="/agents">Agents</Link>
            <Link className="text-sm font-medium text-gray-300 hover:text-white transition-colors" to="/brand">Brand Voice</Link>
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

      <main className="flex-grow flex flex-col items-center justify-center py-16 px-4 md:px-8 relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-[#19a1e6]/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Section Header */}
        <div className="relative z-10 text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19a1e6]/10 border border-[#19a1e6]/20 text-[#19a1e6] text-xs font-bold uppercase tracking-wider mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#19a1e6] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#19a1e6]"></span>
            </span>
            Live Neural Architecture
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white">
            The 5-Agent <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#19a1e6] to-cyan-200">Master Grid</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-body">
            Dissecting the GhostWriter workflow. Watch our autonomous agents craft, validate, and optimize your content in real-time.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto h-auto md:min-h-[600px] auto-rows-[minmax(280px,auto)]">
          
          {/* CELL 1: VALIDATOR */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between group overflow-hidden md:col-span-1 md:row-span-1 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#19a1e6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-gray-800 rounded-md border border-gray-700">
                  <span className="material-symbols-outlined text-[#19a1e6] text-sm">verified_user</span>
                </div>
                <span className="text-sm font-bold text-gray-300 uppercase tracking-wider">Agent 01</span>
              </div>
              <span className="text-xs font-mono text-[#19a1e6]/80">THE VALIDATOR</span>
            </div>
            <div className="flex flex-col items-center justify-center flex-grow relative z-10">
              <div className="relative size-32">
                {/* Gauge Background */}
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  <path 
                    className="text-gray-800" 
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  />
                  {/* Gauge Progress (89%) */}
                  <path 
                    className="text-[#19a1e6] drop-shadow-[0_0_8px_rgba(25,161,230,0.6)]" 
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeDasharray="89, 100" 
                    strokeLinecap="round" 
                    strokeWidth="2"
                  />
                </svg>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                  <div className="text-3xl font-bold text-white">8.9</div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest">Score</div>
                </div>
              </div>
              {/* Stamp */}
              <div className="mt-6 px-4 py-1 border-2 border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-bold text-sm rounded uppercase tracking-widest rotate-[-6deg] shadow-[0_0_15px_rgba(16,185,129,0.2)] group-hover:scale-110 transition-transform duration-300">
                Approve
              </div>
            </div>
            <div className="relative z-10 pt-4 border-t border-white/5 mt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400">Safety Check</span>
                <span className="text-emerald-400 font-mono">PASSED</span>
              </div>
            </div>
          </div>

          {/* CELL 2: STRATEGIST */}
          <div className="glass-panel rounded-2xl p-0 overflow-hidden group md:col-span-2 md:row-span-1 flex flex-col relative">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            {/* Grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            <div className="p-6 pb-2 relative z-10 flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-gray-800 rounded-md border border-gray-700">
                  <span className="material-symbols-outlined text-[#19a1e6] text-sm">hub</span>
                </div>
                <div>
                  <span className="text-sm font-bold text-gray-300 uppercase tracking-wider block">Agent 02</span>
                  <span className="text-xs font-mono text-[#19a1e6]/80">THE STRATEGIST</span>
                </div>
              </div>
              <div className="px-2 py-1 bg-[#19a1e6]/10 rounded border border-[#19a1e6]/20 text-[10px] text-[#19a1e6] font-mono uppercase">Blueprint Active</div>
            </div>
            <div className="flex-grow relative w-full h-full min-h-[180px]">
              {/* Connections (SVG Lines) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path 
                  className="group-hover:stroke-opacity-100 transition-all duration-500" 
                  d="M100 120 C 180 120, 200 80, 280 80" 
                  fill="none" 
                  stroke="#19a1e6" 
                  strokeDasharray="4 4" 
                  strokeOpacity="0.4" 
                  strokeWidth="1.5"
                />
                <path 
                  className="group-hover:stroke-opacity-100 transition-all duration-500 delay-75" 
                  d="M100 120 C 180 120, 200 160, 280 160" 
                  fill="none" 
                  stroke="#19a1e6" 
                  strokeDasharray="4 4" 
                  strokeOpacity="0.4" 
                  strokeWidth="1.5"
                />
                <circle className="animate-pulse" cx="280" cy="80" fill="#19a1e6" r="3" />
                <circle className="animate-pulse delay-100" cx="280" cy="160" fill="#19a1e6" r="3" />
              </svg>
              
              {/* Nodes */}
              {/* Root Node */}
              <div className="absolute top-1/2 left-12 transform -translate-y-1/2 flex flex-col items-center gap-2 z-20 hover:scale-110 transition-transform cursor-pointer">
                <div className="size-14 rounded-xl bg-gray-900 border border-[#19a1e6]/50 shadow-[0_0_20px_rgba(25,161,230,0.2)] flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">lightbulb</span>
                </div>
                <span className="text-xs font-bold text-white bg-gray-900 px-2 py-0.5 rounded border border-gray-700">Core Idea</span>
              </div>
              
              {/* Child Node 1 */}
              <div className="absolute top-[25%] left-[50%] md:left-[45%] transform -translate-y-1/2 flex flex-col items-center gap-2 z-20 hover:scale-110 transition-transform cursor-pointer">
                <div className="size-10 rounded-lg bg-gray-800 border border-gray-600 flex items-center justify-center group-hover:border-[#19a1e6]/50 group-hover:bg-gray-900 transition-colors">
                  <span className="material-symbols-outlined text-gray-400 text-sm group-hover:text-[#19a1e6]">auto_stories</span>
                </div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider bg-black/50 backdrop-blur px-1 rounded">Story</span>
              </div>
              
              {/* Child Node 2 */}
              <div className="absolute top-[75%] left-[50%] md:left-[45%] transform -translate-y-1/2 flex flex-col items-center gap-2 z-20 hover:scale-110 transition-transform cursor-pointer">
                <div className="size-10 rounded-lg bg-gray-800 border border-gray-600 flex items-center justify-center group-hover:border-[#19a1e6]/50 group-hover:bg-gray-900 transition-colors">
                  <span className="material-symbols-outlined text-gray-400 text-sm group-hover:text-[#19a1e6]">format_list_bulleted</span>
                </div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider bg-black/50 backdrop-blur px-1 rounded">Framework</span>
              </div>
              
              {/* End Node */}
              <div className="absolute top-1/2 right-8 transform -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-2">
                <div className="px-3 py-2 rounded-lg bg-gray-800 border border-dashed border-gray-600 text-xs text-gray-500">
                  Wait for input...
                </div>
              </div>
            </div>
          </div>

          {/* CELL 3: WRITER */}
          <div className="glass-panel rounded-2xl p-0 flex flex-col overflow-hidden group md:col-span-1 md:row-span-1 transition-all hover:-translate-y-1">
            <div className="bg-gray-900/80 border-b border-white/5 p-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="size-2.5 rounded-full bg-red-500/50"></div>
                <div className="size-2.5 rounded-full bg-yellow-500/50"></div>
                <div className="size-2.5 rounded-full bg-green-500/50"></div>
              </div>
              <span className="text-[10px] text-gray-500 font-mono ml-2">writer_agent.exe</span>
            </div>
            <div className="p-4 flex flex-col gap-3 font-mono text-xs text-gray-300 relative h-full">
              <div className="flex items-center justify-between opacity-60">
                <span>&gt; Generating hooks...</span>
                <span className="animate-pulse">_</span>
              </div>
              {/* Hook 1 */}
              <div className="p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 hover:border-[#19a1e6]/30 transition-colors group/item cursor-pointer">
                <p className="mb-1 text-gray-200">"Stop doing cold outreach. Try this..."</p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-500">Var A</span>
                  <div className="flex items-center gap-1 text-[#19a1e6] text-[10px] font-bold">
                    <span className="material-symbols-outlined text-[10px]">bolt</span>
                    <span className="group-hover/item:text-white transition-colors">92/100</span>
                  </div>
                </div>
              </div>
              {/* Hook 2 */}
              <div className="p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 hover:border-[#19a1e6]/30 transition-colors group/item cursor-pointer">
                <p className="mb-1 text-gray-200">"I lost $10k on ads..."</p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-500">Var B</span>
                  <div className="flex items-center gap-1 text-orange-400 text-[10px] font-bold">
                    <span className="material-symbols-outlined text-[10px]">bolt</span>
                    <span>88/100</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CELL 4: VISUAL */}
          <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between group overflow-hidden md:col-span-1 md:row-span-1 relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#19a1e6] text-sm">palette</span>
                <span className="text-xs font-bold text-gray-300 uppercase">Agent 04</span>
              </div>
              <div className="flex gap-1">
                <div className="size-1.5 rounded-full bg-[#19a1e6]"></div>
                <div className="size-1.5 rounded-full bg-gray-600"></div>
                <div className="size-1.5 rounded-full bg-gray-600"></div>
              </div>
            </div>
            <div className="text-[10px] text-gray-400 mb-3 font-mono">Generating Carousel assets...</div>
            {/* Carousel Area */}
            <div className="relative w-full h-32 flex items-center justify-center bg-gray-900/50 rounded-lg border border-white/5 overflow-hidden">
              <div className="absolute inset-0 flex items-center gap-3 px-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2">
                {/* Slide 1 */}
                <div className="snap-center shrink-0 w-24 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded border border-gray-700 flex flex-col p-2 shadow-lg hover:scale-105 transition-transform">
                  <div className="h-2 w-12 bg-gray-600 rounded-full mb-2"></div>
                  <div className="h-1.5 w-full bg-gray-700 rounded-full mb-1"></div>
                  <div className="h-1.5 w-16 bg-gray-700 rounded-full mb-1"></div>
                  <div className="mt-auto h-8 w-full bg-gray-800 rounded flex items-center justify-center">
                    <div className="size-4 rounded-full bg-[#19a1e6]/20"></div>
                  </div>
                </div>
                {/* Slide 2 */}
                <div className="snap-center shrink-0 w-24 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded border border-gray-700 flex flex-col p-2 shadow-lg hover:scale-105 transition-transform">
                  <div className="flex gap-1 mb-2">
                    <div className="size-6 bg-gray-700 rounded"></div>
                    <div className="h-2 w-10 bg-gray-600 rounded-full mt-1"></div>
                  </div>
                  <div className="h-1.5 w-full bg-gray-700 rounded-full mb-1"></div>
                  <div className="h-1.5 w-full bg-gray-700 rounded-full mb-1"></div>
                </div>
                {/* Slide 3 (Peeking) */}
                <div className="snap-center shrink-0 w-24 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded border border-gray-700 flex flex-col p-2 shadow-lg opacity-50">
                  <div className="h-full w-full flex items-center justify-center text-gray-600">
                    <span className="material-symbols-outlined text-2xl">add_photo_alternate</span>
                  </div>
                </div>
              </div>
              {/* Swipe hint */}
              <div className="absolute bottom-2 right-2 p-1 rounded-full bg-black/50 backdrop-blur text-white pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-xs">swipe</span>
              </div>
            </div>
          </div>

          {/* CELL 5: OPTIMIZER */}
          <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between group md:col-span-1 md:row-span-1 relative scanline overflow-hidden">
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#19a1e6] text-sm">query_stats</span>
                <span className="text-xs font-bold text-gray-300 uppercase">Agent 05</span>
              </div>
              <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_up</span>
                +12k
              </span>
            </div>
            <div className="flex-grow flex items-end justify-center relative z-10 w-full h-full min-h-[100px]">
              {/* Chart */}
              <svg className="w-full h-24 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
                {/* Grid Lines */}
                <line stroke="#333" strokeDasharray="2 2" strokeWidth="0.5" x1="0" x2="100" y1="10" y2="10" />
                <line stroke="#333" strokeDasharray="2 2" strokeWidth="0.5" x1="0" x2="100" y1="25" y2="25" />
                <line stroke="#333" strokeDasharray="2 2" strokeWidth="0.5" x1="0" x2="100" y1="40" y2="40" />
                {/* Area Fill */}
                <defs>
                  <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#19a1e6" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                <path d="M0 45 L10 40 L30 35 L50 20 L70 25 L90 5 L100 10 L100 50 L0 50 Z" fill="url(#gradient)" opacity="0.2" />
                {/* Line */}
                <path 
                  className="drop-shadow-[0_0_10px_rgba(25,161,230,0.5)]" 
                  d="M0 45 L10 40 L30 35 L50 20 L70 25 L90 5 L100 10" 
                  fill="none" 
                  stroke="#19a1e6" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2"
                />
                {/* Interactive Dot */}
                <circle className="animate-pulse shadow-lg" cx="90" cy="5" fill="#fff" r="3" />
              </svg>
              {/* Floating Tooltip */}
              <div className="absolute top-0 right-0 bg-gray-800/90 border border-gray-600 px-2 py-1 rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:-translate-y-2 pointer-events-none">
                Reach: 12,403
              </div>
            </div>
            <div className="relative z-10 mt-3 pt-3 border-t border-white/5 flex justify-between text-[10px] text-gray-500 font-mono">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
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
      </main>
    </div>
  );
}

export default AgentsGrid;
