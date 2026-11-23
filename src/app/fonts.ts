import { Big_Shoulders, JetBrains_Mono, Space_Grotesk } from "next/font/google";

/**
 * "Big Shoulders Display" now ships on Google Fonts as the variable "Big Shoulders" family with an
 * optical-size axis. Loading it variable + opsz gives the Display cut automatically at large sizes.
 */
export const display = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
  display: "swap",
  variable: "--font-bsd",
});

export const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-sg",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jbm",
});

export const fontVariables = `${display.variable} ${body.variable} ${mono.variable}`;
