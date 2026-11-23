export function SkipLink({ href = "#main" }: { href?: string }) {
  return (
    <a
      href={href}
      className="font-label sr-only z-[70] rounded-pill bg-lime px-5 py-3 text-void focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus-ring-on-lime"
    >
      Skip to content
    </a>
  );
}
