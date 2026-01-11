import { Link } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { useState, useEffect } from "react";

/**
 * Header - Premium header with solid visibility
 * Always visible with glassmorphism effect
 */
export function Header() {
  const { isAuthenticated } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#0B0E10]/95 backdrop-blur-xl border-b border-white/10 py-3' 
          : 'bg-[#0B0E10]/80 backdrop-blur-lg border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link 
          to="/" 
          className="cursor-pointer group flex items-center gap-3"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          {/* Logo Icon */}
          <div className="relative size-9 flex items-center justify-center">
            <div className="absolute inset-0 bg-[#0db9f2]/30 blur-lg rounded-full group-hover:bg-[#0db9f2]/50 transition-all duration-500"></div>
            <span className="material-symbols-outlined text-[#0db9f2] relative z-10 text-xl">smart_toy</span>
          </div>
          <h1 className="text-white text-xl font-bold tracking-tight">
            GhostWriter<span className="text-[#0db9f2]">AI</span>
          </h1>
        </Link>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => document.getElementById('agents')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
          >
            Agents
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0db9f2] group-hover:w-full transition-all duration-300"></span>
          </button>
          <button 
            onClick={() => document.getElementById('brand')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
          >
            Brand Voice
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0db9f2] group-hover:w-full transition-all duration-300"></span>
          </button>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <Link 
              to="/app/dashboard"
              className="relative overflow-hidden group rounded-lg px-5 py-2.5 bg-[#0db9f2] text-[#0B0E10] font-bold transition-all duration-300 shadow-[0_0_20px_rgba(13,185,242,0.3)] hover:shadow-[0_0_30px_rgba(13,185,242,0.5)]"
            >
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative z-10 text-sm font-semibold flex items-center gap-2">
                Dashboard
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </span>
            </Link>
          ) : (
            <>
              <Link 
                to="/login"
                className="text-sm font-semibold text-white/90 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all duration-300"
              >
                Log In
              </Link>
              <Link 
                to="/signup"
                className="relative overflow-hidden group rounded-lg px-5 py-2.5 bg-[#0db9f2] text-[#0B0E10] font-bold transition-all duration-300 shadow-[0_0_20px_rgba(13,185,242,0.3)] hover:shadow-[0_0_30px_rgba(13,185,242,0.5)]"
              >
                <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <span className="relative z-10 text-sm font-semibold">Get Started Free</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Material Symbols Style */}
      <style>{`
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
      `}</style>
    </header>
  );
}

export default Header;
