import { useState, useEffect } from "react";
import type { Locale } from "@/constants/types";
import { translations } from "@/constants/translations";

const STORAGE_KEY = "focus-job-locale";

function getInitialLocale(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "sv") return stored;
  return navigator.language.startsWith("sv") ? "sv" : "en";
}

export function useLocale() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  return { locale, setLocale, t: translations[locale] } as const;
}
