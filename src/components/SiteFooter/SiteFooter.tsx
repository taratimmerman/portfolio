import "./SiteFooter.css";

export type FooterVariant = "hero" | "compact";

export interface SiteFooterProps {
  variant?: FooterVariant;
}

const icons = `${import.meta.env.BASE_URL}icons.svg`;

const SOCIAL_LINKS = [
  {
    href: "https://linkedin.com/in/tara-timmerman",
    icon: "linkedin-icon",
    label: "LinkedIn",
  },
  {
    href: "https://github.com/taratimmerman",
    icon: "github-icon",
    label: "GitHub",
  },
  {
    href: "https://dev.to/taratimmerman",
    icon: "devto-icon",
    label: "DEV",
  },
] as const;

export function SiteFooter({ variant = "compact" }: SiteFooterProps) {
  return (
    <>
      {variant === "hero" && <div className="ticks" aria-hidden="true" />}
      <footer className={`site-footer site-footer--${variant}`}>
        {SOCIAL_LINKS.map(({ href, icon, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            <svg
              className="icon"
              width="16"
              height="16"
              role="presentation"
              aria-hidden="true"
            >
              <use href={`${icons}#${icon}`} />
            </svg>
            {label}
          </a>
        ))}
      </footer>
    </>
  );
}
