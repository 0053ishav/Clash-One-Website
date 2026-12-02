import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const outputDirectory = "dist";
const siteUrl = "https://clashwidget.online";
const appBasePath = "/apps/clashone";
const routes = [
  {
    path: `${appBasePath}/`,
    title: "Clash One – Clash of Clans Upgrade Tracker & Village Progress",
    description: "Track Clash of Clans builders, upgrades, heroes, troops and village progression. Import your village data and manage your progress with Clash One for Android."
  },
  {
    path: `${appBasePath}/features`,
    title: "Clash One Features – Village, Builder & Upgrade Tracking",
    description: "Explore Clash One features for Clash of Clans: village progression, multiple account management, Android widgets, upgrade notifications and progression insights."
  },
  {
    path: `${appBasePath}/about`,
    title: "About Clash One – An Independent Clash of Clans Companion",
    description: "Learn why Strnge Labs built Clash One, an independent Android companion for organizing Clash of Clans village progression and upgrade tracking."
  },
  {
    path: `${appBasePath}/guides`,
    title: "Clash One Guides – Village Imports, Accounts & Widgets",
    description: "Learn how to import Clash of Clans village data, manage multiple accounts, and use Clash One Android widgets and upgrade notifications."
  },
  {
    path: `${appBasePath}/guides/import-village-data`,
    title: "How to Import Clash of Clans Village Data | Clash One",
    description: "Follow this step-by-step guide to export your Clash of Clans village data and import it into Clash One to track upgrades and progression."
  },
  {
    path: `${appBasePath}/guides/manage-multiple-accounts`,
    title: "How to Manage Multiple Clash of Clans Accounts | Clash One",
    description: "Keep multiple Clash of Clans villages organized in Clash One. Learn how to add accounts and keep each village's progression separate."
  },
  {
    path: `${appBasePath}/guides/widgets-and-notifications`,
    title: "Clash of Clans Upgrade Widgets & Notifications | Clash One",
    description: "Learn how to add Clash One widgets to your Android home screen and troubleshoot upgrade completion notifications."
  },
  {
    path: `${appBasePath}/privacy-policy`,
    title: "Privacy Policy | Clash One",
    description: "Learn how Clash One handles account, village, diagnostic, and app usage information."
  },
  {
    path: `${appBasePath}/terms-of-service`,
    title: "Terms of Service | Clash One",
    description: "Read the terms that apply when you use the Clash One companion app."
  },
  {
    path: `${appBasePath}/delete-account`,
    title: "Delete Your Clash One Account",
    description: "Instructions for deleting your Clash One account and associated personal data."
  },
  {
    path: `${appBasePath}/faq`,
    title: "FAQ | Clash One",
    description: "Answers about importing village data, managing accounts, widgets, notifications, and Clash One accounts."
  },
  {
    path: `${appBasePath}/support`,
    title: "Support | Clash One",
    description: "Get help with Clash One imports, accounts, Android widgets, notifications, and privacy requests."
  },
  {
    path: `${appBasePath}/404`,
    title: "Page not found | Clash One",
    description: "The page you requested could not be found.",
    noIndex: true
  }
];port { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const outputDirectory = "dist";
const siteUrl = "https://clashwidget.online";
const routes = [
  {
    path: "/",
    title: "Clash One – Clash of Clans Upgrade Tracker & Village Progress",
    description: "Track Clash of Clans builders, upgrades, heroes, troops and village progression. Import your village data and manage your progress with Clash One for Android."
  },
  {
    path: "/features",
    title: "Clash One Features – Village, Builder & Upgrade Tracking",
    description: "Explore Clash One features for Clash of Clans: village progression, multiple account management, Android widgets, upgrade notifications and progression insights."
  },
  {
    path: "/about",
    title: "About Clash One – An Independent Clash of Clans Companion",
    description: "Learn why Strnge Labs built Clash One, an independent Android companion for organizing Clash of Clans village progression and upgrade tracking."
  },
  {
    path: "/guides",
    title: "Clash One Guides – Village Imports, Accounts & Widgets",
    description: "Learn how to import Clash of Clans village data, manage multiple accounts, and use Clash One Android widgets and upgrade notifications."
  },
  {
    path: "/guides/import-village-data",
    title: "How to Import Clash of Clans Village Data | Clash One",
    description: "Follow this step-by-step guide to export your Clash of Clans village data and import it into Clash One to track upgrades and progression."
  },
  {
    path: "/guides/manage-multiple-accounts",
    title: "How to Manage Multiple Clash of Clans Accounts | Clash One",
    description: "Keep multiple Clash of Clans villages organized in Clash One. Learn how to add accounts and keep each village's progression separate."
  },
  {
    path: "/guides/widgets-and-notifications",
    title: "Clash of Clans Upgrade Widgets & Notifications | Clash One",
    description: "Learn how to add Clash One widgets to your Android home screen and troubleshoot upgrade completion notifications."
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Clash One",
    description: "Learn how Clash One handles account, village, diagnostic, and app usage information."
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | Clash One",
    description: "Read the terms that apply when you use the Clash One companion app."
  },
  {
    path: "/apps/clash-one/delete-account",
    title: "Delete Your Clash One Account",
    description: "Instructions for deleting your Clash One account and associated personal data."
  },
  {
    path: "/faq",
    title: "FAQ | Clash One",
    description: "Answers about importing village data, managing accounts, widgets, notifications, and Clash One accounts."
  },
  {
    path: "/support",
    title: "Support | Clash One",
    description: "Get help with Clash One imports, accounts, Android widgets, notifications, and privacy requests."
  },
  {
    path: "/404",
    title: "Page not found | Clash One",
    description: "The page you requested could not be found.",
    noIndex: true
  }
];

const template = await readFile(join(outputDirectory, "index.html"), "utf8");
const escapeAttribute = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const route of routes) {
  const canonical = new URL(route.path, siteUrl).toString();
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(route.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeAttribute(route.description)}" />`)
    .replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${route.noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeAttribute(route.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeAttribute(route.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeAttribute(route.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeAttribute(route.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`);

  const destination = route.path === "/" ? join(outputDirectory, "index.html") : join(outputDirectory, route.path.slice(1), "index.html");
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
}

console.log(`Generated SEO-ready HTML entry points for ${routes.length} routes.`);
