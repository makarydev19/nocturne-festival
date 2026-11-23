import { Button } from "@/components/ui/Button";
import { PageReady } from "@/animations/PageReady";

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="grid-site min-h-[80svh] content-center gap-y-8 pt-[var(--header-h)]">
      <p className="font-label col-span-full text-mute">Error 404</p>
      <h1 id="nf-title" tabIndex={-1} className="col-span-full font-display text-d1 font-black uppercase">
        LOST IN THE DARK
      </h1>
      <div className="col-span-full">
        <Button href="/" variant="primary" size="lg">
          Back to the floor
        </Button>
      </div>
      <PageReady />
    </section>
  );
}
