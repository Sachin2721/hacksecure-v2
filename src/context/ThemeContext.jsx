import { createContext, useContext, useEffect } from "react";

const ThemeContext = createContext();

export const SITE_FONT = "'Space Grotesk', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

const LIGHT_THEME = {
  bg: "#f0f4f2",
  bg2: "#e8f0ed",
  bg3: "#ddeae5",
  surface: "rgba(255,255,255,0.95)",
  surfaceHover: "rgba(0,180,140,0.06)",
  border: "rgba(0,150,110,0.2)",
  borderHover: "rgba(0,150,110,0.5)",
  text: "#0a1f18",
  textSub: "#264237",
  textMuted: "#456358",
  accent: "#007a5e",
  accentDim: "rgba(0,120,90,0.1)",
  accentGlow: "rgba(0,120,90,0.25)",
  navBg: "rgba(240,244,242,0.95)",
  cardBg: "rgba(255,255,255,0.8)",
  inputBg: "#f8faf9",
  inputBorder: "#c8ddd8",
  green: "#1a9e4a",
  red: "#cc2222",
  yellow: "#b8860b",
  shadow: "0 4px 24px rgba(0,100,70,0.1)",
  gridLine: "rgba(0,150,110,0.06)",
};

export function ThemeProvider({ children }) {
  useEffect(() => {
    localStorage.setItem("hs_theme", "light");
    document.documentElement.setAttribute("data-theme", "light");
  }, []);

  return (
    <ThemeContext.Provider value={{ dark: false, t: LIGHT_THEME }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
