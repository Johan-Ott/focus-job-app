import { useMemo } from "react";
import type {
  Translation,
  DetectionResult,
  MatchResult,
  CategoryKey,
} from "@/constants/types";
import { MATCH_CATEGORIES } from "@/constants/keywords";
import { Tags } from "./tags";
import { MatchSection } from "./match-section";
import { HighlightedText } from "./highlighted-text";

interface ResultsViewProps {
  t: Translation;
  jobDetection: DetectionResult;
  matchResult: MatchResult | null;
  jobText: string;
  cvText: string;
  onReset: () => void;
}

const INFO_CATS: CategoryKey[] = ["experience", "workType", "domain", "benefits"];

const DEFAULT_TAG = {
  bg: "var(--color-bg-elevated)",
  border: "var(--color-border)",
  text: "var(--color-text-muted)",
};

export function ResultsView({
  t,
  jobDetection,
  matchResult,
  jobText,
  cvText,
  onReset,
}: ResultsViewProps) {
  const hasKeywords = Object.values(jobDetection).some((a) => a.length > 0);
  const matchedSet = useMemo(
    () => new Set(matchResult?.matched ?? []),
    [matchResult],
  );
  const totalKw = Object.values(jobDetection).flat().length;
  const hasCv = cvText.trim().length > 0;

  if (!hasKeywords) {
    return (
      <div>
        <ResultsHeader t={t} onReset={onReset} />
        <div className="py-16 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">{t.empty}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <ResultsHeader t={t} onReset={onReset} />

      {/* Summary */}
      <div className="flex gap-4 flex-wrap px-4 py-3 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
        <span className="text-[13px] text-[var(--color-text-muted)]">
          {totalKw} {t.detected}
        </span>
        {matchResult ? (
          <span
            className={`text-[13px] ${
              matchResult.pct >= 75
                ? "text-[var(--color-match-text)]"
                : matchResult.pct >= 40
                  ? "text-[var(--color-text)]"
                  : "text-[var(--color-miss-text)]"
            }`}
          >
            {matchResult.pct}% — {matchResult.matched.length}/
            {matchResult.matched.length + matchResult.missing.length} {t.skills}
          </span>
        ) : (
          <span className="text-[13px] text-[var(--color-text-dim)]">
            {t.noMatch}
          </span>
        )}
      </div>

      {/* Job Details */}
      {INFO_CATS.some((c) => (jobDetection[c]?.length ?? 0) > 0) && (
        <Section title={t.details}>
          {INFO_CATS.map((c) =>
            (jobDetection[c]?.length ?? 0) > 0 ? (
              <div key={c}>
                <h4 className="text-xs mb-2 text-[var(--color-text-dim)]">
                  {t.categories[c]}
                </h4>
                <Tags items={jobDetection[c]!} style={DEFAULT_TAG} />
              </div>
            ) : null,
          )}
        </Section>
      )}

      {/* Skill Categories */}
      {MATCH_CATEGORIES.map((cat) =>
        (jobDetection[cat]?.length ?? 0) > 0 ? (
          <Section
            key={cat}
            title={`${t.categories[cat]} (${jobDetection[cat]!.length})`}
          >
            <Tags items={jobDetection[cat]!} style={DEFAULT_TAG} />
          </Section>
        ) : null,
      )}

      {/* Match Score */}
      {matchResult && (
        <Section title={t.matchLabel}>
          <MatchSection t={t} matchResult={matchResult} />
        </Section>
      )}

      {/* Hint if no CV */}
      {!matchResult && (
        <div className="px-4 py-3 rounded-lg border border-dashed border-[var(--color-border)] text-center">
          <p className="text-[13px] text-[var(--color-text-dim)]">{t.tip}</p>
        </div>
      )}

      {/* Highlighted Text */}
      <div
        className={`grid gap-4 ${hasCv ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}
      >
        <HighlightedText
          text={jobText}
          title={t.job}
          matchedSet={matchedSet}
        />
        {hasCv && (
          <HighlightedText
            text={cvText}
            title={t.cv}
            matchedSet={matchedSet}
          />
        )}
      </div>
    </div>
  );
}

function ResultsHeader({
  t,
  onReset,
}: {
  t: Translation;
  onReset: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-sm font-medium text-[var(--color-text-muted)]">
        {t.results}
      </h2>
      <button
        onClick={onReset}
        className="text-sm text-[var(--color-text-dim)] bg-transparent border-none cursor-pointer p-0 hover:text-[var(--color-text)]"
      >
        ← {t.back}
      </button>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg p-4 sm:p-5 border border-[var(--color-border)] space-y-4">
      <h3 className="text-xs font-medium text-[var(--color-text-muted)]">
        {title}
      </h3>
      {children}
    </div>
  );
}
