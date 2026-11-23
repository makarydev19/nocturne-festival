import { footer } from "@/content/site";
import { NewsletterForm } from "../forms/NewsletterForm";
import { PauseMotionToggle } from "./PauseMotionToggle";
import { TransitionLink } from "./TransitionLink";

const WORDMARK = "NOCTURNE";

/**
 * Global footer (§3.9).
 * Hooks: `data-footer-line` (lines reveal), `data-footer-wordmark` + `[data-char]` (scrub rise + lime sweep, §5.8).
 */
export function SiteFooter() {
  return (
    <footer data-site-footer="" className="relative overflow-hidden border-t border-line bg-void pt-[var(--space-9)]">
      <div className="grid-site gap-y-12">
        <p
          data-reveal="lines"
          data-footer-line=""
          className="col-span-full font-display text-d2 font-black uppercase lg:col-span-7"
        >
          {footer.bigLine}
        </p>
        <div className="col-span-full md:col-span-6 lg:col-span-5 lg:col-start-8">
          <NewsletterForm />
        </div>

        <nav aria-label="Footer" className="col-span-full grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:col-span-6">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-label mb-4 text-mute">{col.title}</h2>
              <ul className="flex flex-col">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("/") ? (
                      <TransitionLink href={l.href} className="inline-flex min-h-11 items-center text-body text-bone transition-colors duration-200 hover:text-lime">
                        {l.label}
                      </TransitionLink>
                    ) : (
                      <a href={l.href} className="inline-flex min-h-11 items-center text-body text-bone transition-colors duration-200 hover:text-lime">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="col-span-full flex items-end lg:col-span-6 lg:justify-end">
          <a href="#top" className="font-label inline-flex min-h-11 items-center text-bone transition-colors duration-200 hover:text-lime">
            {footer.backToTop}
          </a>
        </div>
      </div>

      <div aria-hidden="true" data-footer-wordmark-wrap="" className="relative mt-[var(--space-9)] select-none">
        <p
          data-footer-wordmark=""
          className="text-outline text-center font-display text-mega font-black whitespace-nowrap uppercase"
          style={{ marginBottom: "-0.18em" }}
        >
          {WORDMARK.split("").map((c, i) => (
            <span key={i} data-char="" className="inline-block">
              {c}
            </span>
          ))}
        </p>
        {/* Lime fill sweep (§5.8): clipped away until the animation layer scrubs it in. */}
        <p
          data-footer-wordmark-fill=""
          className="absolute inset-x-0 top-0 text-center font-display text-mega font-black whitespace-nowrap text-lime uppercase [-webkit-text-stroke:1.5px_var(--color-lime)]"
          style={{ clipPath: "inset(0% 100% 0% 0%)" }}
        >
          {WORDMARK.split("").map((c, i) => (
            <span key={i} data-char="" className="inline-block">
              {c}
            </span>
          ))}
        </p>
      </div>

      <div className="relative border-t border-line bg-void">
        <div className="container-site flex flex-col gap-2 py-5 md:flex-row md:items-center md:justify-between">
          <p className="font-label text-mute">{footer.legal}</p>
          <div className="flex flex-wrap items-center gap-x-6">
            {footer.legalLinks.map((l) => (
              <a key={l.label} href={l.href} className="font-label inline-flex min-h-11 items-center text-mute transition-colors duration-200 hover:text-lime">
                {l.label}
              </a>
            ))}
            <PauseMotionToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
