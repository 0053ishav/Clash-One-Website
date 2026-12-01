import { useEffect } from "react";

const SITE_URL = "https://clashwidget.online";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

export function Seo({ title, description, path, type = "website", noIndex = false, structuredData }: SeoProps) {
  useEffect(() => {
    const canonicalUrl = new URL(path, SITE_URL).toString();
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", "Clash One");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:card", "summary");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;

    const schemaId = "clash-one-page-schema";
    document.getElementById(schemaId)?.remove();
    if (structuredData) {
      const script = document.createElement("script");
      script.id = schemaId;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(structuredData);
      document.head.append(script);
    }

    return () => document.getElementById(schemaId)?.remove();
  }, [title, description, path, type, noIndex, structuredData]);

  return null;
}

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "url": SITE_URL,
      "name": "Clash One",
      "description": "An Android companion for tracking Clash of Clans village upgrades and progression.",
      "publisher": { "@id": `${SITE_URL}/#organization` }
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      "name": "Strnge Labs",
      "url": SITE_URL
    },
    {
      "@type": "SoftwareApplication",
      "name": "Clash One",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Android",
      "description": "Track Clash of Clans builders, upgrades, heroes, troops, equipment and village progression with a local-first Android companion.",
      "url": SITE_URL,
      "downloadUrl": "https://play.google.com/store/apps/details?id=com.strngelabs.clashone",
      "publisher": { "@id": `${SITE_URL}/#organization` },
      "sameAs": ["https://play.google.com/store/apps/details?id=com.strngelabs.clashone"]
    }
  ]
} as const;
