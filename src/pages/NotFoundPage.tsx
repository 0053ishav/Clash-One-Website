import { Seo } from "../components/seo/Seo";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { APP_ROUTES } from "../routes";

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found | Clash One" description="The page you requested could not be found." path={`${APP_ROUTES.home}404`} noIndex />
      <SiteHeader />
      <main className="not-found-page">
        <span className="brand-mark">C1</span>
        <span className="section-eyebrow">404 · WRONG TURN</span>
        <h1>This village isn't on the map.</h1>
        <p>The link may be outdated, or the page may have moved. Let's get you somewhere useful.</p>
        <div className="not-found-actions">
          <a className="button button-primary" href={APP_ROUTES.home}>Back to Clash One</a>
          <a className="not-found-secondary" href={APP_ROUTES.guides}>Browse guides</a>
          <a className="not-found-secondary" href={APP_ROUTES.support}>Contact support</a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
