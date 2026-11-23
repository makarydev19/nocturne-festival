import type { Metadata } from "next";
import { Faq } from "@/components/faq/Faq";
import { CompareTable } from "@/components/tickets/CompareTable";
import { PhaseMeter } from "@/components/tickets/PhaseMeter";
import { TicketTiers } from "@/components/tickets/TicketTiers";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { faqCopy, ticketFaqItems } from "@/content/faq";
import { activePhase, compareRows, phases, tiers, ticketsCopy } from "@/content/tickets";
import { PageReady } from "@/animations/PageReady";

export const metadata: Metadata = {
  title: "Tickets",
  description: ticketsCopy.pageSub,
};

export default function TicketsPage() {
  return (
    <>
      <section aria-labelledby="tickets-page-title" data-page-header="" className="relative pt-[calc(var(--header-h)+64px)] pb-12 lg:pt-[180px] lg:pb-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "var(--grad-haze)" }} />
        <div className="grid-site gap-y-6">
          <ScrambleText
            as="h1"
            id="tickets-page-title"
            text={ticketsCopy.pageTitle}
            trigger="load"
            tabIndex={-1}
            className="col-span-full font-display text-d1 font-black whitespace-nowrap uppercase outline-offset-8 lg:text-mega"
          />
          <p data-reveal="lines" className="col-span-full max-w-[60ch] text-lead text-bone/90 md:col-span-5">
            {ticketsCopy.pageSub}
          </p>
        </div>
      </section>

      <section aria-label="Ticket tiers" data-tickets-section="" className="container-site flex flex-col gap-10 pb-[var(--section-y)]">
        <PhaseMeter phases={phases} />
        <TicketTiers tiers={tiers} phase={activePhase} />
        <p className="max-w-[60ch] text-small text-mute">{ticketsCopy.footnote}</p>
      </section>

      <section id="compare" aria-labelledby="compare-title" className="container-site scroll-mt-24 pb-[var(--section-y)]">
        <ScrambleText as="h2" id="compare-title" text={ticketsCopy.compareTitle} className="mb-10 block font-display text-d1 font-black uppercase lg:mb-14" />
        <CompareTable tiers={tiers} rows={compareRows} />
      </section>

      <section aria-labelledby="gtk-title" className="container-site pb-[var(--section-y)]">
        <ScrambleText as="h2" id="gtk-title" text={ticketsCopy.goodToKnowTitle} className="mb-10 block font-display text-d2 font-black uppercase lg:mb-14" />
        <ul data-reveal="stagger" className="grid grid-cols-1 gap-[var(--gutter)] md:grid-cols-3">
          {ticketsCopy.goodToKnow.map((b) => (
            <li key={b.title} className="flex flex-col gap-3 border-t border-line pt-6">
              <h3 className="font-display text-h3 font-extrabold uppercase">{b.title}</h3>
              <p className="max-w-[40ch] text-body text-mute">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={ticketFaqItems} title={faqCopy.title} index="02" label={faqCopy.label} id="tickets-faq" />
      <PageReady />
    </>
  );
}
