export type Day = "fri" | "sat" | "sun";
export type StageId = "TH" | "VA" | "CT" | "YA";

export interface Artist {
  id: string;
  name: string;
  genre: string;
  day: Day;
  stage: StageId;
  time: string;
  tier: 1 | 2 | 3;
  seed: number;
}

export interface Stage {
  id: StageId;
  code: "S1" | "S2" | "S3" | "S4";
  name: string;
  capacity: number;
  hours: string;
  description: string;
}

export interface Tier {
  id: string;
  name: string;
  price: number;
  nextPrice: number;
  tagline: string;
  includes: string[];
  featured: boolean;
  status: "available" | "selling-fast" | "limited" | "sold-out";
  tag?: string;
  cta: string;
}

export interface Phase {
  id: 1 | 2 | 3;
  label: string;
  status: "sold-out" | "active" | "upcoming";
  sold?: number;
}

export interface ExperiencePanelData {
  id: "sound" | "light" | "night" | "dawn";
  index: string;
  title: string;
  body: string;
  meta: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CompareRow {
  label: string;
  /** keyed by tier id: true = included, false = not, string = custom value */
  values: Record<string, boolean | string>;
}

export interface NavLink {
  label: string;
  href: string;
}
