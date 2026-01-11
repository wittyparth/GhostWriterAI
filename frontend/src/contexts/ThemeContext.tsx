import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    // Check localStorage first
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("ghostwriter-theme");
      if (stored === "light" || stored === "dark") return stored;
      // Check system preference
      if (window.matchMedia("(prefers-color-scheme: light)").matches) {
        return "light";
      }
    }
    return "dark";
  });

  useEffect(() => {
    localStorage.setItem("ghostwriter-theme", theme);
    // Update document class for global theme
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setThemeState(prev => prev === "dark" ? "light" : "dark");
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

// Theme color constants for consistent usage across components
export const THEME_COLORS = {
  dark: {
    // Backgrounds
    bgPrimary: "#0B0E10",
    bgSecondary: "#111618",
    bgTertiary: "#1a1f23",
    bgCard: "rgba(17, 22, 24, 0.7)",
    bgCardHover: "rgba(17, 22, 24, 0.9)",
    
    // Text
    textPrimary: "#FFFFFF",
    textSecondary: "#94A3B8",
    textMuted: "#64748B",
    
    // Borders
    borderPrimary: "rgba(255, 255, 255, 0.1)",
    borderSecondary: "rgba(255, 255, 255, 0.05)",
    
    // Accents
    accent: "#0db9f2",
    accentHover: "#00d4ff",
    accentGlow: "rgba(13, 185, 242, 0.3)",
    
    // Status colors
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
  },
  light: {
    // Backgrounds - Premium off-white with subtle warmth
    bgPrimary: "#FAFBFC",
    bgSecondary: "#F1F5F9",
    bgTertiary: "#E2E8F0",
    bgCard: "rgba(255, 255, 255, 0.9)",
    bgCardHover: "rgba(255, 255, 255, 1)",
    
    // Text - Rich, high-contrast but not harsh
    textPrimary: "#0F172A",
    textSecondary: "#475569",
    textMuted: "#94A3B8",
    
    // Borders - Subtle but defined
    borderPrimary: "rgba(15, 23, 42, 0.1)",
    borderSecondary: "rgba(15, 23, 42, 0.05)",
    
    // Accents - Slightly deeper for better visibility on light
    accent: "#0891B2",
    accentHover: "#0E7490",
    accentGlow: "rgba(8, 145, 178, 0.15)",
    
    // Status colors - Slightly adjusted for light theme
    success: "#059669",
    warning: "#D97706",
    error: "#DC2626",
  }
};

export default ThemeProvider;
