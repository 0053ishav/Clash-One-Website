import { ContentPage } from "../components/layout/ContentPage";
import { guides } from "../data/guides";
import { appPath } from "../routes";

export function GuidesPage() {
  return (
    <ContentPage
      eyebrow="CLASH ONE FIELD NOTES"
      pageTitle="Guides | Clash One"
      title={<>A better way to<br /><em>get up to speed.</em></>}
      description="Straightforward walkthroughs for importing village data, organizing accounts, and getting more from your Android widgets."
    >
      <section className="guide-grid" aria-label="Clash One guides">
        {guides.map((guide, index) => (
          <article className="guide-card" key={guide.slug}>
            <span className="guide-index">GUIDE 0{index + 1} <i /> {guide.readTime.toUpperCase()}</span>
            <h2>{guide.title}</h2>
            <p>{guide.description}</p>
            <a href={appPath(`guides/${guide.slug}`)}>Read guide <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </section>
    </ContentPage>
  );
}
