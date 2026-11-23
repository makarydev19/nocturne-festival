import type { FaqItem } from "./types";

export const faqCopy = { index: "05", label: "FAQ", title: "BEFORE YOU ASK" };

export const faqItems: FaqItem[] = [
  { q: "Is there an age limit?", a: "Yes. NOCTURNE is 18+. Bring a valid photo ID. Digital IDs are accepted." },
  { q: "Can I re-enter the venue?", a: "Weekend and higher passes allow re-entry until 02:00 each night. Night Passes are single entry." },
  { q: "How do I get there?", a: "Kessler Works is a 12-minute walk from Rotterhaven Centraal. Night trams run every 10 minutes until 07:00 on all three nights." },
  { q: "Is the event cashless?", a: "Fully. Pay by card or phone at every bar. Top-ups are not required." },
  { q: "Are there strobes?", a: "Yes, on Turbine Hall and Cooling Tower. The Vault and the Yard are strobe-free. Ask any steward for a quiet room pass." },
  { q: "Can I resell my ticket?", a: "Only through the official NOCTURNE resale page, at face value. Names can be changed free until 1 August 2027." },
  { q: "What about accessibility?", a: "Every stage has a raised viewing deck, step-free routes and accessible toilets. Companion tickets are free; email access@nocturne.example." },
];

export const ticketFaqItems: FaqItem[] = [faqItems[0], faqItems[1], faqItems[5]];
