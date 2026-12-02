import { ContentPage } from "../components/layout/ContentPage";
import { guides } from "../data/guides";
import { appPath, APP_ROUTES } from "../routes";
import { NotFoundPage } from "./NotFoundPage";

interface GuideDetailPageProps {
  slug: string;
}

export function GuideDetailPage({ slug }: GuideDetailPageProps) {
  const guide = guides.find((item) => item.slug === slug);

  if (!guide) return <NotFoundPage />;

  return (
    <ContentPage
      eyebrow={`CLASH ONE GUIDE · ${guide.readTime.toUpperCase()}`}
      pageTitle={`${guide.title} | Clash One Guides`}
      title={guide.title}
      description={guide.description}
    >
      <article className="guide-article">
        <a className="guide-back" href={APP_ROUTES.guides}>← All guides</a>
        {guide.sections.map((section, index) => (
          <section className="guide-article-section" key={section.heading}>
            <span className="guide-section-number">0{index + 1}</span>
            <div>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.steps && (
                <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              )}
            </div>
          </section>
        ))}
        <div className="guide-article-footer">
          <p>Need another walkthrough?</p>
          <a href={appPath("guides")}>Explore all guides <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    </ContentPage>
  );
}
