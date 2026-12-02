import { ContentPage } from "../components/layout/ContentPage";
import { APP_ROUTES } from "../routes";

interface PolicySection {
  heading: string;
  paragraphs: string[];
  link?: { href: string; label: string };
}

const sections: PolicySection[] = [
  {
    heading: "1. About this policy",
    paragraphs: [
      "Clash One is an independent companion app published by Strnge Labs. It helps players track Clash of Clans village progression, upgrades, timers, and related planning information. This policy explains what information the app processes, why it is processed, and the choices available to you.",
      "Some information stays on your device. Clerk processes authentication and account identity information when you create an account. When you use cloud sync, selected account and progression information is transmitted to and stored by Supabase for synchronization."
    ]
  },
  {
    heading: "2. Information we process",
    paragraphs: [
      "Depending on the features you use, Clash One may process Clash of Clans player tags and public player profile information you choose to add; village progression, tracked upgrades, builder, research and pet information, and planner data; account details such as your email address and Clerk user identifier; notification preferences and reminder settings; app interaction events, event timestamps, event source and selected event properties; crash, error and performance diagnostics; advertising and ad interaction information where ads are enabled; purchase and entitlement status; and information you choose to provide in support requests, including contact details, message text, and screenshots."
    ]
  },
  {
    heading: "3. How information is stored",
    paragraphs: [
      "Some app data is stored locally on your device using on-device storage and SQLite. Clerk provides account authentication and processes account identifiers and related sign-in/security information. When you use cloud sync, selected account and progression data is sent to Supabase and stored there for synchronization across supported sessions or devices. Uninstalling the app does not automatically delete your Clerk account or cloud data. Use the in-app account deletion option or the account deletion page to request deletion. Deletion may take time to propagate to service providers; limited backups, security records, and records we must retain may persist for periods permitted or required by law."
    ]
  },
  {
    heading: "4. Service providers and game data",
    paragraphs: [
      "Clash One uses the following service providers for distinct purposes:\n\n• Clerk provides account authentication and processes account identifiers, sign-in information, and related security metadata.\n• Supabase provides cloud database and synchronization infrastructure for selected account and progression data when you use cloud sync.\n• PostHog processes app interaction events, timestamps, event source, and selected event properties to help us understand feature usage and improve the app. This analytics integration is separate from the optional diagnostic attachment in the support form.\n• Sentry processes crash reports, errors, and diagnostic/performance information to help us detect and investigate technical problems. The app initializes Sentry with default PII collection disabled, but information included in an error, stack trace, or app context may still be processed. This crash-reporting integration is separate from the optional diagnostic attachment in the support form.\n• Google AdMob may serve and measure advertisements when ads are enabled. Depending on the ad format, device/platform settings, applicable consent choices, and Google’s configuration, AdMob may process advertising identifiers, device and app information, approximate location signals, and ad interaction data.\n• RevenueCat and the relevant app store process purchase, subscription, and entitlement information.\n\nThese providers process information under their own terms and privacy policies. Processing may involve infrastructure outside your country, subject to the providers’ safeguards and applicable law.",
      "Clash One may retrieve public game and player information from the official Clash of Clans API. The API only exposes the data made available by Supercell; it does not provide every village detail or active upgrade timer. Clash One may use imported village data and locally tracked information for progression features. We do not ask for your Supercell password or modify your Clash of Clans account."
    ]
  },
  {
    heading: "5. Permissions and advertising",
    paragraphs: [
      "Notifications are used to alert you about tracked upgrade completions. File access is used for importing player JSON files. You can manage permissions through Android settings.",
      "Clash One may display advertisements through Google AdMob. Depending on the ad format, device/platform settings, applicable consent choices, and Google’s configuration, AdMob may process advertising identifiers, device and app information, approximate location signals, and ad interaction information. You can manage available advertising and privacy choices through device or in-app controls where provided. Purchases and entitlements may be managed by RevenueCat and the relevant app store."
    ]
  },
  {
    heading: "6. How we use information",
    paragraphs: [
      "We use information to provide account and village tracking features; authenticate you and synchronize selected data when cloud sync is used; deliver notifications you configure; understand app usage; detect, prevent, and diagnose crashes and technical issues; serve and measure advertisements where enabled; manage purchases and entitlements; and respond to support requests."
    ]
  },
  {
    heading: "7. Support requests and optional diagnostics",
    paragraphs: [
      "When you submit a support request, we process the category you select, your message, any reply email address you provide, and screenshots you choose to attach. The support form separately offers an option to include diagnostic information. You can review the diagnostic report before sending and turn off its inclusion. The form requires an affirmative consent checkbox before a request can be submitted. If you do not include diagnostics, your message and any contact details or screenshots you choose to send are still processed to investigate and respond to your request.",
      "If you leave diagnostic information enabled, the support report may include your app version and build number, Android package, platform and operating system version, device manufacturer, brand, model and type, physical-device status, installation time, timezone and language, number of player profiles stored locally, notification preference and permission status, most recent JSON sync time, premium entitlement status, RevenueCat configuration and entitlement status, and report timestamp. The report is designed not to include player tags, account identifiers, passwords, or authentication tokens. Screenshots and message text are separate user-submitted content and may contain information visible in the image or message."
    ]
  },
  {
    heading: "8. Your choices and account deletion",
    paragraphs: [
      "You can manage app permissions through Android settings. If you use account features, you can request deletion of your Clash One account and associated cloud data from Settings → About → Request account deletion, or by following the instructions on our account deletion page. We may verify account ownership before processing a request and aim to process verified requests within 30 days. Some records may be retained where required by law or to resolve security, fraud, or financial obligations."
    ],
    link: { href: APP_ROUTES.deleteAccount, label: "Read the account deletion instructions" }
  },
  {
    heading: "9. Children's privacy",
    paragraphs: [
      "We do not knowingly collect information from children under 13. If we become aware that such information has been collected, we will take steps to delete it."
    ]
  },
  {
    heading: "10. Data security and retention",
    paragraphs: [
      "We use the storage and security controls provided by our app architecture and service providers. No method of electronic storage or transmission is completely secure. Information is retained for as long as needed to provide the features you use, meet legal obligations, resolve disputes, and enforce our agreements. Retention periods can vary by data type and provider."
    ]
  },
  {
    heading: "11. Changes and contact",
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
