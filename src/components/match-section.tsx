import type { Translation, MatchResult } from "@/constants/types";
import { Tags } from "./tags";
import { Ring } from "./ring";

const TAG_COLORS = {
  match: {
    bg: "var(--color-match-bg)",
    border: "var(--color-match-border)",
    text: "var(--color-match-text)",
  },
  miss: {
    bg: "var(--color-miss-bg)",
    border: "var(--color-border)",
    text: "var(--color-miss-text)",
  },
  bonus: {
    bg: "var(--color-bonus-bg)",
    border: "var(--color-bonus-border)",
    text: "var(--color-bonus-text)",
  },
};

interface MatchSectionProps {
  t: Translation;
  matchResult: MatchResult;
}

export function MatchSection({ t, matchResult }: MatchSectionProps) {
  return (
    <>
      <div className="mb-5">
        <Ring pct={matchResult.pct} t={t} />
        <p className="text-xs mt-2 text-[var(--color-text-dim)]">
          {matchResult.matched.length} /{" "}
          {matchResult.matched.length + matchResult.missing.length} {t.skills}
        </p>
      </div>

      {matchResult.matched.length > 0 && (
        <div>
          <h4 className="text-xs mb-2 text-[var(--color-text-dim)]">
            {t.have} ({matchResult.matched.length})
          </h4>
          <Tags items={matchResult.matched} style={TAG_COLORS.match} />
        </div>
      )}

      {matchResult.missing.length > 0 && (
        <div className="mt-4">
          <h4 className="text-xs mb-2 text-[var(--color-text-dim)]">
            {t.need} ({matchResult.missing.length})
          </h4>
          <Tags items={matchResult.missing} style={TAG_COLORS.miss} />
        </div>
      )}

      {matchResult.extra.length > 0 && (
        <div className="mt-4">
          <h4 className="text-xs mb-2 text-[var(--color-text-dim)]">
            {t.bonus} ({matchResult.extra.length})
          </h4>
          <Tags items={matchResult.extra} style={TAG_COLORS.bonus} />
        </div>
      )}
    </>
  );
}
