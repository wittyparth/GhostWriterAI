import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import AgentsGrid from "@/components/landing/AgentsGrid";
import BrandVoiceEngine from "@/components/landing/BrandVoiceEngine";
import PostDemo from "@/components/landing/PostDemo";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";

/**
 * LandingPageContent - The actual content wrapped in theme context
 */
function LandingPageContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`font-display overflow-x-hidden transition-colors duration-500 ${
      isDark ? 'bg-[#0B0E10] text-white' : 'bg-[#F8FAFC] text-black'
    }`}>
      {/* Global consistent font loading */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        .font-display {
          font-family: 'Space Grotesk', system-ui, sans-serif;
        }
      `}</style>

      {/* Shared Header - Fixed position, always visible */}
      <Header />

      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Agents Section */}
      <section id="agents" className="relative">
        <div className={`absolute top-0 left-0 right-0 h-32 pointer-events-none z-10 ${
          isDark 
            ? 'bg-gradient-to-b from-[#0B0E10] to-transparent' 
            : 'bg-gradient-to-b from-[#F8FAFC] to-transparent'
        }`}></div>
        <AgentsGrid />
      </section>

      {/* Post Demo Section - Shows live post generation demo */}
      <section id="demo" className="relative">
        <div className={`absolute top-0 left-0 right-0 h-32 pointer-events-none z-10 ${
          isDark 
            ? 'bg-gradient-to-b from-[#0B0E10] to-transparent' 
            : 'bg-gradient-to-b from-[#F8FAFC] to-transparent'
        }`}></div>
        <PostDemo />
      </section>

      {/* Brand Voice Section */}
      <section id="brand" className="relative">
        <div className={`absolute top-0 left-0 right-0 h-32 pointer-events-none z-10 ${
          isDark 
            ? 'bg-gradient-to-b from-[#0B0E10] to-transparent' 
            : 'bg-gradient-to-b from-[#F8FAFC] to-transparent'
        }`}></div>
        <BrandVoiceEngine />
      </section>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
}

/**
 * CombinedLandingPage - Unified landing page with ThemeProvider
 */
export function CombinedLandingPage() {
  return (
    <ThemeProvider>
      <LandingPageContent />
    </ThemeProvider>
  );
}

export default CombinedLandingPage;
