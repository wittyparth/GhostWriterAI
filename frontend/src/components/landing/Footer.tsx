import { Link } from "react-router-dom";

/**
 * Footer - Clean, minimal footer focused on essential links
 * Removed bloat and irrelevant content
 */
export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0B0E10] border-t border-white/5">
      <style>{`
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
      `}</style>

      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative size-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#0db9f2]/20 blur-lg rounded-full group-hover:bg-[#0db9f2]/40 transition-all duration-500"></div>
                <span className="material-symbols-outlined text-[#0db9f2] relative z-10 text-2xl">smart_toy</span>
              </div>
              <h2 className="text-white text-xl font-bold tracking-tight">
                GhostWriter<span className="text-[#0db9f2]">AI</span>
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md">
              The world's first AI-powered LinkedIn content engine. 5 specialized agents 
              working in harmony to craft viral, authentic posts that sound exactly like you.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a 
                href="https://twitter.com/ghostwriterai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com/company/ghostwriterai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#0db9f2] hover:bg-[#0db9f2]/10 hover:border-[#0db9f2]/30 transition-all duration-300"
              >
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="https://github.com/ghostwriterai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Product</h3>
            <ul className="space-y-4">
              <li>
                <button 
                  onClick={() => scrollToSection('agents')}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  AI Agents
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('brand')}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Brand Voice Engine
                </button>
              </li>
              <li>
                <Link to="/signup" className="text-gray-400 hover:text-[#0db9f2] transition-colors text-sm">
                  Get Started Free
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Support</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:hello@ghostwriterai.com" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Simplified */}
      <div className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-emerald-500 font-mono tracking-wider">ALL SYSTEMS ONLINE</span>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            © {new Date().getFullYear()} GhostWriterAI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
