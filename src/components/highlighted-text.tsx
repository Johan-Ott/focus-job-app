import { useMemo } from "react";
import { segment } from "@/lib/analyzer";

interface HighlightedTextProps {
  text: string;
  title: string;
  matchedSet: Set<string>;
}

export function HighlightedText({
  text,
  title,
  matchedSet,
}: HighlightedTextProps) {
  const segments = useMemo(() => segment(text), [text]);

  return (
    <div className="rounded-lg p-4 border border-[var(--color-border)]">
      <h4 className="text-xs font-medium mb-3 text-[var(--color-text-muted)]">
        {title}
      </h4>
      <div className="text-sm leading-relaxed whitespace-pre-wrap break-words max-h-80 overflow-y-auto pr-1">
        {segments.map((seg, i) =>
          seg.highlighted ? (
            <mark
              key={i}
              className="px-1 py-0.5 rounded font-medium"
              style={{
                backgroundColor:
                  seg.keyword && matchedSet.has(seg.keyword)
                    ? "var(--color-match-bg)"
                    : "var(--color-hl-bg)",
                color:
                  seg.keyword && matchedSet.has(seg.keyword)
                    ? "var(--color-match-text)"
                    : "var(--color-hl-text)",
              }}
            >
              {seg.text}
            </mark>
          ) : (
            <span key={i}>{seg.text}</span>
          ),
        )}
      </div>
    </div>
  );
}
