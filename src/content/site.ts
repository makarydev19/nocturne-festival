import type { NavLink } from "./types";

export const site = {
  name: "NOCTURNE",
  edition: "27",
  metaLine: "06—08.08.27 · KESSLER WORKS · RHV",
  dateLine: "06—08 AUGUST 2027",
  venueLine: "KESSLER WORKS — ROTTERHAVEN — 51.9137° N, 4.4718° E",
  eyebrow: "Edition 07 · Three nights · One power station",
  lead: "Forty-two artists. Four stages. Seventy-two hours of sound inside a dead power station brought back to life after dark.",
  countdownTarget: "2027-08-06T18:00:00+02:00",
  countdownLabel: "Doors open in",
  countdownSr: "Doors open 6 August 2027 at 18:00.",
  scrollHint: "Scroll — it gets louder",
  h1Suffix: " — electronic music festival, 6 to 8 August 2027, Kessler Works",
  fromPrice: 89,
  toast: "Checkout opens in the real world. This one's a demo.",
};

export const primaryNav: NavLink[] = [
  { label: "Lineup", href: "/lineup" },
  { label: "Stages", href: "/#stages" },
  { label: "Experience", href: "/#experience" },
  { label: "FAQ", href: "/#faq" },
];

export const menuNav: NavLink[] = [
  { label: "LINEUP", href: "/lineup" },
  { label: "STAGES", href: "/#stages" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "TICKETS", href: "/tickets" },
  { label: "FAQ", href: "/#faq" },
];

export const footer = {
  bigLine: "SEE YOU AFTER DARK.",
  newsletter: {
    heading: "Get set times first",
    label: "Email address",
    placeholder: "you@email.com",
    button: "Notify me",
    success: "You're on the list. Check your inbox at night.",
    error: "That email looks incomplete. Try name@domain.com.",
  },
  columns: [
    {
      title: "Festival",
      links: [
        { label: "Lineup", href: "/lineup" },
        { label: "Stages", href: "/#stages" },
        { label: "Experience", href: "/#experience" },
        { label: "Tickets", href: "/tickets" },
      ],
    },
    {
      title: "Info",
      links: [
        { label: "FAQ", href: "/#faq" },
        { label: "Getting there", href: "/#faq" },
        { label: "Accessibility", href: "/#faq" },
        { label: "Safer spaces", href: "/#faq" },
      ],
    },
    {
      title: "Follow",
      links: [
        { label: "Instagram", href: "#" },
        { label: "SoundCloud", href: "#" },
        { label: "Telegram", href: "#" },
        { label: "Bandcamp", href: "#" },
      ],
    },
  ],
  legal: "© 2027 NOCTURNE Events B.V. — A fictional festival for a portfolio piece.",
  legalLinks: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
  backToTop: "Back to top ↑",
};

export const dayLabels = {
  fri: { short: "FRI", date: "06.08", tab: "Fri 06.08", long: "Friday" },
  sat: { short: "SAT", date: "07.08", tab: "Sat 07.08", long: "Saturday" },
  sun: { short: "SUN", date: "08.08", tab: "Sun 08.08", long: "Sunday" },
} as const;
