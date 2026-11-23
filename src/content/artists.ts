import type { Artist, Day } from "./types";

/** Table order from DESIGN.md §3.10. Sorted by tier, then table # as `artists`. */
const raw: Artist[] = [
  { id: "halcyon-dread", name: "HALCYON DREAD", genre: "Industrial techno", day: "fri", stage: "TH", time: "01:30", tier: 1, seed: 1107 },
  { id: "isolde-kray", name: "ISOLDE KRAY", genre: "Hypnotic techno", day: "sat", stage: "TH", time: "02:00", tier: 1, seed: 2213 },
  { id: "velvet-machinery", name: "VELVET MACHINERY", genre: "Live electronics", day: "sun", stage: "TH", time: "00:30", tier: 1, seed: 3319 },
  { id: "null-choir", name: "NULL CHOIR", genre: "Ambient / choral", day: "fri", stage: "CT", time: "23:00", tier: 1, seed: 4421 },
  { id: "oblique-saint", name: "OBLIQUE SAINT", genre: "Breaks", day: "sat", stage: "VA", time: "03:00", tier: 1, seed: 5527 },
  { id: "duskwerk", name: "DUSKWERK", genre: "Deep house", day: "sun", stage: "YA", time: "05:40", tier: 1, seed: 6631 },
  { id: "ama-lumen", name: "Ama Lumen", genre: "Afro house", day: "fri", stage: "YA", time: "21:00", tier: 2, seed: 7741 },
  { id: "phantom-arcade", name: "PHANTOM ARCADE", genre: "Electro", day: "sat", stage: "TH", time: "23:30", tier: 2, seed: 8849 },
  { id: "teodor-vasque", name: "Teodor Vasque", genre: "Minimal", day: "sun", stage: "VA", time: "04:00", tier: 2, seed: 9953 },
  { id: "glasshouse-oracle", name: "GLASSHOUSE ORACLE", genre: "Downtempo", day: "fri", stage: "CT", time: "20:30", tier: 2, seed: 1061 },
  { id: "ruin-signal", name: "RUIN SIGNAL", genre: "Hard techno", day: "fri", stage: "VA", time: "02:30", tier: 2, seed: 1171 },
  { id: "okemi", name: "Okemi", genre: "Garage", day: "sat", stage: "YA", time: "19:00", tier: 2, seed: 1283 },
  { id: "hex-honey", name: "HEX & HONEY", genre: "Disco edits", day: "sat", stage: "YA", time: "22:00", tier: 2, seed: 1399 },
  { id: "low-orbit-club", name: "LOW ORBIT CLUB", genre: "Trance", day: "sun", stage: "TH", time: "22:30", tier: 2, seed: 1409 },
  { id: "mara-quell", name: "Mara Quell", genre: "Acid", day: "fri", stage: "VA", time: "00:00", tier: 2, seed: 1511 },
  { id: "static-bloom", name: "STATIC BLOOM", genre: "Shoegaze electronics", day: "sat", stage: "CT", time: "21:30", tier: 2, seed: 1627 },
  { id: "tundra-system", name: "TUNDRA SYSTEM", genre: "Dub techno", day: "sun", stage: "VA", time: "01:00", tier: 2, seed: 1733 },
  { id: "juno-marrow", name: "Juno Marrow", genre: "Leftfield house", day: "fri", stage: "TH", time: "22:00", tier: 2, seed: 1847 },
  { id: "cinder-pool", name: "CINDER POOL", genre: "Bass", day: "sat", stage: "VA", time: "00:30", tier: 2, seed: 1951 },
  { id: "ouroboros-fm", name: "OUROBOROS FM", genre: "Modular live", day: "sun", stage: "CT", time: "23:00", tier: 2, seed: 2063 },
  { id: "pale-kingdom", name: "PALE KINGDOM", genre: "Darkwave", day: "fri", stage: "TH", time: "20:00", tier: 3, seed: 2179 },
  { id: "riven-sato", name: "Riven Sato", genre: "Electro-funk", day: "sat", stage: "YA", time: "16:00", tier: 3, seed: 2281 },
  { id: "deepfield", name: "DEEPFIELD", genre: "Ambient techno", day: "sun", stage: "CT", time: "19:30", tier: 3, seed: 2393 },
  { id: "lux-fennimore", name: "Lux Fennimore", genre: "Balearic", day: "sun", stage: "YA", time: "17:00", tier: 3, seed: 2411 },
  { id: "afterhours-union", name: "AFTERHOURS UNION", genre: "Hard groove", day: "sat", stage: "VA", time: "06:00", tier: 3, seed: 2521 },
  { id: "kestrel-moan", name: "Kestrel Moan", genre: "Experimental", day: "fri", stage: "CT", time: "18:30", tier: 3, seed: 2633 },
  { id: "sodium-lake", name: "SODIUM LAKE", genre: "Progressive", day: "sat", stage: "TH", time: "21:00", tier: 3, seed: 2749 },
  { id: "ines-varro", name: "Ines Varro", genre: "Italo", day: "fri", stage: "YA", time: "17:30", tier: 3, seed: 2851 },
  { id: "gravel-saints", name: "GRAVEL SAINTS", genre: "Jungle", day: "sun", stage: "VA", time: "23:00", tier: 3, seed: 2963 },
  { id: "bodhi-clare", name: "Bodhi Clare", genre: "Microhouse", day: "sat", stage: "YA", time: "13:30", tier: 3, seed: 3067 },
  { id: "neon-psalm", name: "NEON PSALM", genre: "Synthpop live", day: "fri", stage: "TH", time: "19:00", tier: 3, seed: 3181 },
  { id: "wren-halloway", name: "Wren Halloway", genre: "Dub", day: "sun", stage: "YA", time: "15:00", tier: 3, seed: 3299 },
  { id: "echo-cartel", name: "ECHO CARTEL", genre: "UK bass", day: "sat", stage: "VA", time: "22:00", tier: 3, seed: 3301 },
  { id: "saba-ilhan", name: "Saba Ilhan", genre: "Melodic techno", day: "fri", stage: "VA", time: "22:00", tier: 3, seed: 3413 },
  { id: "mirror-tender", name: "MIRROR TENDER", genre: "Lo-fi house", day: "sun", stage: "YA", time: "13:00", tier: 3, seed: 3527 },
  { id: "coda-reyne", name: "Coda Reyne", genre: "Drone", day: "sat", stage: "CT", time: "19:00", tier: 3, seed: 3631 },
  { id: "feral-archive", name: "FERAL ARCHIVE", genre: "Footwork", day: "sun", stage: "TH", time: "20:30", tier: 3, seed: 3739 },
  { id: "otto-sundqvist", name: "Otto Sundqvist", genre: "Deep techno", day: "fri", stage: "VA", time: "04:30", tier: 3, seed: 3851 },
  { id: "silk-terminal", name: "SILK TERMINAL", genre: "EBM", day: "sat", stage: "TH", time: "19:30", tier: 3, seed: 3967 },
  { id: "noor-achter", name: "Noor Achter", genre: "Ambient", day: "sun", stage: "CT", time: "02:00", tier: 3, seed: 4073 },
  { id: "late-bloomers", name: "LATE BLOOMERS", genre: "B2B all night", day: "sun", stage: "VA", time: "06:00", tier: 3, seed: 4177 },
  { id: "vesper-ilk", name: "Vesper Ilk", genre: "Minimal wave", day: "sat", stage: "CT", time: "23:30", tier: 3, seed: 4283 },
];

export const artists: Artist[] = raw
  .map((a, i) => ({ a, i }))
  .sort((x, y) => x.a.tier - y.a.tier || x.i - y.i)
  .map(({ a }) => a);

export const countByDay = (list: Artist[]): Record<Day | "all", number> => ({
  all: list.length,
  fri: list.filter((a) => a.day === "fri").length,
  sat: list.filter((a) => a.day === "sat").length,
  sun: list.filter((a) => a.day === "sun").length,
});

export const lineupCopy = {
  index: "01",
  label: "Lineup",
  title: "WHO'S PLAYING",
  intro: "From cathedral techno to dawn-lit ambient. The full bill, A to Z, across three nights.",
  fullLink: "Full lineup — 42 artists →",
  pageTitle: "LINEUP",
  pageSub: "42 artists. Three nights. Set times drop on 1 July 2027.",
  note: "Lineup subject to change. Headliners in caps on the poster, not in life.",
};
