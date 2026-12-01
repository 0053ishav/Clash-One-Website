import { TownHallArtwork } from "../townhall/TownHallArtwork";

export function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-landscape" aria-hidden="true">
        <div className="hero-cloud hero-cloud-one" />
        <div className="hero-cloud hero-cloud-two" />
        <div className="hero-hill hero-hill-back" />
        <div className="hero-hill hero-hill-front" />
        <div className="hero-grass" />
      </div>
      <div className="hero-content">
        <span className="hero-eyebrow"><i /> THE VILLAGE KEEPS EVOLVING</span>
        <h1 id="hero-title">Your next chapter<br /><em>starts here.</em></h1>
        <p>One village. Nineteen Town Halls. A journey worth keeping track of.</p>
        <a className="button button-primary" href="#journey">Explore the journey <span aria-hidden="true">↓</span></a>
      </div>
      <div className="hero-art" aria-label="Town Hall level 19">
        <span className="hero-orbit orbit-one" />
        <span className="hero-orbit orbit-two" />
        <span className="hero-light" />
        <TownHallArtwork level={19} className="hero-townhall" priority />
        <span className="hero-level-label"><b>19</b><span>THE LATEST ERA</span></span>
      </div>
      <span className="hero-bottom-label">CLASH ONE <i /> BUILT FOR YOUR VILLAGE</span>
    </section>
  );
}
