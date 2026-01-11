import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

/**
 * HeroSection - Premium hero with impactful typography
 * Large gradient text, floating agents, and smooth animations
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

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
    <div className="dark bg-[#0B0E10] text-white font-display overflow-hidden min-h-screen">
      {/* Custom Styles */}
      <style>{`
        .text-gradient-hero {
          background: linear-gradient(135deg, #ffffff 0%, #0db9f2 50%, #00d4ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 60px rgba(13, 185, 242, 0.4));
        }
        
        .text-chrome {
          background: linear-gradient(180deg, #ffffff 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glass-card {
          background: rgba(17, 22, 24, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        }

        .glow-core {
          box-shadow: 0 0 80px 30px rgba(13, 185, 242, 0.2);
        }

        .grid-bg {
          background-size: 50px 50px;
          mask-image: radial-gradient(circle at center, black 0%, transparent 70%);
          -webkit-mask-image: radial-gradient(circle at center, black 0%, transparent 70%);
        }

        #spotlight {
          background: radial-gradient(800px circle at var(--x) var(--y), rgba(13, 185, 242, 0.08), transparent 40%);
        }

        .bg-void-gradient {
          background: radial-gradient(ellipse 80% 60% at 50% 40%, #1a2226 0%, #0B0E10 60%, #050708 100%);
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

        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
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
        className="relative w-full min-h-screen flex flex-col items-center justify-center bg-void-gradient overflow-hidden pt-20"
        style={{ perspective: '1000px' }}
      >
        {/* Interactive Background Grid & Spotlight */}
        <div 
          className="absolute inset-0 grid-bg opacity-30 pointer-events-none" 
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)' }}
        ></div>
        <div id="spotlight" className="absolute inset-0 pointer-events-none z-0"></div>

        {/* Main Content Container - Consistent Width */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8 flex flex-col items-center">
          
          {/* Hero Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0db9f2]/10 border border-[#0db9f2]/30 mb-8 animate-float" style={{ animationDelay: '0.5s', animationDuration: '5s' }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0db9f2] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0db9f2]"></span>
            </span>
            <span className="text-[#0db9f2] text-sm font-semibold tracking-wide">AI-Powered Content Engine</span>
          </div>

          {/* Main Headline - LARGE & IMPACTFUL */}
          <h1 className="text-center mb-6">
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-gradient-hero leading-[1.1]">
              5 Specialized Agents.
            </span>
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mt-2 leading-[1.1]">
              One Viral Post.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-center text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
            Stop struggling with content. Let our AI agents analyze trends, craft hooks, 
            and optimize your LinkedIn posts for <span className="text-white font-semibold">maximum engagement</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
            <Link 
              to="/signup"
              className="group relative flex items-center justify-center h-14 px-8 rounded-xl bg-[#0db9f2] text-[#0B0E10] font-bold text-lg tracking-wide shadow-[0_0_30px_rgba(13,185,242,0.4)] hover:shadow-[0_0_50px_rgba(13,185,242,0.6)] transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 flex items-center gap-2">
                Start Creating Free
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </span>
            </Link>
            <button 
              onClick={() => document.getElementById('agents')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center justify-center h-14 px-8 rounded-xl bg-white/5 backdrop-blur-md border border-white/20 text-white font-semibold text-base tracking-wide hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              <span className="flex items-center gap-2">
                See How It Works
                <span className="material-symbols-outlined text-[18px] group-hover:translate-y-1 transition-transform">keyboard_arrow_down</span>
              </span>
            </button>
          </div>
        </div>

        {/* Floating Agent Cards Composition */}
        <div className="relative z-20 w-full max-w-5xl mx-auto h-[400px] hidden md:flex items-center justify-center">
          
          {/* Center Orchestrator */}
          <div className="absolute z-30 flex flex-col items-center">
            <div className="relative size-40 lg:size-48 rounded-full border-2 border-[#0db9f2]/40 flex items-center justify-center bg-[#0B0E10]/80 backdrop-blur-xl glow-core animate-pulse-slow">
              <div className="absolute inset-0 rounded-full border border-[#0db9f2]/20 animate-spin" style={{ animationDuration: '25s' }}></div>
              <div className="absolute inset-3 rounded-full border border-[#0db9f2]/30 border-dashed animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }}></div>
              {/* Inner Core */}
              <div className="size-20 lg:size-24 bg-gradient-to-br from-[#0db9f2]/30 to-transparent rounded-xl rotate-45 border border-[#0db9f2]/60 flex items-center justify-center shadow-[0_0_40px_rgba(13,185,242,0.5)]">
                <div className="size-8 lg:size-10 bg-[#0db9f2] rounded-full animate-ping opacity-60"></div>
              </div>
            </div>
            <div className="mt-6 glass-card px-5 py-2.5 rounded-full text-sm font-mono text-[#0db9f2] tracking-widest uppercase border-[#0db9f2]/40">
              Core Orchestrator
            </div>
          </div>

          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-50" viewBox="0 0 1000 400">
            <defs>
              <linearGradient id="lineGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="#0db9f2" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            {/* Lines to each agent */}
            <path className="animate-pulse" d="M500,200 L180,80" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" />
            <path className="animate-pulse" d="M500,200 L820,80" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '0.3s' }} />
            <path className="animate-pulse" d="M500,200 L130,280" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '0.6s' }} />
            <path className="animate-pulse" d="M500,200 L500,50" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '0.9s' }} />
            <path className="animate-pulse" d="M500,200 L870,280" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" style={{ animationDelay: '1.2s' }} />
          </svg>

          {/* Agent 1: Validator (Top Left) */}
          <div className="absolute top-8 left-16 lg:left-24 animate-float" style={{ animationDelay: '0s' }}>
            <div className="glass-card rounded-xl p-4 w-52">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-emerald-400 text-sm">verified</span>
                </div>
                <span className="text-xs font-bold text-white tracking-wider">VALIDATOR</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Scoring idea...</span>
                <span className="text-emerald-400 font-mono font-bold">98%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-emerald-500 w-[98%] rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Agent 2: Strategist (Top Center) */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 animate-float" style={{ animationDelay: '1s' }}>
            <div className="glass-card rounded-xl p-4 w-44">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-purple-400 text-sm">hub</span>
                </div>
                <span className="text-xs font-bold text-white tracking-wider">STRATEGIST</span>
              </div>
              <p className="text-[10px] font-mono text-purple-400">&gt;&gt; MAPPING TRENDS</p>
            </div>
          </div>

          {/* Agent 3: Writer (Top Right) */}
          <div className="absolute top-8 right-16 lg:right-24 animate-float-delayed" style={{ animationDelay: '0.5s' }}>
            <div className="glass-card rounded-xl p-4 w-56">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-blue-400 text-sm">edit_note</span>
                </div>
                <span className="text-xs font-bold text-white tracking-wider">WRITER</span>
              </div>
              <div className="text-[10px] font-mono text-gray-400 space-y-0.5">
                <p>&gt; GEN_HOOK_01 <span className="text-emerald-400">[OK]</span></p>
                <p>&gt; GEN_HOOK_02 <span className="text-emerald-400">[OK]</span></p>
                <p className="text-white">&gt; GEN_HOOK_03 <span className="animate-typing">_</span></p>
              </div>
            </div>
          </div>

          {/* Agent 4: Visual (Bottom Left) */}
          <div className="absolute bottom-8 left-8 lg:left-16 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="glass-card rounded-xl p-4 w-40">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-lg bg-pink-500/20 border border-pink-500/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-pink-400 text-sm">palette</span>
                </div>
                <span className="text-xs font-bold text-white tracking-wider">VISUAL</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-pink-400 animate-pulse"></div>
                <span className="text-[10px] font-mono text-gray-400">RENDERING</span>
              </div>
            </div>
          </div>

          {/* Agent 5: Optimizer (Bottom Right) */}
          <div className="absolute bottom-8 right-8 lg:right-16 animate-float-delayed" style={{ animationDelay: '2s' }}>
            <div className="glass-card rounded-xl p-4 w-48">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                    <span className="material-symbols-outlined text-amber-400 text-sm">trending_up</span>
                  </div>
                  <span className="text-xs font-bold text-white tracking-wider">OPTIMIZER</span>
                </div>
                <span className="text-xs font-mono text-amber-400 font-bold">+15%</span>
              </div>
              <div className="w-full h-8 bg-black/40 rounded flex items-end gap-1 p-1.5">
                <div className="flex-1 bg-amber-500/30 h-[40%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500/50 h-[60%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500/70 h-[45%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500 h-[80%] rounded-sm"></div>
                <div className="flex-1 bg-amber-500 h-[65%] rounded-sm"></div>
                <div className="flex-1 bg-white h-[90%] rounded-sm"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-30"
          onClick={() => document.getElementById('agents')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs text-gray-400 tracking-widest uppercase">Explore</span>
          <span className="material-symbols-outlined text-[#0db9f2] animate-bounce">expand_more</span>
        </div>
      </main>
    </div>
  );
}

export default HeroSection;
