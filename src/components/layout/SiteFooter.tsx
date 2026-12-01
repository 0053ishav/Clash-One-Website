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
        <a href="https://clashwidget.online/apps/clash-one/privacy">Privacy</a>
        <a href="https://clashwidget.online/apps/clash-one/terms">Terms</a>
        <a href="mailto:support@clashwidget.online">Support</a>
      </nav>
      <span className="copyright">© {new Date().getFullYear()} Strnge Labs</span>
      <small>Clash One is an independent companion app and is not affiliated with Supercell.</small>
    </footer>
  );
}
