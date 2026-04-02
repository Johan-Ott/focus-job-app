export type CategoryKey =
  | "technical"
  | "softSkills"
  | "languages"
  | "education"
  | "experience"
  | "workType"
  | "benefits"
  | "domain";

export type KeywordEntry = [name: string, pattern: RegExp];

export type KeywordMap = Record<CategoryKey, KeywordEntry[]>;

export type DetectionResult = Record<CategoryKey, string[]>;

export interface MatchResult {
  matched: string[];
  missing: string[];
  extra: string[];
  pct: number;
}

export interface Segment {
  text: string;
  highlighted: boolean;
  keyword: string | null;
}

export type Locale = "en" | "sv";

export interface Translation {
  title: string;
  sub: string;
  job: string;
  jobPh: string;
  addCv: string;
  hideCv: string;
  cv: string;
  cvPh: string;
  analyze: string;
  results: string;
  back: string;
  details: string;
  matchLabel: string;
  skills: string;
  have: string;
  need: string;
  bonus: string;
  strong: string;
  partial: string;
  low: string;
  empty: string;
  tip: string;
  detected: string;
  noMatch: string;
  categories: Record<CategoryKey, string>;
}
