const features = [
  { number: "01", title: "Track every upgrade", copy: "Keep your builders, laboratory, heroes, pets, and village progression in one place." },
  { number: "02", title: "Know what finishes next", copy: "See active timers and upcoming upgrades without opening the game every time." },
  { number: "03", title: "Plan with confidence", copy: "Bring your village progress together and make your next move with a clearer picture." },
];

export function FeatureSection() {
  return (
    <section className="feature-section" id="features">
      <div className="feature-intro">
        <span className="section-eyebrow">MADE FOR THE LONG GAME</span>
        <h2>Play your village.<br /><em>Plan the progress.</em></h2>
        <p>Clash One is an Android companion for players who like knowing what is happening across their village.</p>
        <a className="button button-primary" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer"><img className="google-play-mark" src="/apps/clashone/play.svg" alt="" aria-hidden="true" /> Get it on Google Play</a>
      </div>
      <div className="feature-list">
        {features.map((feature) => (
          <article className="feature-row" key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <div><h3>{feature.title}</h3><p>{feature.copy}</p></div>
            <span className="feature-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
