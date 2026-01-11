import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";

/**
 * HeroSection - The Orchestration Void
 * A stunning hero section showcasing the 5 AI agents in an orchestrated 3D composition
 * Converted from hero.html
 */
export function HeroSection() {
  const { isAuthenticated } = useAuthStore();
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
    <div className="dark bg-[#0B0E10] text-white font-display overflow-hidden selection:bg-[#0db9f2] selection:text-black min-h-screen">
      {/* Custom Styles */}
      <style>{`
        .text-chrome {
          background: linear-gradient(to bottom, #ffffff 30%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0px 0px 20px rgba(255, 255, 255, 0.2);
        }
        
        .glass-card {
          background: rgba(17, 22, 24, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
        }

        .glow-core {
          box-shadow: 0 0 60px 20px rgba(13, 185, 242, 0.15);
        }

        .grid-bg {
          background-size: 40px 40px;
          mask-image: radial-gradient(circle at center, black 0%, transparent 80%);
          -webkit-mask-image: radial-gradient(circle at center, black 0%, transparent 80%);
        }

        .neon-border {
          box-shadow: 0 0 5px #0db9f2, inset 0 0 5px #0db9f2; 
        }

        .scanline {
          width: 100%;
          height: 2px;
          background: rgba(13, 185, 242, 0.3);
          opacity: 0.1;
          animation: scanline 6s linear infinite;
        }

        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(1000%); }
        }

        #spotlight {
          background: radial-gradient(600px circle at var(--x) var(--y), rgba(13, 185, 242, 0.06), transparent 40%);
        }

        .bg-void-gradient {
          background: radial-gradient(circle at center, #1a2226 0%, #0B0E10 70%, #000000 100%);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
      `}</style>

      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center border-b border-white/5 bg-[#0B0E10]/80 backdrop-blur-md">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative size-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-[#0db9f2]/20 blur-md rounded-full group-hover:bg-[#0db9f2]/40 transition-all duration-500"></div>
            <span className="material-symbols-outlined text-[#0db9f2] relative z-10">smart_toy</span>
          </div>
          <h2 className="text-white text-lg font-bold tracking-tight">GhostWriter<span className="text-[#0db9f2]">AI</span></h2>
        </Link>
        {isAuthenticated ? (
          <Link 
            to="/app/dashboard"
            className="relative overflow-hidden group rounded-lg px-6 py-2 bg-[#0db9f2] text-[#111618] font-bold transition-all duration-300"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            <span className="relative z-10 text-sm font-medium tracking-wide">DASHBOARD</span>
          </Link>
        ) : (
          <Link 
            to="/login"
            className="relative overflow-hidden group rounded-lg px-6 py-2 bg-transparent border border-white/10 hover:border-[#0db9f2]/50 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-[#0db9f2]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            <span className="relative z-10 text-sm font-medium tracking-wide">SYSTEM LOGIN</span>
          </Link>
        )}
      </nav>

      {/* Main Hero Container */}
      <main 
        ref={heroRef}
        id="hero"
        className="relative w-full h-screen flex flex-col items-center justify-center bg-void-gradient overflow-hidden"
        style={{ perspective: '1000px' }}
      >
        {/* Interactive Background Grid & Spotlight */}
        <div 
          className="absolute inset-0 grid-bg opacity-20 pointer-events-none" 
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)' }}
        ></div>
        <div id="spotlight" className="absolute inset-0 pointer-events-none z-0"></div>

        {/* Typography Layer - Behind 3D Elements */}
        <div className="absolute inset-0 flex flex-col justify-between p-12 pointer-events-none z-10 select-none">
          <h1 
            className="text-chrome text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter opacity-90 mix-blend-overlay animate-float"
            style={{ animationDuration: '8s' }}
          >
            5 SPECIALIZED<br/>AGENTS.
          </h1>
          <h1 
            className="text-chrome text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-right opacity-90 mix-blend-overlay animate-float"
            style={{ animationDelay: '2s', animationDuration: '9s' }}
          >
            ONE VIRAL<br/>POST.
          </h1>
        </div>

        {/* The Orchestration Void (Center 3D Composition) */}
        <div className="relative z-20 w-full max-w-5xl h-[600px] flex items-center justify-center scale-75 md:scale-100">
          {/* Dynamic Connection Lines (SVG Overlay) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40" viewBox="0 0 1000 600">
            <defs>
              <linearGradient id="lineGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="#0db9f2" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            {/* Connecting lines from center to agents */}
            <path className="animate-pulse" d="M500,300 L200,150" fill="none" stroke="url(#lineGradient)" strokeWidth="1" />
            <path className="animate-pulse" d="M500,300 L800,150" fill="none" stroke="url(#lineGradient)" strokeWidth="1" style={{ animationDelay: '0.5s' }} />
            <path className="animate-pulse" d="M500,300 L200,450" fill="none" stroke="url(#lineGradient)" strokeWidth="1" style={{ animationDelay: '1s' }} />
            <path className="animate-pulse" d="M500,300 L800,450" fill="none" stroke="url(#lineGradient)" strokeWidth="1" style={{ animationDelay: '1.5s' }} />
            <path className="animate-pulse" d="M500,300 L500,100" fill="none" stroke="url(#lineGradient)" strokeWidth="1" style={{ animationDelay: '2s' }} />
            {/* Moving data packets */}
            <circle fill="#0db9f2" r="3">
              <animateMotion dur="3s" path="M500,300 L200,150" repeatCount="indefinite" />
            </circle>
            <circle fill="#0db9f2" r="3">
              <animateMotion dur="4s" path="M500,300 L800,150" repeatCount="indefinite" />
            </circle>
            <circle fill="#0db9f2" r="3">
              <animateMotion dur="2.5s" path="M200,450 L500,300" repeatCount="indefinite" />
            </circle>
          </svg>

          {/* Center Core: The Orchestrator */}
          <div className="relative z-20 flex flex-col items-center justify-center">
            <div className="relative size-32 md:size-48 rounded-full border border-[#0db9f2]/30 flex items-center justify-center bg-black/50 backdrop-blur-xl glow-core animate-pulse-slow">
              <div className="absolute inset-0 rounded-full border border-[#0db9f2]/20 animate-spin" style={{ animationDuration: '20s' }}></div>
              <div className="absolute inset-2 rounded-full border border-[#0db9f2]/40 border-dashed animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
              {/* Inner Geometric Heart */}
              <div className="size-16 md:size-24 bg-gradient-to-br from-[#0db9f2]/20 to-transparent rounded-lg rotate-45 border border-[#0db9f2]/50 flex items-center justify-center shadow-[0_0_30px_rgba(13,185,242,0.4)]">
                <div className="size-8 bg-[#0db9f2] rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
            <div className="mt-8 glass-card px-4 py-2 rounded-full text-xs font-mono text-[#0db9f2] border-[#0db9f2]/30 tracking-widest uppercase">
              Core Orchestrator
            </div>
          </div>

          {/* Agent 1: Validator (Top Left) */}
          <div className="absolute top-20 left-10 md:left-20 animate-float" style={{ animationDelay: '0s' }}>
            <div className="relative group">
              <div 
                className="size-12 md:size-16 rounded-full bg-[#111618] border border-white/10 flex items-center justify-center shadow-lg group-hover:border-[#0db9f2]/50 transition-colors bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=200&auto=format&fit=crop')" }}
              >
                <div className="absolute inset-0 bg-[#0db9f2]/20 rounded-full animate-pulse"></div>
              </div>
              {/* HUD Card */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 glass-card rounded-lg p-3 overflow-hidden">
                <div className="scanline absolute top-0 left-0"></div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-white tracking-wider">VALIDATOR</span>
                  <span className="text-[10px] font-mono text-[#0db9f2]">98%</span>
                </div>
                <p className="text-[10px] font-mono text-gray-400 leading-tight">SCORING IDEA...</p>
                <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-[#0db9f2] w-[98%]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Agent 2: Strategist (Top Center) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="relative group">
              <div 
                className="size-12 md:size-16 rounded-full bg-[#111618] border border-white/10 flex items-center justify-center shadow-lg group-hover:border-[#0db9f2]/50 transition-colors bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=200&auto=format&fit=crop')" }}
              >
              </div>
              {/* HUD Card */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-40 glass-card rounded-lg p-3 text-center">
                <span className="text-[10px] font-bold text-white tracking-wider block">STRATEGIST</span>
                <p className="text-[10px] font-mono text-emerald-400 mt-1">&gt;&gt; MAPPING TRENDS</p>
              </div>
            </div>
          </div>

          {/* Agent 3: Writer (Top Right) */}
          <div className="absolute top-20 right-10 md:right-20 animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="relative group">
              <div 
                className="size-12 md:size-16 rounded-full bg-[#111618] border border-white/10 flex items-center justify-center shadow-lg group-hover:border-[#0db9f2]/50 transition-colors bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop')" }}
              >
              </div>
              {/* HUD Card */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-52 glass-card rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-[#0db9f2] text-[12px]">edit_note</span>
                  <span className="text-[10px] font-bold text-white tracking-wider">WRITER</span>
                </div>
                <div className="text-[9px] font-mono text-gray-400 space-y-1">
                  <p>&gt; GEN_HOOK_01 [OK]</p>
                  <p>&gt; GEN_HOOK_02 [OK]</p>
                  <p className="text-white animate-pulse">_ GEN_HOOK_03 [...]</p>
                </div>
              </div>
            </div>
          </div>

          {/* Agent 4: Visual (Bottom Left) */}
          <div className="absolute bottom-20 left-10 md:left-20 animate-float" style={{ animationDelay: '2s' }}>
            <div className="relative group">
              <div 
                className="size-12 md:size-16 rounded-full bg-[#111618] border border-white/10 flex items-center justify-center shadow-lg group-hover:border-[#0db9f2]/50 transition-colors bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1614728853913-1e22ba61d527?q=80&w=200&auto=format&fit=crop')" }}
              >
              </div>
              {/* HUD Card */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-32 glass-card rounded-lg p-2 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-purple-400 text-[14px]">image</span>
                <span className="text-[10px] font-mono text-white">RENDERING</span>
              </div>
            </div>
          </div>

          {/* Agent 5: Optimizer (Bottom Right) */}
          <div className="absolute bottom-20 right-10 md:right-20 animate-float" style={{ animationDelay: '1s' }}>
            <div className="relative group">
              <div 
                className="size-12 md:size-16 rounded-full bg-[#111618] border border-white/10 flex items-center justify-center shadow-lg group-hover:border-[#0db9f2]/50 transition-colors bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=200&auto=format&fit=crop')" }}
              >
              </div>
              {/* HUD Card */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-44 glass-card rounded-lg p-3">
                <div className="flex justify-between items-center text-[10px] text-white font-bold mb-1">
                  <span>OPTIMIZER</span>
                  <span className="text-[#0db9f2]">+15% CTR</span>
                </div>
                <div className="w-full h-8 bg-black/40 rounded flex items-end gap-[2px] p-1">
                  <div className="w-1 bg-[#0db9f2]/30 h-[40%]"></div>
                  <div className="w-1 bg-[#0db9f2]/50 h-[60%]"></div>
                  <div className="w-1 bg-[#0db9f2]/70 h-[30%]"></div>
                  <div className="w-1 bg-[#0db9f2] h-[80%]"></div>
                  <div className="w-1 bg-[#0db9f2] h-[50%]"></div>
                  <div className="w-1 bg-white h-[90%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Primary CTA Complex */}
        <div className="absolute bottom-32 z-30 flex flex-col md:flex-row items-center gap-6">
          <Link 
            to="/signup"
            className="group relative flex items-center justify-center h-14 px-8 rounded-lg bg-[#0db9f2] text-[#111618] font-bold text-lg tracking-wide shadow-[0_0_20px_rgba(13,185,242,0.4)] hover:shadow-[0_0_40px_rgba(13,185,242,0.6)] transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative z-10 flex items-center gap-2">
              INITIALIZE CONTENT ENGINE
              <span className="material-symbols-outlined text-[20px] animate-pulse">bolt</span>
            </span>
          </Link>
          <Link 
            to="/agents"
            className="group flex items-center justify-center h-14 px-8 rounded-lg bg-white/5 backdrop-blur-md border border-white/10 text-white font-medium text-base tracking-wide hover:bg-white/10 hover:border-white/30 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              WITNESS THE ARCHITECTURE
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </span>
          </Link>
        </div>

        {/* Bottom Status Bar */}
        <div className="absolute bottom-0 w-full h-12 bg-[#0B0E10]/90 border-t border-white/5 backdrop-blur-md flex items-center justify-between px-6 md:px-12 text-[10px] md:text-xs font-mono text-gray-400 z-40">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="tracking-widest text-emerald-500">SYSTEM: ONLINE</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/10"></div>
            <div className="hidden md:flex gap-6">
              <span>IMPRESSIONS: <span className="text-white font-bold">10M+</span></span>
              <span>AGENTS ACTIVE: <span className="text-white font-bold">5,420</span></span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span>RELEVANCE: <span className="text-[#0db9f2] font-bold">99.8%</span></span>
            <span className="material-symbols-outlined text-[14px] text-[#0db9f2]">verified_user</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HeroSection;
