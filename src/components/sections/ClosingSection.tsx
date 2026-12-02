import { TownHallArtwork } from "../townhall/TownHallArtwork";

export function ClosingSection() {
  return (
    <section className="closing-section" id="about">
      <div className="closing-copy">
        <span className="section-eyebrow">YOUR VILLAGE IS STILL GROWING</span>
        <h2>Make every<br />upgrade count.</h2>
        <p>Keep your progression in sight, and stay ready for the next chapter.</p>
        <a className="button button-primary" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer"><img className="google-play-mark" src="/apps/clashone/play.svg" alt="" aria-hidden="true" /> Get it on Google Play</a>
      </div>
      <TownHallArtwork level={19} className="closing-townhall" />
    </section>
  );
}
