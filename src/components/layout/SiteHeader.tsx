import { useState } from "react";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Clash One home" onClick={closeMenu}>
        <img className="brand-icon" src="/icons.png" alt="" aria-hidden="true" />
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
        <a href="/#journey" onClick={closeMenu}>The journey</a>
        <a href="/features" onClick={closeMenu}>Features</a>
        <a href="/guides" onClick={closeMenu}>Guides</a>
        <a href="/about" onClick={closeMenu}>About</a>
        <a className="header-cta" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer" onClick={closeMenu}>
          <img className="google-play-mark" src="/play.svg" alt="" aria-hidden="true" /> Get it on Google Play <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
