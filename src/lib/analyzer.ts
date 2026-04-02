import {
  KEYWORDS,
  MATCH_CATEGORIES,
  GLOBAL_PATTERNS,
} from "@/constants/keywords";
import type {
  CategoryKey,
  DetectionResult,
  MatchResult,
  Segment,
} from "@/constants/types";

/** Scan text for all known keywords, grouped by category */
export function detect(text: string): DetectionResult {
  const result = Object.fromEntries(
    Object.keys(KEYWORDS).map((k) => [k, [] as string[]]),
  ) as DetectionResult;

  for (const [cat, entries] of Object.entries(KEYWORDS)) {
    for (const [name, pattern] of entries) {
      if (pattern.test(text) && !result[cat as CategoryKey]!.includes(name)) {
        result[cat as CategoryKey]!.push(name);
      }
    }
  }
  return result;
}

/** Compare job requirements against CV skills */
export function match(
  jobDetection: DetectionResult,
  cvDetection: DetectionResult,
): MatchResult {
  const jobSkills = MATCH_CATEGORIES.flatMap((c) => jobDetection[c] ?? []);
  const userSkills = new Set(
    MATCH_CATEGORIES.flatMap((c) => cvDetection[c] ?? []),
  );

  const matched = jobSkills.filter((s) => userSkills.has(s));
  const missing = jobSkills.filter((s) => !userSkills.has(s));
  const extra = [...userSkills].filter((s) => !jobSkills.includes(s));
  const pct =
    jobSkills.length > 0
      ? Math.round((matched.length / jobSkills.length) * 100)
      : 0;

  return { matched, missing, extra, pct };
}

/** Break text into segments, marking keyword matches */
export function segment(text: string): Segment[] {
  const matches: Array<{
    s: number;
    e: number;
    t: string;
    n: string;
  }> = [];

  for (const { name, rx } of GLOBAL_PATTERNS) {
    rx.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rx.exec(text)) !== null) {
      matches.push({
        s: m.index,
        e: m.index + m[0].length,
        t: m[0],
        n: name,
      });
    }
  }

  matches.sort((a, b) => a.s - b.s);

  // Remove overlapping matches
  const unique: typeof matches = [];
  for (const m of matches) {
    if (!unique.some((x) => m.s < x.e && m.e > x.s)) {
      unique.push(m);
    }
  }

  const segments: Segment[] = [];
  let cursor = 0;

  for (const m of unique) {
    if (cursor < m.s) {
      segments.push({
        text: text.slice(cursor, m.s),
        highlighted: false,
        keyword: null,
      });
    }
    segments.push({ text: m.t, highlighted: true, keyword: m.n });
    cursor = m.e;
  }

  if (cursor < text.length) {
    segments.push({
      text: text.slice(cursor),
      highlighted: false,
      keyword: null,
    });
  }

  return segments;
}
