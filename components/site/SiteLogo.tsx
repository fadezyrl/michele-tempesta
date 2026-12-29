type SiteLogoProps = {
  variant?: "nav" | "footer";
  onClick?: () => void;
};

export function SiteLogo({ variant = "nav", onClick }: SiteLogoProps) {
  return (
    <a
      href="#hero"
      className={`site-logo site-logo-${variant}`}
      aria-label="Michele Tempesta"
      onClick={onClick}
    >
      Michele Tempesta
    </a>
  );
}
