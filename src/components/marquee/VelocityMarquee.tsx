import { MarqueeMotion } from "@/animations/MarqueeMotion";
import type { MarqueeRow } from "@/content/marquee";
import { marqueeSr } from "@/content/marquee";
import { Icon } from "../ui/Icon";

interface VelocityMarqueeProps {
  rows: MarqueeRow[];
}

/**
 * Velocity marquee (§3.2). Static build: rows rendered with content duplicated 2×.
 * Hooks: data-marquee (section), data-marquee-band (rotated band), data-marquee-row (track to translate,
 * with data-direction / data-speed), data-marquee-copy (each duplicate), data-marquee-item.
 */
export function VelocityMarquee({ rows }: VelocityMarqueeProps) {
  return (
    <section data-marquee="" className="relative py-[var(--space-9)]">
      <MarqueeMotion />
      <p className="sr-only">{marqueeSr}</p>
      <div aria-hidden="true" className="relative w-full overflow-hidden py-[3vw]">
        <div className="flex flex-col gap-2">
          {rows.map((row, r) => (
            <div
              key={r}
              data-marquee-band=""
              className="w-[110vw]"
              style={{ transform: `translateX(-5vw) rotate(${r === 0 ? -3 : 2}deg)` }}
            >
              <div
                data-marquee-row=""
                data-direction={row.direction}
                data-speed={row.speed}
                className="flex w-max"
              >
                {[0, 1].map((copy) => (
                  <div key={copy} data-marquee-copy={copy} className="flex shrink-0 items-center">
                    {row.items.map((item) => (
                      <span key={item} className="flex items-center">
                        <span
                          data-marquee-item=""
                          className={`font-display text-d1 font-black whitespace-nowrap uppercase transition-colors duration-200 ${
                            row.outline ? "text-outline" : "text-bone"
                          }`}
                        >
                          {item}
                        </span>
                        <Icon name="star4" className="mx-[0.25em] shrink-0 text-lime" size={0} style={{ width: "0.42em", height: "0.42em", fontSize: "var(--text-d1)" }} />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
