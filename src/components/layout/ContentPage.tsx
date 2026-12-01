import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface ContentPageProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
}

export function ContentPage({ eyebrow, title, description, children }: ContentPageProps) {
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
