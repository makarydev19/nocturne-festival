import type { ElementType, ReactNode } from "react";

const tones = { mute: "text-mute", lime: "text-lime", uv: "text-uv-300", bone: "text-bone" } as const;

interface MonoLabelProps {
  children: ReactNode;
  tone?: keyof typeof tones;
  as?: ElementType;
  className?: string;
  reveal?: boolean;
}

/** Mono uppercase meta label. `reveal` adds the `data-reveal="label"` scramble hook. */
export function MonoLabel({ children, tone = "mute", as: Tag = "p", className = "", reveal = false }: MonoLabelProps) {
  return (
    <Tag className={`font-label ${tones[tone]} ${className}`} data-reveal={reveal ? "label" : undefined}>
      {children}
    </Tag>
  );
}
