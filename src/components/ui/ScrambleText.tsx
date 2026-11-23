import type { ElementType } from "react";

interface ScrambleTextProps {
  text: string;
  as?: ElementType;
  trigger?: "load" | "inView" | "hover";
  className?: string;
  id?: string;
  tabIndex?: number;
  /** Extra visually hidden text appended for screen readers only. */
  srSuffix?: string;
}

/**
 * Static, split-ready scramble heading (§5 `useScramble`).
 * The accessible name lives on the element (aria-label / sr-only), the visible
 * span is aria-hidden and carries `data-scramble` for the animation layer.
 */
export function ScrambleText({ text, as: Tag = "span", trigger = "inView", className = "", id, tabIndex, srSuffix }: ScrambleTextProps) {
  return (
    <Tag id={id} tabIndex={tabIndex} className={className} data-scramble-root="">
      <span aria-hidden="true" data-scramble={trigger} data-text={text}>
        {text}
      </span>
      <span className="sr-only">
        {text}
        {srSuffix}
      </span>
    </Tag>
  );
}
