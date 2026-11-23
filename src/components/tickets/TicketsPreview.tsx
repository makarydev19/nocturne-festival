import { activePhase, tiers, ticketsCopy } from "@/content/tickets";
import { Button } from "../ui/Button";
import { SectionHeader } from "../ui/SectionHeader";
import { TicketTiers } from "./TicketTiers";

/** Home tickets preview (§3.6). Hook: data-tickets-section (also hides the mobile sticky bar). */
export function TicketsPreview() {
  return (
    <section id="tickets" aria-labelledby="tickets-title" data-tickets-section="" className="section-y">
      <SectionHeader id="tickets-title" index={ticketsCopy.index} label={ticketsCopy.label} title={ticketsCopy.title} intro={ticketsCopy.intro} />
      <div className="container-site mt-10 flex flex-col gap-8 lg:mt-14">
        <p className="font-label flex items-center gap-2 text-lime">
          <span className="live-dot" aria-hidden="true" />
          {ticketsCopy.phaseLine}
        </p>
        <TicketTiers tiers={tiers} phase={activePhase} />
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[60ch] text-small text-mute">{ticketsCopy.footnote}</p>
          <Button href="/tickets#compare" variant="text">
            {ticketsCopy.compareLink}
          </Button>
        </div>
      </div>
    </section>
  );
}
