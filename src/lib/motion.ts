/** Motion tokens mirrored from globals.css (§2.6). Used by the animation layer. */
export const ease = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  outQuart: [0.25, 1, 0.5, 1] as const,
  inOutQuint: [0.83, 0, 0.17, 1] as const,
  inQuart: [0.5, 0, 0.75, 0] as const,
};

export const dur = { instant: 0.09, fast: 0.2, base: 0.4, slow: 0.8, epic: 1.2 };

export const stagger = { xs: 0.03, sm: 0.06, md: 0.12 };

export const springSnappy = { type: "spring", stiffness: 400, damping: 32, mass: 0.6 } as const;
export const springSoft = { type: "spring", stiffness: 160, damping: 22 } as const;
