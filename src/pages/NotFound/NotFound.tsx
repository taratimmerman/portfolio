import { useHref, useLinkClickHandler } from "react-router";
import { ROUTES } from "../../router/routePaths";
import "./NotFound.css";

function NotFound() {
  const homepageHref = useHref(ROUTES.home);
  const handleHomepageClick = useLinkClickHandler(ROUTES.home);
  const homepageHrefWithSlash = homepageHref.endsWith("/")
    ? homepageHref
    : `${homepageHref}/`;

  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a href={homepageHrefWithSlash} onClick={handleHomepageClick}>
        Back to homepage
      </a>
    </main>
  );
}

export default NotFound;
