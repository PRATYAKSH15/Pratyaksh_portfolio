import { createContext, useContext, useEffect, useState } from "react";

export const themes = [
  {
    id: "violet",
    name: "Electric Violet",
    tag: "Default · Linear",
    color: "#8B7CFF",
    secondary: "#55D6E8",
  },
  {
    id: "cyan",
    name: "Arctic Cyan",
    tag: "AI & Systems",
    color: "#55D6E8",
    secondary: "#8B7CFF",
  },
  {
    id: "emerald",
    name: "Signal Emerald",
    tag: "Infrastructure",
    color: "#34D399",
    secondary: "#55D6E8",
  },
  {
    id: "amber",
    name: "Warm Amber",
    tag: "Editorial",
    color: "#F59E0B",
    secondary: "#FB7185",
  },
];

const STORAGE_KEY = "portfolio-dark-accent-v1";

const ThemeContext = createContext({
  accent: "violet",
  theme: themes[0],
  setAccent: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [accent, setAccentState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && themes.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors in restricted contexts
    }
    return "violet";
  });

  const currentTheme = themes.find((t) => t.id === accent) || themes[0];

  const setAccent = (themeId) => {
    if (!themes.some((t) => t.id === themeId)) return;
    setAccentState(themeId);
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", accent);
  }, [accent]);

  return (
    <ThemeContext.Provider value={{ accent, theme: currentTheme, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
