import { Link } from "react-router";
import { ROUTES } from "../../router/routePaths";
import "./SiteHeader.css";

export type HeaderVariant = "hero" | "compact";

export interface SiteHeaderProps {
  variant?: HeaderVariant;
}

export function SiteHeader({ variant = "compact" }: SiteHeaderProps) {
  return (
    <header className={`site-header site-header--${variant}`}>
      {variant === "hero" ? (
        <h1 className="site-header__title">
          <Link to={ROUTES.home} className="site-header__brand">
            Tara Timmerman
          </Link>
        </h1>
      ) : (
        <Link to={ROUTES.home} className="site-header__brand">
          Tara Timmerman
        </Link>
      )}
    </header>
  );
}
