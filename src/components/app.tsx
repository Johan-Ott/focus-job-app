import { useState, useMemo } from "react";
import { useTheme } from "@/hooks/use-theme";
import { useLocale } from "@/hooks/use-locale";
import { detect, match } from "@/lib/analyzer";
import { Header } from "./header";
import { InputForm } from "./input-form";
import { ResultsView } from "./results-view";

export function App() {
  const { isDark, toggle } = useTheme();
  const { locale, setLocale, t } = useLocale();

  const [jobText, setJobText] = useState("");
  const [cvText, setCvText] = useState("");
  const [showCv, setShowCv] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const jobDetection = useMemo(
    () => (analyzed ? detect(jobText) : null),
    [analyzed, jobText],
  );

  const cvDetection = useMemo(
    () => (cvText.trim() ? detect(cvText) : null),
    [cvText],
  );

  const matchResult = useMemo(
    () => (jobDetection && cvDetection ? match(jobDetection, cvDetection) : null),
    [jobDetection, cvDetection],
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] font-sans transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-16">
        <Header
          t={t}
          locale={locale}
          setLocale={setLocale}
          isDark={isDark}
          toggleTheme={toggle}
        />

        {!analyzed ? (
          <InputForm
            t={t}
            jobText={jobText}
            setJobText={setJobText}
            cvText={cvText}
            setCvText={setCvText}
            showCv={showCv}
            toggleCv={() => setShowCv((v) => !v)}
            onAnalyze={() => jobText.trim() && setAnalyzed(true)}
          />
        ) : jobDetection ? (
          <ResultsView
            t={t}
            jobDetection={jobDetection}
            matchResult={matchResult}
            jobText={jobText}
            cvText={cvText}
            onReset={() => setAnalyzed(false)}
          />
        ) : null}

        <footer className="mt-16 pt-4 border-t border-[var(--color-border)] text-center">
          <p className="text-xs text-[var(--color-text-dim)]">
            Built by{" "}
            <a
              href="https://github.com/Johan-Ott"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-text)]"
            >
              Johan Ottsson
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
