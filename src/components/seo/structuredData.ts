const SITE_URL = "https://clashwidget.online";

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, "url": SITE_URL, "name": "Clash One", "description": "An Android companion for tracking Clash of Clans village upgrades and progression.", "publisher": { "@id": `${SITE_URL}/#organization` } },
    { "@type": "Organization", "@id": `${SITE_URL}/#organization`, "name": "Strnge Labs", "url": SITE_URL },
    { "@type": "SoftwareApplication", "name": "Clash One", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Android", "description": "Track Clash of Clans builders, upgrades, heroes, troops, equipment and village progression with a local-first Android companion.", "url": SITE_URL, "downloadUrl": "https://play.google.com/store/apps/details?id=com.strngelabs.clashone", "publisher": { "@id": `${SITE_URL}/#organization` }, "sameAs": ["https://play.google.com/store/apps/details?id=com.strngelabs.clashone"] }
  ]
} as const;
