import type { CompareRow, Phase, Tier } from "./types";

export const tiers: Tier[] = [
  {
    id: "night",
    name: "Night Pass",
    price: 89,
    nextPrice: 109,
    tagline: "One night. Your pick.",
    includes: ["Entry 1 night (choose Fri/Sat/Sun)", "All 4 stages", "Single entry"],
    featured: false,
    status: "available",
    cta: "Get Night Pass",
  },
  {
    id: "weekend",
    name: "Weekend",
    price: 189,
    nextPrice: 229,
    tagline: "All three nights. The way it's meant.",
    includes: ["Entry all 3 nights", "All 4 stages", "Re-entry until 02:00", "Free night tram"],
    featured: true,
    status: "selling-fast",
    tag: "Most picked",
    cta: "Get Weekend",
  },
  {
    id: "weekend-plus",
    name: "Weekend+",
    price: 259,
    nextPrice: 299,
    tagline: "Plus the hours after.",
    includes: ["Everything in Weekend", "Sunday Afterhours at The Vault (06:00–14:00)", "Fast lane Gate B", "Locker for 3 nights"],
    featured: false,
    status: "available",
    cta: "Get Weekend+",
  },
  {
    id: "nocturnal",
    name: "Nocturnal",
    price: 420,
    nextPrice: 480,
    tagline: "The view from the gantry.",
    includes: ["Everything in Weekend+", "Turbine Hall gantry deck", "Private bar & toilets", "Festival tee + poster set"],
    featured: false,
    status: "limited",
    tag: "120 left",
    cta: "Get Nocturnal",
  },
];

export const phases: Phase[] = [
  { id: 1, label: "PHASE 1 — SOLD OUT", status: "sold-out" },
  { id: 2, label: "PHASE 2 — 68% SOLD", status: "active", sold: 68 },
  { id: 3, label: "PHASE 3 — FROM €109 / €229 / €299 / €480", status: "upcoming" },
];

export const activePhase = phases[1];

const all = { night: true, weekend: true, "weekend-plus": true, nocturnal: true };
const from = (start: number) =>
  Object.fromEntries(tiers.map((t, i) => [t.id, i >= start])) as Record<string, boolean>;

export const compareRows: CompareRow[] = [
  { label: "All 4 stages", values: all },
  { label: "Nights included", values: { night: "1", weekend: "3", "weekend-plus": "3", nocturnal: "3" } },
  { label: "Re-entry until 02:00", values: from(1) },
  { label: "Free night tram", values: from(1) },
  { label: "Sunday Afterhours", values: from(2) },
  { label: "Fast lane Gate B", values: from(2) },
  { label: "Locker", values: from(2) },
  { label: "Gantry deck", values: from(3) },
  { label: "Private bar", values: from(3) },
  { label: "Merch pack", values: from(3) },
];

export const ticketsCopy = {
  index: "04",
  label: "Tickets",
  title: "PICK YOUR NIGHT",
  intro: "Phase 2 pricing. Prices rise when the counter hits zero or the phase sells out, whichever comes first.",
  phaseLine: "PHASE 2 OF 3 — 68% SOLD",
  footnote: "All prices include fees and the €3 Rotterhaven night levy. Ages 18+, ID checked at the gate.",
  compareLink: "Compare all tickets →",
  pageTitle: "TICKETS",
  pageSub: "Phase 2 of 3. When it's gone, it's gone.",
  compareTitle: "WHAT'S IN THE BOX",
  goodToKnowTitle: "GOOD TO KNOW",
  goodToKnow: [
    { title: "Payment plans", body: "Split Weekend and higher into 3 payments, 0% interest, until 1 June 2027." },
    { title: "Groups", body: "Buy 6 Weekend passes, the 6th is on us. Applied automatically at checkout." },
    { title: "Refunds", body: "Full refund if the festival is cancelled. Otherwise, use official face-value resale." },
  ],
};
