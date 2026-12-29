import type { CSSProperties } from "react";
import Image from "next/image";
import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";

type SitePhotoProps = {
  src: string | null;
  alt: string;
  className?: string;
  sizes: string;
  as?: "div" | "button";
  onClick?: () => void;
  fit?: "cover" | "contain";
  position?: "center" | "top" | "upper" | "mid" | "low";
  preload?: boolean;
  reveal?: boolean;
  revealDelay?: number;
};

export function SitePhoto({
  src,
  alt,
  className = "",
  sizes,
  as = "div",
  onClick,
  fit = "cover",
  position = "center",
  preload = false,
  reveal = false,
  revealDelay = 0,
}: SitePhotoProps) {
  const positionClass = `shot-pos-${position}`;
  const revealProps = reveal
    ? {
        "data-reveal": "image",
        style: {
          "--reveal-delay": `${revealDelay}ms`,
        } as CSSProperties,
      }
    : {};

  if (!src) {
    return (
      <PhotoPlaceholder
        label={alt}
        className={className}
        as={as}
        onClick={onClick}
        reveal={reveal}
        revealDelay={revealDelay}
      />
    );
  }

  const classes = `shot ${positionClass} ${className}`.trim();
  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      className={fit === "contain" ? "shot-contain" : "shot-cover"}
    />
  );

  if (as === "button") {
    return (
      <button
        type="button"
        className={classes}
        onClick={onClick}
        aria-label={alt}
        {...revealProps}
      >
        {image}
      </button>
    );
  }

  return (
    <div className={classes} {...revealProps}>
      {image}
    </div>
  );
}
