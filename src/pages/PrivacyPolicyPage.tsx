import { ContentPage } from "../components/layout/ContentPage";

interface PolicySection {
  heading: string;
  paragraphs: string[];
  link?: { href: string; label: string };
}

const sections: PolicySection[] = [
  {
    heading: "1. About this policy",
    paragraphs: [
      "Clash One is an independent companion app published by Strnge Labs. It helps players track Clash of Clans village progression, upgrades, timers, and related planning information. This policy explains what information the app processes and how it is used.",
      "Some information stays on your device. If you create a Clash One account and use cloud features, account and progression information may also be processed by our service providers."
    ]
  },
  {
    heading: "2. Information we process",
    paragraphs: [
      "Depending on the features you use, Clash One may process Clash of Clans player tags and public player profile information you choose to add; village progression, tracked upgrades, builder, research and pet information, and planner data; account details such as your email address and Clerk user identifier; notification preferences and reminder settings; and app interaction events, event timestamps, selected event properties, crash reports, and diagnostic information."
    ]
  },
  {
    heading: "3. How information is stored",
    paragraphs: [
      "Some app data is stored locally on your device using on-device storage and SQLite. If you create an account and use cloud features, Clerk handles authentication and Supabase may store account and progression data for synchronization. Uninstalling the app does not automatically delete a cloud account."
    ]
  },
  {
    heading: "4. Service providers and game data",
    paragraphs: [
      "Clash One uses service providers to operate and improve the app. Clerk processes authentication and identity data; Supabase may store account and progression records for cloud synchronization; PostHog processes app usage events; Sentry processes crash and diagnostic reports; Google AdMob serves and measures advertisements; and RevenueCat and the relevant app store process purchase and entitlement information. These providers process information under their own terms and privacy policies.",
      "Clash One may retrieve public game and player information from the official Clash of Clans API. The API only exposes the data made available by Supercell; it does not provide every village detail or active upgrade timer. Clash One may use imported village data and locally tracked information for progression features. We do not ask for your Supercell password or modify your Clash of Clans account."
    ]
  },
  {
    heading: "5. Permissions and advertising",
    paragraphs: [
      "Notifications are used to alert you about tracked upgrade completions. File access is used for importing player JSON files. You can manage permissions through Android settings.",
      "Clash One may display advertisements through Google AdMob. Depending on your device, consent choices, and ad configuration, Google may process advertising identifiers, device information, approximate location, and ad interaction information. Purchases and entitlements may be managed by RevenueCat and the relevant app store."
    ]
  },
  {
    heading: "6. How we use information",
    paragraphs: [
      "We use information to provide account and village tracking features, synchronize data when cloud features are enabled, deliver notifications you configure, understand app usage, diagnose crashes and technical issues, serve advertisements, and manage purchases and entitlements."
    ]
  },
  {
    heading: "7. Your choices and account deletion",
    paragraphs: [
      "You can manage app permissions through Android settings. If you use account features, you can request deletion of your Clash One account and associated cloud data from Settings → About → Request account deletion, or by following the instructions on our account deletion page. We may verify account ownership before processing a request and aim to process verified requests within 30 days. Some records may be retained where required by law or to resolve security, fraud, or financial obligations."
    ],
    link: { href: "/apps/clash-one/delete-account", label: "Read the account deletion instructions" }
  },
  {
    heading: "8. Children's privacy",
    paragraphs: [
      "We do not knowingly collect information from children under 13. If we become aware that such information has been collected, we will take steps to delete it."
    ]
  },
  {
    heading: "9. Data security and retention",
    paragraphs: [
      "We use the storage and security controls provided by our app architecture and service providers. No method of electronic storage or transmission is completely secure. Information is retained for as long as needed to provide the features you use, meet legal obligations, resolve disputes, and enforce our agreements. Retention periods can vary by data type and provider."
    ]
  },
  {
    heading: "10. Changes and contact",
    paragraphs: [
      "We may update this policy as the app or applicable requirements change. We will update the date shown on this page when we do. For privacy questions or requests, contact strngeapps@gmail.com."
    ]
  }
];

export function PrivacyPolicyPage() {
  return (
    <ContentPage
      eyebrow="CLASH ONE · LEGAL"
      pageTitle="Privacy Policy | Clash One"
      title="Privacy Policy"
      description="How Clash One handles account, village, diagnostic, and app usage information."
    >
      <article className="legal-article">
        <p className="legal-updated">Last updated: 2 December 2026</p>
        {sections.map((section) => (
          <section className="legal-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.link && <a href={section.link.href}>{section.link.label} ↗</a>}
          </section>
        ))}
        <p className="legal-contact">Clash One support: <a href="mailto:support@clashwidget.online?subject=Clash%20One%20Support">support@clashwidget.online</a>. Strnge Labs privacy and company enquiries: <a href="mailto:strngeapps@gmail.com?subject=Privacy%20or%20Company%20Enquiry">strngeapps@gmail.com</a></p>
      </article>
    </ContentPage>
  );
}
