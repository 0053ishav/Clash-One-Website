import { APP_ROUTES } from "../../routes";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href={APP_ROUTES.home}>
        <img className="brand-icon" src="/apps/clashone/icons.png" alt="" aria-hidden="true" />
        <span className="brand-name">CLASH ONE</span>
      </a>
      <p>Plan your village. Own your progression.</p>
      <nav aria-label="Footer navigation">
        <a href={APP_ROUTES.features}>Features</a>
        <a href={APP_ROUTES.guides}>Guides</a>
        <a href={APP_ROUTES.about}>About</a>
        <a href={APP_ROUTES.faq}>FAQ</a>
        <a href={APP_ROUTES.support}>Support</a>
        <a href={APP_ROUTES.privacy}>Privacy</a>
        <a href={APP_ROUTES.terms}>Terms</a>
        <a href={APP_ROUTES.deleteAccount}>Delete account</a>
      </nav>
      <span className="copyright">© {new Date().getFullYear()} Strnge Labs</span>
      <small>Clash One is an independent companion app and is not affiliated with Supercell.</small>
    </footer>
  );
}
