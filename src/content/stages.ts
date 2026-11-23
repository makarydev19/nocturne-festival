import type { Stage, StageId } from "./types";

export const stages: Stage[] = [
  { id: "TH", code: "S1", name: "TURBINE HALL", capacity: 9000, hours: "20:00—06:00", description: "The main event. A 40-metre roof, a wall of sub-bass and the biggest names after midnight." },
  { id: "VA", code: "S2", name: "THE VAULT", capacity: 1800, hours: "22:00—10:00", description: "Below ground, below sea level. Hard, fast and strobe-free techno in the old coal bunker." },
  { id: "CT", code: "S3", name: "COOLING TOWER", capacity: 1200, hours: "18:00—04:00", description: "A 360° sound system under a hollow concrete sky. Ambient, live sets and experiments." },
  { id: "YA", code: "S4", name: "THE YARD", capacity: 4500, hours: "16:00—07:00", description: "Open air, steel and sunrise. House and disco from late afternoon to first light." },
];

export const stageById = Object.fromEntries(stages.map((s) => [s.id, s])) as Record<StageId, Stage>;

export const stagesCopy = {
  index: "02",
  label: "Stages",
  title: "FOUR ROOMS. NO DAYLIGHT.",
  intro: "Kessler Works ran on coal for ninety years. Now it runs on low end. Find your room.",
  mapCaption: "SITE PLAN — NOT TO SCALE — ENTRY VIA GATE B, HAVENSTRAAT",
};

export const formatCapacity = (n: number) => `Cap. ${n.toLocaleString("en-US")}`;
