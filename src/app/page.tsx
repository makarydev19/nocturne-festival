import { ExperiencePinned } from "@/components/experience/ExperiencePinned";
import { Faq } from "@/components/faq/Faq";
import { Hero } from "@/components/hero/Hero";
import { LineupPreview } from "@/components/lineup/LineupPreview";
import { VelocityMarquee } from "@/components/marquee/VelocityMarquee";
import { StagesSection } from "@/components/stages/StagesSection";
import { TicketsPreview } from "@/components/tickets/TicketsPreview";
import { experiencePanels } from "@/content/experience";
import { faqCopy, faqItems } from "@/content/faq";
import { marqueeRows } from "@/content/marquee";
import { PageReady } from "@/animations/PageReady";

export default function Home() {
  return (
    <>
      <Hero />
      <VelocityMarquee rows={marqueeRows} />
      <LineupPreview />
      <StagesSection />
      <ExperiencePinned panels={experiencePanels} />
      <TicketsPreview />
      <Faq items={faqItems} title={faqCopy.title} index={faqCopy.index} label={faqCopy.label} />
      <PageReady />
    </>
  );
}
