import { useState, useEffect, useRef } from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "focus-job-theme";

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function useTheme() {
  const explicit = useRef(localStorage.getItem(STORAGE_KEY) !== null);
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return getSystemTheme();
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (explicit.current) localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      if (!explicit.current) setTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const toggle = () => {
    explicit.current = true;
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  };

  return { theme, isDark: theme === "dark", toggle } as const;
}
