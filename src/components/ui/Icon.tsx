import type { SVGProps } from "react";

export type IconName = "arrow-right" | "arrow-up-right" | "plus" | "check" | "star4" | "menu";

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
}

const paths: Record<IconName, React.ReactNode> = {
  "arrow-right": <path d="M4 12h15M13 6l6 6-6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  plus: <path d="M12 4v16M4 12h16" />,
  check: <path d="m4.5 12.5 4.5 4.5 10.5-11" />,
  star4: <path d="M12 1.5c.9 5.6 4.9 9.6 10.5 10.5-5.6.9-9.6 4.9-10.5 10.5C11.1 16.9 7.1 12.9 1.5 12 7.1 11.1 11.1 7.1 12 1.5Z" fill="currentColor" stroke="none" />,
  menu: <path d="M3 8h18M3 16h18" />,
};

/** Inline SVG icon set, 1.5px stroke, currentColor (§4.6). Decorative by default. */
export function Icon({ name, size = 20, ...rest }: IconProps) {
  const labelled = Boolean(rest["aria-label"]);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
