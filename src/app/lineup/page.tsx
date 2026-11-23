import type { Metadata } from "next";
import { LineupBrowser } from "@/components/lineup/LineupBrowser";
import { Button } from "@/components/ui/Button";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { artists, lineupCopy } from "@/content/artists";
import { PageReady } from "@/animations/PageReady";

export const metadata: Metadata = {
  title: "Lineup",
  description: lineupCopy.pageSub,
};

export default function LineupPage() {
  return (
    <>
      <section aria-labelledby="lineup-page-title" data-page-header="" className="relative pt-[calc(var(--header-h)+64px)] pb-12 lg:pt-[180px] lg:pb-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "var(--grad-haze)" }} />
        <div className="grid-site gap-y-6">
          <ScrambleText
            as="h1"
            id="lineup-page-title"
            text={lineupCopy.pageTitle}
            trigger="load"
            tabIndex={-1}
            className="col-span-full font-display text-d1 font-black whitespace-nowrap uppercase outline-offset-8 lg:text-mega"
          />
          <p data-reveal="lines" className="col-span-full max-w-[60ch] text-lead text-bone/90 md:col-span-5">
            {lineupCopy.pageSub}
          </p>
        </div>
      </section>
      <section aria-label="Full lineup" className="container-site pb-[var(--section-y)]">
        <LineupBrowser artists={artists} />
        <div className="mt-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[60ch] text-small text-mute">{lineupCopy.note}</p>
          <Button href="/tickets" variant="primary" size="lg">
            Get tickets
          </Button>
        </div>
      </section>
      <PageReady />
    </>
  );
}
