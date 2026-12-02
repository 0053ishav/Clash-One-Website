export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="/">
        <img className="brand-icon" src="/icons.png" alt="" aria-hidden="true" />
        <span className="brand-name">CLASH ONE</span>
      </a>
      <p>Plan your village. Own your progression.</p>
      <nav aria-label="Footer navigation">
        <a href="/features">Features</a>
        <a href="/guides">Guides</a>
        <a href="/about">About</a>
        <a href="/faq">FAQ</a>
        <a href="/support">Support</a>
        <a href="/privacy-policy">Privacy</a>
        <a href="/terms-of-service">Terms</a>
        <a href="/apps/clash-one/delete-account">Delete account</a>
      </nav>
      <span className="copyright">© {new Date().getFullYear()} Strnge Labs</span>
      <small>Clash One is an independent companion app and is not affiliated with Supercell.</small>
    </footer>
  );
}
