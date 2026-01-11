import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";

/**
 * HeroSection - Premium hero with light/dark theme support
 * Large gradient text, floating agents, and smooth animations
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Mouse tracking for spotlight effect
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      hero.style.setProperty('--x', `${clientX}px`);
      hero.style.setProperty('--y', `${clientY}px`);
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={`font-display overflow-hidden min-h-screen transition-colors duration-500 ${
      isDark ? 'bg-[#0B0E10] text-white' : 'bg-[#F8FAFC] text-black'
    }`}>
      {/* Custom Styles */}
      <style>{`
        .text-gradient-hero-dark {
          background: linear-gradient(135deg, #ffffff 0%, #0db9f2 50%, #00d4ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 60px rgba(13, 185, 242, 0.4));
        }
        
        .text-gradient-hero-light {
          background: linear-gradient(135deg, #0F172A 0%, #0891B2 50%, #06B6D4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 40px rgba(8, 145, 178, 0.2));
        }
        
        .glass-card-dark {
          background: rgba(17, 22, 24, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        }
        
        .glass-card-light {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(15, 23, 42, 0.1);
          box-shadow: 0 8px 32px rgba(15, 23, 42, 0.1);
        }

        .glow-core-dark {
          box-shadow: 0 0 80px 30px rgba(13, 185, 242, 0.2);
        }
        
        .glow-core-light {
          box-shadow: 0 0 80px 30px rgba(8, 145, 178, 0.15);
        }

        .grid-bg-dark {
          background-size: 50px 50px;
          mask-image: radial-gradient(circle at center, black 0%, transparent 70%);
          -webkit-mask-image: radial-gradient(circle at center, black 0%, transparent 70%);
        }
        
        .grid-bg-light {
          background-size: 50px 50px;
          mask-image: radial-gradient(circle at center, black 0%, transparent 70%);
          -webkit-mask-image: radial-gradient(circle at center, black 0%, transparent 70%);
        }

        #spotlight-dark {
          background: radial-gradient(800px circle at var(--x) var(--y), rgba(13, 185, 242, 0.08), transparent 40%);
        }
        
        #spotlight-light {
          background: radial-gradient(800px circle at var(--x) var(--y), rgba(8, 145, 178, 0.06), transparent 40%);
        }

        .bg-void-gradient-dark {
          background: radial-gradient(ellipse 80% 60% at 50% 40%, #1a2226 0%, #0B0E10 60%, #050708 100%);
        }
        
        .bg-void-gradient-light {
          background: radial-gradient(ellipse 80% 60% at 50% 40%, #FFFFFF 0%, #FAFBFC 60%, #F1F5F9 100%);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-12px) rotate(2deg); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes typing {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .animate-typing {
          animation: typing 1s ease-in-out infinite;
        }
      `}</style>

      {/* Main Hero Container */}
      <main 
        ref={heroRef}
        id="hero-main"
        className={`relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 ${
          isDark ? 'bg-void-gradient-dark' : 'bg-void-gradient-light'
        }`}
        style={{ perspective: '1000px' }}
      >
        {/* Interactive Background Grid & Spotlight */}
        <div 
          className={`absolute inset-0 opacity-30 pointer-events-none ${isDark ? 'grid-bg-dark' : 'grid-bg-light'}`}
          style={{ 
            backgroundImage: isDark 
              ? 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)'
              : 'linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)'
          }}
        ></div>
        <div id={isDark ? "spotlight-dark" : "spotlight-light"} className="absolute inset-0 pointer-events-none z-0"></div>

        {/* Main Content Container - Consistent Width */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8 flex flex-col items-center">
          
          {/* Hero Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-float ${
            isDark 
              ? 'bg-[#0db9f2]/10 border border-[#0db9f2]/30' 
              : 'bg-[#0891B2]/10 border border-[#0891B2]/30'
          }`} style={{ animationDelay: '0.5s', animationDuration: '5s' }}>
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isDark ? 'bg-[#0db9f2]' : 'bg-[#0891B2]'
              }`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${
                isDark ? 'bg-[#0db9f2]' : 'bg-[#0891B2]'
              }`}></span>
            </span>
            <span className={`text-sm font-semibold tracking-wide ${
              isDark ? 'text-[#0db9f2]' : 'text-[#0891B2]'
            }`}>AI-Powered Content Engine</span>
          </div>

          {/* Main Headline - LARGE & IMPACTFUL */}
          <h1 className="text-center mb-6">
            <span className={`block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1] ${
              isDark ? 'text-gradient-hero-dark' : 'text-gradient-hero-light'
            }`}>
              5 Specialized Agents.
            </span>
            <span className={`block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mt-2 leading-[1.1] ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              One Viral Post.
            </span>
          </h1>

          {/* Subheadline */}
          <p className={`text-center text-lg md:text-xl max-w-2xl mb-12 leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-slate-600'
          }`}>
            Stop struggling with content. Let our AI agents analyze trends, craft hooks, 
            and optimize your LinkedIn posts for <span className={`font-semibold ${isDark ? 'text-white' : 'text-black'}`}>maximum engagement</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
            <Link 
              to="/signup"
              className={`group relative flex items-center justify-center h-14 px-8 rounded-xl font-bold text-lg tracking-wide transition-all duration-300 overflow-hidden ${
                isDark 
                  ? 'bg-[#0db9f2] text-[#0B0E10] shadow-[0_0_30px_rgba(13,185,242,0.4)] hover:shadow-[0_0_50px_rgba(13,185,242,0.6)]'
                  : 'bg-[#0891B2] text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:bg-[#0E7490]'
              }`}
            >
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 flex items-center gap-2">
                Start Creating Free
                <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <button 
              onClick={() => document.getElementById('agents')?.scrollIntoView({ behavior: 'smooth' })}
              className={`group flex items-center justify-center h-14 px-8 rounded-xl font-semibold text-base tracking-wide transition-all duration-300 ${
                isDark 
                  ? 'bg-white/5 backdrop-blur-md border border-white/20 text-white hover:bg-white/10 hover:border-white/40'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm'
              }`}
            >
              <span className="flex items-center gap-2">
                See How It Works
                <svg className="size-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Floating Agent Cards Composition */}
        <div className="relative z-20 w-full max-w-5xl mx-auto h-[400px] hidden md:flex items-center justify-center">
          
          {/* Center Orchestrator */}
          <div className="absolute z-30 flex flex-col items-center">
            <div className={`relative size-40 lg:size-48 rounded-full border-2 flex items-center justify-center backdrop-blur-xl animate-pulse-slow ${
              isDark 
                ? 'border-[#0db9f2]/40 bg-[#0B0E10]/80 glow-core-dark'
                : 'border-[#0891B2]/40 bg-white/80 glow-core-light'
            }`}>
              <div className={`absolute inset-0 rounded-full border animate-spin ${
                isDark ? 'border-[#0db9f2]/20' : 'border-[#0891B2]/20'
              }`} style={{ animationDuration: '25s' }}></div>
              <div className={`absolute inset-3 rounded-full border border-dashed animate-spin ${
                isDark ? 'border-[#0db9f2]/30' : 'border-[#0891B2]/30'
              }`} style={{ animationDuration: '20s', animationDirection: 'reverse' }}></div>
              {/* Inner Core */}
              <div className={`size-20 lg:size-24 bg-gradient-to-br rounded-xl rotate-45 border flex items-center justify-center ${
                isDark 
                  ? 'from-[#0db9f2]/30 to-transparent border-[#0db9f2]/60 shadow-[0_0_40px_rgba(13,185,242,0.5)]'
                  : 'from-[#0891B2]/20 to-transparent border-[#0891B2]/50 shadow-[0_0_40px_rgba(8,145,178,0.3)]'
              }`}>
                <div className={`size-8 lg:size-10 rounded-full animate-ping opacity-60 ${
                  isDark ? 'bg-[#0db9f2]' : 'bg-[#0891B2]'
                }`}></div>
              </div>
            </div>
            <div className={`mt-6 px-5 py-2.5 rounded-full text-sm font-mono tracking-widest uppercase ${
              isDark 
                ? 'glass-card-dark text-[#0db9f2] border-[#0db9f2]/40'
                : 'glass-card-light text-[#0891B2] border-[#0891B2]/40'
            }`}>
              Core Orchestrator
            </div>
          </div>

          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-50" viewBox="0 0 1000 400">
            <defs>
              <linearGradient id="lineGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor={isDark ? "#0db9f2" : "#0891B2"} />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path className="animate-pulse" d="M500,200 L180,80" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" />
            <path className="animate-pulse" d="M500,200 L820,80" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '0.3s' }} />
            <path className="animate-pulse" d="M500,200 L130,280" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '0.6s' }} />
            <path className="animate-pulse" d="M500,200 L500,50" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '0.9s' }} />
            <path className="animate-pulse" d="M500,200 L870,280" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '1.2s' }} />
          </svg>

          {/* Agent Cards - Using theme-aware styling */}
          {/* Agent 1: Validator (Top Left) */}
          <div className="absolute top-8 left-16 lg:left-24 animate-float" style={{ animationDelay: '0s' }}>
            <div className={`rounded-xl p-4 w-52 ${isDark ? 'glass-card-dark' : 'glass-card-light'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                  <svg className="size-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className={`text-xs font-bold tracking-wider ${isDark ? 'text-white' : 'text-black'}`}>VALIDATOR</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>Scoring idea...</span>
                <span className="text-emerald-500 font-mono font-bold">98%</span>
              </div>
              <div className={`w-full h-1.5 rounded-full mt-2 overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}>
                <div className="h-full bg-emerald-500 w-[98%] rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Agent 2: Strategist (Top Center) */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 animate-float" style={{ animationDelay: '1s' }}>
            <div className={`rounded-xl p-4 w-44 ${isDark ? 'glass-card-dark' : 'glass-card-light'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                  <svg className="size-4 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className={`text-xs font-bold tracking-wider ${isDark ? 'text-white' : 'text-black'}`}>STRATEGIST</span>
              </div>
              <p className="text-[10px] font-mono text-purple-500">&gt;&gt; MAPPING TRENDS</p>
            </div>
          </div>

          {/* Agent 3: Writer (Top Right) */}
          <div className="absolute top-8 right-16 lg:right-24 animate-float-delayed" style={{ animationDelay: '0.5s' }}>
            <div className={`rounded-xl p-4 w-56 ${isDark ? 'glass-card-dark' : 'glass-card-light'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                  <svg className="size-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <span className={`text-xs font-bold tracking-wider ${isDark ? 'text-white' : 'text-black'}`}>WRITER</span>
              </div>
              <div className={`text-[10px] font-mono space-y-0.5 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                <p>&gt; GEN_HOOK_01 <span className="text-emerald-500">[OK]</span></p>
                <p>&gt; GEN_HOOK_02 <span className="text-emerald-500">[OK]</span></p>
                <p className={isDark ? 'text-white' : 'text-black'}>&gt; GEN_HOOK_03 <span className="animate-typing">_</span></p>
              </div>
            </div>
          </div>

          {/* Agent 4: Visual (Bottom Left) */}
          <div className="absolute bottom-8 left-8 lg:left-16 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className={`rounded-xl p-4 w-40 ${isDark ? 'glass-card-dark' : 'glass-card-light'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-pink-500/20 border border-pink-500/40 flex items-center justify-center">
                  <svg className="size-4 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className={`text-xs font-bold tracking-wider ${isDark ? 'text-white' : 'text-black'}`}>VISUAL</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-pink-500 animate-pulse"></div>
                <span className={`text-[10px] font-mono ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>RENDERING</span>
              </div>
            </div>
          </div>

          {/* Agent 5: Optimizer (Bottom Right) */}
          <div className="absolute bottom-8 right-8 lg:right-16 animate-float-delayed" style={{ animationDelay: '2s' }}>
            <div className={`rounded-xl p-4 w-48 ${isDark ? 'glass-card-dark' : 'glass-card-light'}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                    <svg className="size-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <span className={`text-xs font-bold tracking-wider ${isDark ? 'text-white' : 'text-black'}`}>OPTIMIZER</span>
                </div>
                <span className="text-xs font-mono text-amber-500 font-bold">+15%</span>
              </div>
              <div className={`w-full h-8 rounded flex items-end gap-1 p-1.5 ${isDark ? 'bg-black/40' : 'bg-slate-100'}`}>
                <div className="flex-1 bg-amber-500/30 h-[40%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500/50 h-[60%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500/70 h-[45%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500 h-[80%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500 h-[65%] rounded-sm"></div>
                <div className={`flex-1 h-[90%] rounded-sm ${isDark ? 'bg-white' : 'bg-slate-900'}`}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-30 ${
          isDark ? 'text-gray-400' : 'text-slate-500'
        }`}
          onClick={() => document.getElementById('agents')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs tracking-widest uppercase">Explore</span>
          <svg className={`size-6 animate-bounce ${isDark ? 'text-[#0db9f2]' : 'text-[#0891B2]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </main>
    </div>
  );
}

export default HeroSection;
