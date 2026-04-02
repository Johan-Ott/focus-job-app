import type { Translation } from "@/constants/types";

interface InputFormProps {
  t: Translation;
  jobText: string;
  setJobText: (v: string) => void;
  cvText: string;
  setCvText: (v: string) => void;
  showCv: boolean;
  toggleCv: () => void;
  onAnalyze: () => void;
}

export function InputForm({
  t,
  jobText,
  setJobText,
  cvText,
  setCvText,
  showCv,
  toggleCv,
  onAnalyze,
}: InputFormProps) {
  const canAnalyze = jobText.trim().length > 0;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && canAnalyze) {
      e.preventDefault();
      onAnalyze();
    }
  };

  return (
    <div>
      <div className="mb-6">
        <label className="block text-xs font-medium mb-2 text-[var(--color-text-muted)]">
          {t.job}
        </label>
        <textarea
          value={jobText}
          onChange={(e) => setJobText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.jobPh}
          className="w-full h-48 sm:h-64 rounded-lg px-4 py-3 resize-y text-sm leading-relaxed border border-[var(--color-border)] bg-transparent text-[var(--color-text)] outline-none transition-colors hover:border-[var(--color-border-hover)]"
        />
        {jobText.length > 0 && (
          <p className="text-xs text-right mt-1 text-[var(--color-text-dim)]">
            {jobText.length} chars
          </p>
        )}
      </div>

      <div className="pt-5 border-t border-[var(--color-border)] mb-6">
        <button
          onClick={toggleCv}
          className="text-sm text-[var(--color-text-muted)] bg-transparent border-none cursor-pointer p-0 hover:text-[var(--color-text)]"
        >
          {showCv ? t.hideCv : t.addCv}
        </button>
        {showCv && (
          <div className="mt-4">
            <label className="block text-xs font-medium mb-2 text-[var(--color-text-dim)]">
              {t.cv}
            </label>
            <textarea
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.cvPh}
              className="w-full h-40 sm:h-48 rounded-lg px-4 py-3 resize-y text-sm leading-relaxed border border-[var(--color-border)] bg-transparent text-[var(--color-text)] outline-none transition-colors hover:border-[var(--color-border-hover)]"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className="px-6 py-2.5 rounded-lg text-sm font-medium border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer hover:border-[var(--color-border-hover)]"
        >
          {t.analyze}
        </button>
        <kbd className="hidden sm:inline text-xs text-[var(--color-text-dim)]">
          ⌘ Enter
        </kbd>
      </div>
    </div>
  );
}
