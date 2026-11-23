import { MonoLabel } from "./MonoLabel";
import { ScrambleText } from "./ScrambleText";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  intro?: string;
  as?: "h1" | "h2";
  id: string;
  className?: string;
  /** layout variant: "split" = label left / title right (desktop), "stack" = all stacked */
  layout?: "split" | "stack";
}

export function SectionHeader({ index, label, title, intro, as = "h2", id, className = "", layout = "split" }: SectionHeaderProps) {
  const split = layout === "split";
  return (
    <header className={`grid-site gap-y-6 ${className}`}>
      <MonoLabel reveal className={split ? "col-span-full lg:col-span-2 lg:pt-4" : "col-span-full"}>
        ({index}) {label}
      </MonoLabel>
      <ScrambleText
        as={as}
        id={id}
        text={title}
        tabIndex={as === "h1" ? -1 : undefined}
        className={`font-display text-d1 font-black uppercase ${split ? "col-span-full lg:col-span-10" : "col-span-full"}`}
      />
      {intro && (
        <p
          data-reveal="lines"
          className={`col-span-full max-w-[60ch] text-body text-mute ${split ? "md:col-span-6 lg:col-start-8 lg:col-end-13" : "md:col-span-5"}`}
        >
          {intro}
        </p>
      )}
    </header>
  );
}
