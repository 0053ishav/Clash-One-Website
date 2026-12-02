import { useState } from "react";
import { APP_ROUTES, appPath } from "../../routes";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href={APP_ROUTES.home} aria-label="Clash One home" onClick={closeMenu}>
        <img className="brand-icon" src="/apps/clashone/icons.png" alt="" aria-hidden="true" />
        <span className="brand-name">CLASH ONE</span>
      </a>
      <button
        className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav id="site-navigation" className={`site-navigation ${menuOpen ? "is-open" : ""}`}>
        <a href={appPath("#journey")} onClick={closeMenu}>The journey</a>
        <a href={APP_ROUTES.features} onClick={closeMenu}>Features</a>
        <a href={APP_ROUTES.guides} onClick={closeMenu}>Guides</a>
        <a href={APP_ROUTES.about} onClick={closeMenu}>About</a>
        <a className="header-cta" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer" onClick={closeMenu}>
          <img className="google-play-mark" src="/apps/clashone/play.svg" alt="" aria-hidden="true" /> Get it on Google Play <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
