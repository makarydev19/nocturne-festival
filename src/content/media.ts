/**
 * Single media config. Every visual on the site renders a generated SVG/canvas
 * fallback unless `src` is set here. Swapping a visual is a one-line change.
 */
export interface MediaEntry {
  src?: string;
  alt: string;
}

export const media = {
  heroField: { src: undefined, alt: "Signal lines rippling across the dark" },
  stageMap: { src: undefined, alt: "Site plan of Kessler Works" },
  experienceSound: { src: undefined, alt: "Waveform of a sound system" },
  experienceLight: { src: undefined, alt: "Laser beams fanning across the turbine hall" },
  experienceNight: { src: undefined, alt: "Crowd lights and a crossed-out phone" },
  experienceDawn: { src: undefined, alt: "Sun rising behind the chimney in coloured bands" },
  /** keyed by artist id; leave empty to use generative posters */
  posters: {} as Record<string, MediaEntry | undefined>,
} satisfies Record<string, MediaEntry | Record<string, MediaEntry | undefined>>;
