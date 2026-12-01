import { Seo } from "../components/seo/Seo";

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found | Clash One" description="The page you requested could not be found." path="/404" noIndex />
      <main className="not-found-page">
        <span className="brand-mark">C1</span>
        <h1>This village isn't on the map.</h1>
        <p>The page you are looking for may have moved.</p>
        <a className="button button-primary" href="/">Back to Clash One</a>
      </main>
    </>
  );
}
