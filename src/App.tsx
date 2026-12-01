import { useState } from 'react'
import './App.css'

const features = [
  { number: '01', title: 'Track every upgrade', description: 'Keep your Home Village and Builder Base progression organized in one place.' },
  { number: '02', title: 'Plan your timers', description: 'See what is running, what is finishing next, and how your builders are being used.' },
  { number: '03', title: 'Stay in control', description: 'Bring your villages together with a clear view of your progress and next steps.' },
]

const steps = [
  { number: '01', title: 'Add your village', description: 'Import your player data and get your village ready to track.' },
  { number: '02', title: 'Organize your upgrades', description: 'Keep track of building, hero, troop and research progression.' },
  { number: '03', title: 'Make your next move', description: 'Use a clear overview to plan what you upgrade next.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Clash One home">
          <span className="brand-mark">C1</span>
          <span>CLASH ONE</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer">
            Get the app <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow"><span className="status-dot" /> YOUR VILLAGE. YOUR STRATEGY.</div>
            <h1>Build smarter.<br /><span>Progress faster.</span></h1>
            <p className="hero-description">
              Your Clash of Clans progression, organized. Track upgrades, manage timers,
              and make every builder count.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer">
                Download Clash One <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#features">Explore features <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-footnote">An independent companion app for your village progression.</p>
          </div>
          <div className="hero-visual" aria-label="Clash One progression dashboard preview">
            <div className="visual-glow" />
            <div className="dashboard-card">
              <div className="dashboard-topline">
                <span className="dashboard-brand"><span className="mini-mark">C1</span> CLASH ONE</span>
                <span className="live-label"><span /> OVERVIEW</span>
              </div>
              <div className="village-heading">
                <div><span className="sub-label">HOME VILLAGE</span><strong>Village progress</strong></div>
                <span className="level-chip">TH 17</span>
              </div>
              <div className="progress-block">
                <div className="progress-copy"><span>Overall progression</span><strong>68%</strong></div>
                <div className="progress-track"><span /></div>
              </div>
              <div className="stat-grid">
                <div className="stat-card"><span className="stat-icon builder-icon">⌂</span><span className="stat-label">BUILDERS</span><strong>5 <small>/ 6</small></strong><span className="stat-note">1 available</span></div>
                <div className="stat-card"><span className="stat-icon research-icon">✦</span><span className="stat-label">LAB</span><strong>Active</strong><span className="stat-note">Research running</span></div>
              </div>
              <div className="upgrade-heading"><strong>Active upgrades</strong><span>VIEW ALL ↗</span></div>
              <div className="upgrade-row"><span className="upgrade-icon">⚒</span><span className="upgrade-name">Archer Tower<small>Level 20 → 21</small></span><span className="upgrade-time">3h 42m</span></div>
              <div className="upgrade-row"><span className="upgrade-icon hero-icon">♛</span><span className="upgrade-name">Archer Queen<small>Level 90 → 91</small></span><span className="upgrade-time">1d 08h</span></div>
              <div className="dashboard-bottom"><span>YOUR NEXT UPGRADE IS CLOSER.</span><span className="bottom-spark">✦</span></div>
            </div>
            <div className="floating-tag tag-top"><span className="tag-check">✓</span> Progress, at a glance</div>
            <div className="floating-tag tag-bottom"><span className="tag-clock">◷</span> Every timer in sync</div>
          </div>
          <a className="scroll-cue" href="#features"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="trust-strip" aria-label="Clash One highlights">
          <span>MADE FOR VILLAGE PLANNERS</span><i />
          <span>HOME VILLAGE</span><i />
          <span>BUILDER BASE</span><i />
          <span>UPGRADE TRACKING</span>
        </section>

        <section className="section features-section" id="features">
          <div className="section-intro">
            <span className="section-kicker">01 / THE TOOLKIT</span>
            <h2>Your village has a plan.<br /><span>Now you do too.</span></h2>
            <p>Less guesswork. More intentional progression. Keep the details organized so you can focus on the game.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <span className="feature-symbol" aria-hidden="true">{feature.number === '01' ? '⌘' : feature.number === '02' ? '◷' : '↗'}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section" id="how-it-works">
          <div className="workflow-inner">
            <div className="section-intro workflow-intro">
              <span className="section-kicker">02 / YOUR FLOW</span>
              <h2>From village data<br />to <span>your next move.</span></h2>
              <p>A straightforward workflow to keep your progression moving.</p>
            </div>
            <div className="steps-list">
              {steps.map((step) => (
                <article className="step-row" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  <span className="step-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="download-section" id="about">
          <div className="download-orb" aria-hidden="true" />
          <div className="download-content">
            <span className="section-kicker">03 / READY WHEN YOU ARE</span>
            <h2>Make your next<br /><span>upgrade count.</span></h2>
            <p>Bring a little more clarity to every step of your Clash of Clans journey.</p>
            <a className="button button-light" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer">
              Get Clash One on Google Play <span aria-hidden="true">↗</span>
            </a>
            <span className="download-note">Clash One is an independent companion app and is not affiliated with Supercell.</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">C1</span><span>CLASH ONE</span></a>
        <p>Plan your village. Own your progression.</p>
        <div className="footer-links">
          <a href="/apps/clash-one/privacy-policy">Privacy</a>
          <a href="/apps/clash-one/terms-of-service">Terms</a>
          <a href="mailto:strngeapps@gmail.com">Support</a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Strnge Labs</span>
      </footer>
    </div>
  )
}

export default App
