import { ContentPage } from "../components/layout/ContentPage";

const featureGroups = [
  {
    number: "01",
    title: "Village progression",
    description: "Follow the upgrades that move your village forward.",
    items: ["Home Village building upgrades", "Builder Base progression", "Laboratory research", "Hero and Pet upgrades"]
  },
  {
    number: "02",
    title: "Accounts, together",
    description: "Keep more than one village organized in a single companion app.",
    items: ["Multiple account support", "Separate account and village state", "Upcoming upgrades across an account", "Locally cached player profiles"]
  },
  {
    number: "03",
    title: "At-a-glance tracking",
    description: "Check progression without making the game your only dashboard.",
    items: ["Android home-screen widgets", "Upgrade completion notifications", "Clear upgrade finish-time visibility", "Home refresh and status updates"]
  },
  {
    number: "04",
    title: "Progression intelligence",
    description: "Go beyond a timer list with more context about your village.",
    items: ["Army progression overview", "Level and completion breakdowns", "Magic Item activity and boost tracking", "Supercharge import and upgrade details"]
  }
];

export function FeaturesPage() {
  return (
    <ContentPage
      eyebrow="THE CLASH ONE TOOLKIT"
      pageTitle="Features | Clash One"
      title={<>Your village.<br /><em>One clear picture.</em></>}
      description="Clash One brings village progression, account management, and quick status checks together in an Android companion built for the long game."
    >
      <section className="feature-catalog" aria-label="Clash One features">
        {featureGroups.map((group) => (
          <article className="feature-catalog-card" key={group.number}>
            <span className="feature-number">{group.number}</span>
            <div>
              <h2>{group.title}</h2>
              <p>{group.description}</p>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>
      <section className="content-cta">
        <div><span className="section-eyebrow">READY WHEN YOU ARE</span><h2>Make your next upgrade count.</h2></div>
        <a className="button button-primary" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer"><img className="google-play-mark" src="/play.svg" alt="" aria-hidden="true" /> Get it on Google Play</a>
      </section>
    </ContentPage>
  );
}
