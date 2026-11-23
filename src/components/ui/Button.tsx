import type { ReactNode } from "react";
import { TransitionLink } from "../chrome/TransitionLink";
import { Icon } from "./Icon";

type Variant = "primary" | "outline" | "text";

interface ButtonProps {
  href?: string;
  variant: Variant;
  size?: "md" | "lg";
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
  full?: boolean;
  type?: "button" | "submit";
  arrow?: boolean;
}

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-medium transition-[background-color,color,border-color,box-shadow] duration-200 ease-out-quart";

const variants: Record<Variant, string> = {
  primary:
    "rounded-pill bg-lime text-void hover:shadow-[0_0_0_6px_rgba(198,255,26,.15)] focus-ring-on-lime",
  outline:
    "rounded-pill border border-bone/60 text-bone hover:border-lime hover:text-lime",
  text: "text-bone underline-offset-[6px] hover:text-lime hover:underline min-h-11",
};

const sizes = { md: "h-11 px-6 text-small", lg: "h-14 px-8 text-body" };

/** Button / link primitive. Primary + outline labels are duplicated for the slide-up hover hook (§5.6). */
export function Button({ href, variant, size = "md", children, onClick, ariaLabel, className = "", full, type = "button", arrow }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${variant === "text" ? "" : sizes[size]} ${full ? "w-full" : ""} ${className}`;
  const content =
    variant === "text" ? (
      <>
        <span>{children}</span>
        {arrow && <Icon name="arrow-right" size={18} className="transition-transform duration-200 group-hover/btn:translate-x-1" />}
      </>
    ) : (
      <span className="btn-label-stack" data-btn-label-stack="">
        <span data-btn-label="">{children}</span>
        <span data-btn-label-clone="" aria-hidden="true">
          {children}
        </span>
      </span>
    );

  if (href) {
    if (href.startsWith("/")) {
      return (
        <TransitionLink href={href} className={cls} ariaLabel={ariaLabel} onClick={onClick}>
          {content}
        </TransitionLink>
      );
    }
    return (
      <a href={href} className={cls} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </button>
  );
}
