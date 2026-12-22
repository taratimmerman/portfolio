import { Outlet, useLocation } from "react-router";
import { SiteFooter } from "../components/SiteFooter/SiteFooter";
import { SiteHeader } from "../components/SiteHeader/SiteHeader";
import { ROUTES } from "../router/routePaths";

export function RootLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.home;
  const variant = isHome ? "hero" : "compact";

  return (
    <div className={isHome ? "app-shell app-shell--home" : "app-shell"}>
      <SiteHeader variant={variant} />
      <main className="app-main">
        <Outlet />
      </main>
      <SiteFooter variant={variant} />
    </div>
  );
}
