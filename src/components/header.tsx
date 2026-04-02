import { useState, useEffect, useRef } from "react";
import type { Locale, Translation } from "@/constants/types";

interface HeaderProps {
  t: Translation;
  locale: Locale;
  setLocale: (l: Locale) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const LOCALES: [Locale, string][] = [
  ["en", "English"],
  ["sv", "Svenska"],
];

export function Header({
  t,
  locale,
  setLocale,
  isDark,
  toggleTheme,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <header className="mb-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div>
        <h1 className="text-xl sm:text-2xl font-medium mb-1 text-[var(--color-text)]">
          {t.title}
        </h1>
        <p className="text-sm text-[var(--color-text-muted)]">{t.sub}</p>
      </div>
      <div className="flex gap-2 shrink-0">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-border-hover)] transition-colors cursor-pointer"
        >
          {isDark ? "\u2600" : "\u263E"}
        </button>
        <div ref={ref} className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="px-3 py-1.5 rounded-lg text-sm border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-border-hover)] transition-colors cursor-pointer"
          >
            {locale.toUpperCase()}
          </button>
          {open && (
            <div className="absolute top-full mt-2 right-0 rounded-lg overflow-hidden z-10 min-w-[120px] border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-lg">
              {LOCALES.map(([l, label]) => (
                <button
                  key={l}
                  onClick={() => {
                    setLocale(l);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-sm transition-colors cursor-pointer hover:bg-[var(--color-bg-elevated)] ${
                    l === locale
                      ? "text-[var(--color-text)]"
                      : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
