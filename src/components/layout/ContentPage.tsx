import { useEffect, type ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface ContentPageProps {
  eyebrow: string;
  pageTitle: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
}

export function ContentPage({ eyebrow, pageTitle, title, description, children }: ContentPageProps) {
  useEffect(() => {
    document.title = pageTitle;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", description);
  }, [pageTitle, description]);

  return (
    <>
      <SiteHeader />
      <main className="content-page">
        <header className="content-hero">
          <span className="section-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
