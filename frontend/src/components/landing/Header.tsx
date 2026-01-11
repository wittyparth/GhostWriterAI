import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { useState, useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";

/**
 * Header - Premium redesigned header with stunning visuals
 * Features animated logo, beautiful theme toggle, gradient effects
 */
export function Header() {
  const { isAuthenticated } = useAuthStore();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @keyframes pulse-glow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(13, 185, 242, 0.3), 0 0 40px rgba(13, 185, 242, 0.1);
          }
          50% { 
            box-shadow: 0 0 30px rgba(13, 185, 242, 0.5), 0 0 60px rgba(13, 185, 242, 0.2);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .logo-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
        .logo-float {
          animation: float 3s ease-in-out infinite;
        }
        .btn-shimmer::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s;
        }
        .btn-shimmer:hover::before {
          transform: translateX(100%);
        }
        .theme-toggle-ring {
          animation: rotate-slow 20s linear infinite;
        }
      `}</style>

      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? isDark 
              ? 'bg-[#0B0E10]/90 backdrop-blur-2xl border-b border-cyan-500/10 py-3' 
              : 'bg-white/90 backdrop-blur-2xl border-b border-slate-200/80 py-3 shadow-lg shadow-slate-200/20'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Subtle gradient line at top when scrolled */}
        {isScrolled && (
          <div className={`absolute top-0 left-0 right-0 h-[1px] ${
            isDark 
              ? 'bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent'
              : 'bg-gradient-to-r from-transparent via-cyan-600/30 to-transparent'
          }`}></div>
        )}

        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Name - Clean Typography */}
          <Link 
            to="/" 
            className="cursor-pointer group flex flex-col"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <h1 className={`text-xl font-bold tracking-tight leading-none transition-colors ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              <span className="relative">
                GhostWriter
                <span className={`${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>AI</span>
              </span>
            </h1>
            <span className={`text-[10px] font-medium tracking-widest uppercase mt-0.5 ${
              isDark ? 'text-cyan-500/70' : 'text-cyan-600/70'
            }`}>
              AI Content Engine
            </span>
          </Link>

          {/* Right Side: Theme Toggle + Auth Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Premium Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`relative p-2 rounded-xl transition-all duration-500 group overflow-hidden ${
                isDark 
                  ? 'bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50' 
                  : 'bg-slate-100 hover:bg-slate-200 border border-slate-200'
              }`}
              aria-label="Toggle theme"
            >
              {/* Animated background ring */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                isDark 
                  ? 'bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-yellow-500/20'
                  : 'bg-gradient-to-br from-slate-400/20 via-blue-500/10 to-indigo-500/20'
              }`}></div>
              
              {/* Icon container with rotation effect */}
              <div className="relative size-6 flex items-center justify-center">
                {/* Sun (visible in dark mode) */}
                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                  isDark 
                    ? 'opacity-100 rotate-0 scale-100' 
                    : 'opacity-0 rotate-180 scale-50'
                }`}>
                  <svg className="size-5 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
                
                {/* Moon (visible in light mode) */}
                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                  isDark 
                    ? 'opacity-0 -rotate-180 scale-50' 
                    : 'opacity-100 rotate-0 scale-100'
                }`}>
                  <svg className="size-5 text-slate-700 drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"/>
                  </svg>
                </div>
              </div>
            </button>

            {/* Separator */}
            <div className={`hidden sm:block w-px h-6 ${isDark ? 'bg-white/10' : 'bg-slate-300'}`}></div>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <Link 
                to="/app/dashboard"
                className={`btn-shimmer relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 overflow-hidden ${
                  isDark 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02]'
                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-600/25 hover:shadow-cyan-600/40 hover:scale-[1.02]'
                }`}
              >
                <span className="relative z-10">Dashboard</span>
                <svg className="size-4 relative z-10 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            ) : (
              <>
                {/* Login - Ghost button */}
                <Link 
                  to="/login"
                  className={`hidden sm:flex items-center text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 ${
                    isDark 
                      ? 'text-white/70 hover:text-white hover:bg-white/5' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Log In
                </Link>
                
                {/* CTA Button - Premium gradient */}
                <Link 
                  to="/signup"
                  className={`btn-shimmer relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 overflow-hidden ${
                    isDark 
                      ? 'bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-500 text-[#0B0E10] shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02]'
                      : 'bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-600/25 hover:shadow-cyan-600/40 hover:scale-[1.02]'
                  }`}
                >
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  
                  <span className="relative z-10 hidden sm:inline">Get Started Free</span>
                  <span className="relative z-10 sm:hidden">Start Free</span>
                  <svg className="size-4 relative z-10 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
