export interface MarqueeRow {
  items: string[];
  outline?: boolean;
  direction: 1 | -1;
  speed: number;
}

export const marqueeRows: MarqueeRow[] = [
  { items: ["HALCYON DREAD", "ISOLDE KRAY", "VELVET MACHINERY", "NULL CHOIR", "OBLIQUE SAINT", "DUSKWERK"], direction: -1, speed: 70 },
  { items: ["72 HOURS", "4 STAGES", "42 ARTISTS", "1 POWER STATION", "NO SLEEP"], outline: true, direction: 1, speed: 55 },
];

export const marqueeSr = "Featuring Halcyon Dread, Isolde Kray, Velvet Machinery, Null Choir, Oblique Saint and Duskwerk.";
