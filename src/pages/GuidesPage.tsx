import { Link } from "react-router-dom";
import { ContentPage } from "../components/layout/ContentPage";
import { guides } from "../data/guides";

export function GuidesPage() {
  return (
    <ContentPage
      eyebrow="CLASH ONE FIELD NOTES"
      title={<>A better way to<br /><em>get up to speed.</em></>}
      description="Straightforward walkthroughs for importing village data, organizing accounts, and getting more from your Android widgets."
    >
      <section className="guide-grid" aria-label="Clash One guides">
        {guides.map((guide, index) => (
          <article className="guide-card" key={guide.slug}>
            <span className="guide-index">GUIDE 0{index + 1} <i /> {guide.readTime.toUpperCase()}</span>
            <h2>{guide.title}</h2>
            <p>{guide.description}</p>
            <Link to={`/guides/${guide.slug}`}>Read guide <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </section>
    </ContentPage>
  );
}
