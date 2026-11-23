import type { Metadata, Viewport } from "next";
import { MotionRoot } from "@/animations/MotionRoot";
import { CursorDot } from "@/components/chrome/CursorDot";
import { GrainOverlay } from "@/components/chrome/GrainOverlay";
import { RouteTransition } from "@/components/chrome/RouteTransition";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SkipLink } from "@/components/chrome/SkipLink";
import { StickyTicketBar } from "@/components/chrome/StickyTicketBar";
import { ToastProvider } from "@/components/ui/Toast";
import { site } from "@/content/site";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nocturne.example"),
  title: {
    default: "NOCTURNE 27 — 06—08 August 2027 · Kessler Works",
    template: "%s — NOCTURNE 27",
  },
  description: "Three nights inside a decommissioned power station. 42 artists, 4 stages, 72 hours. 6–8 August 2027, Kessler Works, Rotterhaven.",
};

export const viewport: Viewport = {
  themeColor: "#07070A",
  colorScheme: "dark",
};

/**
 * Runs before paint: marks JS-capable browsers (`.js-motion`) so the animation layer can scope
 * initial hidden states, and restores the persisted "Pause motion" preference (`.reduced`).
 * Failsafe: if the motion layer has not booted (`.motion-booted`) within 4s (JS failed / blocked),
 * `.js-motion` is removed so no pre-hidden content can stay invisible.
 */
const preflight = `(function(){var d=document.documentElement;d.classList.add('js-motion');try{if(localStorage.getItem('nocturne:reduced-motion')==='1')d.classList.add('reduced')}catch(e){}setTimeout(function(){if(!d.classList.contains('motion-booted'))d.classList.remove('js-motion')},4000)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning id="top">
      <head>
        <script dangerouslySetInnerHTML={{ __html: preflight }} />
      </head>
      <body>
        <ToastProvider>
          <RouteTransition>
            <SkipLink />
            <SiteHeader />
            <main id="main" className="overflow-x-clip" tabIndex={-1}>
              {children}
            </main>
            <SiteFooter />
            <StickyTicketBar fromPrice={site.fromPrice} />
            <GrainOverlay />
            <CursorDot />
            <MotionRoot />
          </RouteTransition>
        </ToastProvider>
      </body>
    </html>
  );
}
