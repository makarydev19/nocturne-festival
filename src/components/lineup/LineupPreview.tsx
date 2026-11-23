import { artists, lineupCopy } from "@/content/artists";
import { Button } from "../ui/Button";
import { SectionHeader } from "../ui/SectionHeader";
import { LineupList } from "./LineupList";

/** Home lineup preview (§3.3): first 10 by order, headliners first. */
export function LineupPreview() {
  return (
    <section id="lineup" aria-labelledby="lineup-title" data-lineup-section="" className="section-y">
      <SectionHeader id="lineup-title" index={lineupCopy.index} label={lineupCopy.label} title={lineupCopy.title} intro={lineupCopy.intro} />
      <div className="container-site mt-12 lg:mt-16">
        <LineupList artists={artists} limit={10} />
        <div className="mt-8">
          <Button href="/lineup" variant="text">
            {lineupCopy.fullLink}
          </Button>
        </div>
      </div>
    </section>
  );
}
