import { useState } from "react";
import { APP_ROUTES, appPath } from "../../routes";

const primaryRoutes = [
  { label: "Features", href: APP_ROUTES.features, description: "Tools for planning every upgrade." },
  { label: "Guides", href: APP_ROUTES.guides, description: "Make smarter progression decisions." },
  { label: "About", href: APP_ROUTES.about, description: "The story behind Clash One." },
  { label: "FAQ", href: APP_ROUTES.faq, description: "Quick answers to common questions." },
] as const;

const supportRoutes = [
  { label: "Support", href: APP_ROUTES.support },
  { label: "Privacy", href: APP_ROUTES.privacy },
  { label: "Terms", href: APP_ROUTES.terms },
  { label: "Delete account", href: APP_ROUTES.deleteAccount },
] as const;

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.strngelabs.clashone";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setMegaMenuOpen(false);
  };

  return (
    <header className="site-header">
      <a className="brand" href={APP_ROUTES.home} aria-label="Clash One home" onClick={closeMenus}>
        <img className="brand-icon" src="/icons.png" alt="" aria-hidden="true" />
        <span className="brand-name">CLASH ONE</span>
      </a>

      <nav className="site-navigation desktop-navigation" aria-label="Main navigation">
        <a href={appPath("#journey")}>The journey</a>
        <div className="nav-mega-wrapper">
          <button
            className={`nav-mega-trigger ${megaMenuOpen ? "is-open" : ""}`}
            type="button"
            aria-expanded={megaMenuOpen}
            aria-controls="navigation-mega-menu"
            onClick={() => setMegaMenuOpen((open) => !open)}
          >
            Explore
            <span className="nav-mega-chevron" aria-hidden="true">
              <svg
                viewBox="0 0 16 16"
                width="16"
                height="16"
                fill="none"
                focusable="false"
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          {megaMenuOpen && (
            <div className="nav-mega-menu" id="navigation-mega-menu">
              <div className="nav-mega-intro">
                <span className="section-eyebrow">CLASH ONE</span>
                <h2>Make every upgrade count.</h2>
                <p>Everything you need to plan your village progression.</p>
                <a href={APP_ROUTES.features} onClick={closeMenus}>Explore features <span aria-hidden="true">↗</span></a>
              </div>
              <div className="nav-mega-links">
                <span className="nav-mega-label">Discover</span>
                <div className="nav-mega-primary-grid">
                  {primaryRoutes.map((route) => (
                    <a className="nav-mega-card" href={route.href} key={route.label} onClick={closeMenus}>
                      <strong>{route.label}</strong>
                      <span>{route.description}</span>
                    </a>
                  ))}
                </div>
                <span className="nav-mega-label">Help & account</span>
                <div className="nav-mega-utility-links">
                  {supportRoutes.map((route) => (
                    <a href={route.href} key={route.label} onClick={closeMenus}>{route.label}</a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <a className="header-cta" href={GOOGLE_PLAY_URL} target="_blank" rel="noreferrer">
          <img className="google-play-mark" src="/play.svg" alt="" aria-hidden="true" />
          Get it on Google Play <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <div className="mobile-header-actions">
        <a
          className="mobile-play-link"
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Get Clash One on Google Play"
        >
          <img className="google-play-mark" src="/play.svg" alt="" aria-hidden="true" />
        </a>
        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-site-navigation"
        className={`mobile-navigation ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <a className="mobile-journey-link" href={appPath("#journey")} onClick={closeMenus}>The journey <span aria-hidden="true">↗</span></a>
        <span className="mobile-nav-label">Explore Clash One</span>
        <div className="mobile-route-grid">
          {primaryRoutes.map((route) => (
            <a className="mobile-route-card" href={route.href} key={route.label} onClick={closeMenus}>
              <strong>{route.label}</strong>
              <span>{route.description}</span>
              <span className="mobile-route-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <span className="mobile-nav-label">Help & account</span>
        <div className="mobile-utility-grid">
          {supportRoutes.map((route) => (
            <a href={route.href} key={route.label} onClick={closeMenus}>{route.label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}
