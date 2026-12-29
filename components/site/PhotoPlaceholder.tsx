import type { CSSProperties } from "react";

type PhotoPlaceholderProps = {
  label: string;
  className?: string;
  as?: "div" | "button";
  onClick?: () => void;
  reveal?: boolean;
  revealDelay?: number;
};

export function PhotoPlaceholder({
  label,
  className = "",
  as = "div",
  onClick,
  reveal = false,
  revealDelay = 0,
}: PhotoPlaceholderProps) {
  const classes = `ph ${className}`.trim();
  const revealProps = reveal
    ? {
        "data-reveal": "image",
        style: {
          "--reveal-delay": `${revealDelay}ms`,
        } as CSSProperties,
      }
    : {};

  if (as === "button") {
    return (
      <button type="button" className={classes} onClick={onClick} {...revealProps}>
        {label}
      </button>
    );
  }

  return (
    <div className={classes} {...revealProps}>
      {label}
    </div>
  );
}
