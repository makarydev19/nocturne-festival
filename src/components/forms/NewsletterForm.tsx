"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type FormEvent } from "react";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { footer } from "@/content/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Newsletter form (§3.9, §7.3): visible label, validate on blur, clear error on input, status on success. */
export function NewsletterForm() {
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const copy = footer.newsletter;
  const reduced = usePrefersReducedMotion();
  const t = { duration: reduced ? 0 : 0.35, ease: ease.outExpo };

  const validate = (v: string) => EMAIL_RE.test(v.trim());

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate(value)) {
      setError(true);
      return;
    }
    setDone(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4" data-newsletter="">
      <p className="font-display text-h3 font-extrabold uppercase">{copy.heading}</p>
      <label htmlFor={`${id}-email`} className="font-label text-mute">
        {copy.label}
      </label>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-0">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder={copy.placeholder}
          value={value}
          disabled={done}
          aria-invalid={error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(false);
          }}
          onBlur={() => {
            if (value.trim()) setError(!validate(value));
          }}
          className="h-12 min-w-0 flex-1 rounded-sm border-0 border-b border-bone/40 bg-transparent px-0 text-body text-bone placeholder:text-mute/70 focus-visible:border-lime focus-visible:outline-offset-4"
        />
        <motion.button
          layout={!reduced}
          transition={t}
          type="submit"
          disabled={done}
          data-newsletter-submit=""
          className="focus-ring-on-lime inline-flex h-12 items-center justify-center overflow-hidden rounded-pill bg-lime px-6 text-small font-medium text-void transition-shadow duration-200 hover:shadow-[0_0_0_6px_rgba(198,255,26,.15)] disabled:cursor-default md:ml-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={done ? "done" : "idle"}
              initial={reduced ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1, transition: t }}
              exit={reduced ? undefined : { y: "-100%", opacity: 0, transition: t }}
              className="inline-block"
            >
              {done ? "✓ Added" : copy.button}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
      <p id={`${id}-error`} className="min-h-[1.5em] text-small text-danger">
        {error ? copy.error : ""}
      </p>
      <p role="status" className="-mt-4 text-small text-lime empty:hidden" data-newsletter-success="">
        {done && (
          <motion.span
            className="block"
            initial={reduced ? false : { clipPath: "inset(0% 0% 100% 0%)", y: 8 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", y: 0, transition: { ...t, duration: reduced ? 0 : 0.6 } }}
          >
            {copy.success}
          </motion.span>
        )}
      </p>
    </form>
  );
}
