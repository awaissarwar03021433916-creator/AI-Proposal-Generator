"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme:  Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme:  "light",
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  // Sync React state with whatever the anti-FOUC script already set on <html>
  useEffect(() => {
    const saved = (localStorage.getItem("zl-theme") as Theme | null) ?? "light";
    setTheme(saved);
  }, []);

  function toggle() {
    // Briefly enable smooth transitions for all elements during the switch
    document.documentElement.classList.add("theme-switching");

    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      localStorage.setItem("zl-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });

    setTimeout(() => {
      document.documentElement.classList.remove("theme-switching");
    }, 300);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
