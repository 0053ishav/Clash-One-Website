import { ContentPage } from "../components/layout/ContentPage";

export function AboutPage() {
  return (
    <ContentPage
      eyebrow="WHY CLASH ONE EXISTS"
      pageTitle="About | Clash One"
      title={<>Less checking.<br /><em>More planning.</em></>}
      description="Clash One is an independent Android companion for Clash of Clans players who want a clearer view of village progression—especially when they manage more than one account."
    >
      <section className="about-story">
        <article className="about-statement">
          <span className="section-eyebrow">THE IDEA</span>
          <h2>Your time should go into the next move, not checking every village.</h2>
        </article>
        <div className="about-copy">
          <p>Managing upgrades across multiple villages can mean opening account after account just to find out what is still running and what needs attention. Clash One is designed to bring that information closer together.</p>
          <p>It combines supported village imports, the game data Clash One maintains, and the Clash of Clans API where that API provides the relevant information. The result is a companion view for tracking progression, reviewing accounts, and keeping useful status information close at hand.</p>
          <p>Clash One is focused on Android, where home-screen widgets are a core part of the experience. The goal is practical: make progression easier to understand between play sessions.</p>
        </div>
      </section>
      <section className="about-principles">
        <article><span>01</span><h3>Clarity over clutter</h3><p>Surface the progression information players need to make their next decision.</p></article>
        <article><span>02</span><h3>Respect the source data</h3><p>Use the official API for the data it exposes, and supported imports for progression details it does not.</p></article>
        <article><span>03</span><h3>Built for real routines</h3><p>Keep accounts, widgets, and upgrade checks useful in the moments between sessions.</p></article>
      </section>
      <section className="about-disclaimer">
        <h2>Independent by design.</h2>
        <p>Clash One is an independent companion project by Strnge Labs. It is not affiliated with, endorsed by, sponsored by, or specifically approved by Supercell. Clash of Clans and its related marks are trademarks of Supercell.</p>
        <a href="https://developer.clashofclans.com/" target="_blank" rel="noreferrer">Clash of Clans Developer API documentation ↗</a>
      </section>
    </ContentPage>
  );
}
