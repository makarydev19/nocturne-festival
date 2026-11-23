import Image from "next/image";
import { HeroMotion } from "@/animations/HeroMotion";
import { media } from "@/content/media";
import { site } from "@/content/site";
import { Button } from "../ui/Button";
import { MonoLabel } from "../ui/MonoLabel";
import { Countdown } from "./Countdown";
import { HeroField } from "./HeroField";

const MEGA = "NOCTURNE";

/**
 * Home hero (§3.1). Layers: HeroField canvas → UV haze → content.
 * Hooks: data-hero, data-hero-haze, data-hero-eyebrow, data-hero-mega (+ [data-char] per letter),
 * data-hero-line (date / venue / lead), data-countdown, data-hero-cta, data-scroll-hint.
 */
export function Hero() {
  return (
    <section
      data-hero=""
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[640px] flex-col overflow-hidden lg:min-h-[760px]"
      style={{ height: "100svh" }}
    >
      <HeroMotion />
      {/* (2) UV haze — behind the canvas */}
      <div
        aria-hidden="true"
        data-hero-haze=""
        className="pointer-events-none absolute -z-20 h-[900px] w-[900px] max-w-none"
        style={{ top: "10%", right: "-10%", background: "var(--grad-haze)", filter: "blur(40px)" }}
      />
      {/* (1) Signal field */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {media.heroField.src ? (
          <Image src={media.heroField.src} alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
        ) : (
          <HeroField />
        )}
      </div>

      {/* (3) Content */}
      <div className="grid-site relative flex-1 content-start pt-[calc(var(--header-h)+96px)] lg:grid-rows-[auto_auto_1fr] lg:pt-[200px]">
        <MonoLabel tone="bone" className="col-span-full lg:col-span-6" as="p">
          <span data-hero-eyebrow="">{site.eyebrow}</span>
        </MonoLabel>

        <h1
          id="hero-title"
          tabIndex={-1}
          className="col-span-full mt-5 font-display text-mega font-black whitespace-nowrap uppercase outline-offset-8 lg:mt-6"
        >
          <span
            aria-hidden="true"
            data-hero-mega=""
            className="relative inline-block"
            style={{ marginLeft: "-0.04em" }}
          >
            {MEGA.split("").map((c, i) => (
              <span key={i} data-char={c} className="relative inline-block">
                {c}
              </span>
            ))}
          </span>
          <span className="sr-only">
            {MEGA}
            {site.h1Suffix}
          </span>
        </h1>

        <div className="col-span-full mt-8 grid grid-cols-subgrid gap-y-6 self-end pb-10 lg:mt-10 lg:pb-24">
          <div className="col-span-full flex flex-col gap-3 md:col-span-4">
            <p data-hero-line="" className="font-display text-h3 font-extrabold uppercase">
              {site.dateLine}
            </p>
            <p data-hero-line="" className="font-label text-mute">
              {site.venueLine.split(" — 51")[0]}
              <span className="block">— 51{site.venueLine.split(" — 51")[1]}</span>
            </p>
          </div>
          <p data-hero-line="" className="col-span-full max-w-[36ch] text-lead text-bone/90 md:col-span-4 lg:col-span-4">
            {site.lead}
          </p>
          <div className="col-span-full flex flex-col gap-5 lg:col-span-4 lg:items-end">
            <Countdown target={site.countdownTarget} label={site.countdownLabel} srText={site.countdownSr} />
            <div data-hero-cta="" className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center lg:gap-6">
              <Button href="/tickets" variant="primary" size="lg" className="w-full lg:w-auto">
                Get tickets
              </Button>
              <Button href="/lineup" variant="text" className="justify-center">
                See the lineup →
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        data-scroll-hint=""
        className="font-label absolute right-8 bottom-8 hidden items-center gap-3 text-mute lg:flex"
      >
        <span>{site.scrollHint}</span>
        <span className="relative block h-8 w-px overflow-hidden bg-line">
          <span className="scroll-hint-line absolute inset-0 bg-lime" />
        </span>
      </div>
    </section>
  );
}
