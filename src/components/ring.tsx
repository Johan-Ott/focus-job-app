import type { Translation } from "@/constants/types";

interface RingProps {
  pct: number;
  t: Translation;
}

export function Ring({ pct, t }: RingProps) {
  const r = 15.5;
  const circ = 2 * Math.PI * r;
  const label = pct >= 75 ? t.strong : pct >= 40 ? t.partial : t.low;

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-14 h-14 shrink-0">
        <svg
          viewBox="0 0 36 36"
          className="w-full h-full -rotate-90"
        >
          <circle
            cx="18" cy="18" r={r}
            fill="none"
            className="stroke-[var(--color-border)]"
            strokeWidth="3"
          />
          <circle
            cx="18" cy="18" r={r}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - pct / 100)}
            className={
              pct >= 75
                ? "stroke-[var(--color-match-text)]"
                : pct >= 40
                  ? "stroke-[var(--color-text)]"
                  : "stroke-[var(--color-miss-text)]"
            }
            style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
          />
        </svg>
        <span
          className={`absolute inset-0 flex items-center justify-center text-xs font-semibold ${
            pct >= 75
              ? "text-[var(--color-match-text)]"
              : pct >= 40
                ? "text-[var(--color-text)]"
                : "text-[var(--color-miss-text)]"
          }`}
        >
          {pct}%
        </span>
      </div>
      <span
        className={`text-xs font-medium ${
          pct >= 75
            ? "text-[var(--color-match-text)]"
            : pct >= 40
              ? "text-[var(--color-text)]"
              : "text-[var(--color-miss-text)]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
