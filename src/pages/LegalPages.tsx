import { ContentPage } from "../components/layout/ContentPage";

interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

function LegalDocument({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <ContentPage eyebrow={eyebrow} pageTitle={title + " | Clash One"} title={title} description={description}>
      <article className="guide-article legal-document">
        <p className="legal-updated">Last updated: {updated}</p>
        {sections.map((section) => (
          <section className="guide-article-section" key={section.heading}>
            <div>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
              )}
            </div>
          </section>
        ))}
      </article>
    </ContentPage>
  );
}

const privacySections: LegalSection[] = [
  {
    heading: "Your privacy",
    paragraphs: [
      "Clash One is an independent companion app published by Strnge Labs. It helps players track Clash of Clans village progression, upgrades, timers, and related planning information. Some information is stored on your device; account and progression data may also be processed by authentication and cloud services when you use account and sync features.",
    ],
  },
  {
    heading: "Data we collect",
    paragraphs: ["Depending on the features you use, Clash One may process:"],
    bullets: [
      "Clash of Clans player tags and public player profile information you choose to add.",
      "Village progression, tracked upgrades, builder/research/pet information, and planner data.",
      "Account details such as email address and Clerk user identifier, plus notification preferences and reminder settings.",
      "App interaction events, event timestamps, source, selected event properties, crash reports, and diagnostic information.",
    ],
  },
  {
    heading: "What we don't do",
    paragraphs: ["We do not sell your personal information, request your Clash of Clans login credentials, or modify your Clash of Clans account or game data."],
  },
  {
    heading: "Data storage",
    paragraphs: [
      "Some app data is stored locally on your device using on-device storage and SQLite. If you create an account and use cloud features, authentication is handled by Clerk and account/progression data may be stored in Supabase so it can be synchronized. Deleting the app does not automatically delete a cloud account. Use in-app account deletion or the public account deletion request page to request deletion.",
    ],
  },
  {
    heading: "Services that process data",
    paragraphs: [
      "We use service providers to operate the app. Clerk processes account authentication and identity data. Supabase may store account and progression records for cloud synchronization. PostHog processes app usage events and event properties to help us understand product usage. Sentry processes crash and diagnostic reports to help identify failures, and may process feedback text or contact details if you choose to submit in-app feedback. Google AdMob serves and measures advertisements. RevenueCat and the app store process purchase and entitlement information. These providers process information under their own terms and privacy policies.",
      "Clash One may retrieve public game and player information from the official Clash of Clans API. We do not ask for or receive your Supercell account password, and we do not modify your Clash of Clans account.",
    ],
  },
  {
    heading: "App permissions",
    paragraphs: [
      "Notifications are used to alert you when upgrades complete. File access is used only for importing player JSON files.",
    ],
  },
  {
    heading: "Children's privacy",
    paragraphs: [
      "We don't knowingly collect information from children under 13. If we become aware of such collection, we will delete the information immediately.",
    ],
  },
  {
    heading: "Advertising",
    paragraphs: [
      "Clash One may display advertisements through Google AdMob. Depending on your device, consent choices, and ad configuration, Google may process advertising identifiers, device information, approximate location, and ad interaction information. Purchases and entitlements may be managed by RevenueCat and the relevant app store.",
    ],
  },
  {
    heading: "Policy changes",
    paragraphs: [
      "We may update this privacy policy occasionally. Changes will be reflected here with an updated “Last Updated” date. Your continued use of the app constitutes acceptance of the new policy.",
    ],
  },
  {
    heading: "Disclaimer",
    paragraphs: [
      "This content is not affiliated with, endorsed, sponsored, or specifically approved by Supercell and Supercell is not responsible for it. For more information, see Supercell's Fan Content Policy.",
    ],
    bullets: ["Fan Content Policy: https://supercell.com/en/fan-content-policy/"],
  },
  {
    heading: "Contact us",
    paragraphs: [
      "Questions, feedback, bug reports, or privacy concerns? Contact us at support@clashwidget.online.",
    ],
  },
];

const termsSections: LegalSection[] = [
  {
    heading: "1. About Clash One",
    paragraphs: [
      "Clash One is an independent companion application published by Strnge Labs. It helps players track village progression, upgrades, timers, and related planning information. Clash One is not an official Supercell product and is not affiliated with, endorsed, sponsored, or specifically approved by Supercell.",
    ],
  },
  {
    heading: "2. Eligibility and accounts",
    paragraphs: [
      "You must be legally able to enter into these Terms in your jurisdiction. You are responsible for the accuracy of the information you provide, protecting your sign-in credentials, and activity performed through your account. Do not share verification codes or passwords. We may suspend access where necessary to protect users, the service, or our legal rights.",
    ],
  },
  {
    heading: "3. Acceptable use",
    paragraphs: [
      "Use Clash One only for lawful purposes and in accordance with Supercell's applicable terms and Fan Content Policy. Do not attempt to disrupt, reverse engineer, abuse, scrape, or compromise the app or its services; bypass access controls; submit malicious content; or use the app to infringe another person's rights.",
    ],
  },
  {
    heading: "4. Game data and availability",
    paragraphs: [
      "Clash One may retrieve public player and game information from the official Clash of Clans API and other service providers. Data can be delayed, incomplete, changed, or unavailable. Timers and progression estimates are informational tools, not guarantees. Clash One does not modify your Supercell account or game data and does not require your Supercell password.",
    ],
  },
  {
    heading: "5. Accounts, cloud sync, and deletion",
    paragraphs: [
      "If you create a Clash One account, Clerk provides authentication and Supabase may store account and progression data for cloud synchronization. Some app data also remains on your device. You can request deletion from the in-app account settings or through our public account-deletion request page. Deletion may take time to propagate to service providers and legally required records may be retained where permitted or required by law.",
    ],
  },
  {
    heading: "6. Third-party services",
    paragraphs: [
      "The app may rely on third-party services for authentication, cloud storage, crash reporting, analytics, advertising, and purchase management, including Clerk, Supabase, Sentry, PostHog, Google AdMob, and RevenueCat. Those services process data under their own terms and privacy policies. Their availability and operation are outside our direct control.",
    ],
  },
  {
    heading: "7. Ads and purchases",
    paragraphs: [
      "The app may display advertisements and offer optional paid features. Purchases are processed by the applicable app store and purchase-management provider. Pricing, taxes, billing, refunds, and subscription management are governed by the store's applicable terms and the offer shown at purchase. We do not receive or store your full payment-card details.",
    ],
  },
  {
    heading: "8. Intellectual property and fan content",
    paragraphs: [
      "Clash One's original app code, branding, and materials belong to Strnge Labs or their respective rights holders. Clash of Clans names, game assets, and related intellectual property belong to Supercell. Our use of game-related references is intended to comply with the Supercell Fan Content Policy.",
      "Fan Content Policy: https://supercell.com/en/fan-content-policy/",
    ],
  },
  {
    heading: "9. Disclaimer and limitation",
    paragraphs: [
      "Clash One is provided on an 'as available' basis. To the extent permitted by law, we disclaim warranties regarding uninterrupted availability, accuracy, or fitness for a particular purpose. To the extent permitted by law, Strnge Labs will not be liable for indirect, incidental, special, or consequential loss arising from use of the app. Nothing in these Terms limits rights that cannot lawfully be excluded.",
    ],
  },
  {
    heading: "10. Changes and contact",
    paragraphs: [
      "We may update these Terms as the app or applicable requirements change. We will update the date shown below when we do. Continued use after an updated version takes effect constitutes acceptance where permitted by law. For questions or legal requests, contact support@clashwidget.online.",
    ],
  },
];

export function PrivacyPolicyPage() {
  return <LegalDocument eyebrow="LEGAL · PRIVACY" title="Privacy Policy" description="How Clash One handles information when you use the app and its connected services." updated="30 November 2026" sections={privacySections} />;
}

export function TermsOfServicePage() {
  return <LegalDocument eyebrow="LEGAL · TERMS" title="Terms of Service" description="The terms that apply when you use Clash One." updated="30 November 2026" sections={termsSections} />;
}

export function DeleteAccountPage() {
  return (
    <ContentPage
      eyebrow="ACCOUNT · DATA CONTROL"
      pageTitle="Request Account Deletion | Clash One"
      title="Request account deletion"
      description="You can request deletion of your Clash One account and associated cloud data even if you no longer have access to the app."
    >
      <article className="guide-article legal-document">
        <p>To request deletion, send an email from the address registered to your Clash One account.</p>
        <section className="guide-article-section">
          <div>
            <h2>How to request deletion</h2>
            <ol>
              <li>Send the request from the email address registered to your Clash One account.</li>
              <li>Use the subject “Clash One account deletion request”. Do not include your password or verification codes.</li>
              <li>We may ask you to verify account ownership before processing the request.</li>
              <li>We aim to process verified requests within 30 days. Some records may be retained where required by law or to resolve security, fraud, or financial obligations.</li>
            </ol>
            <p><a href="mailto:support@clashwidget.online?subject=Clash%20One%20account%20deletion%20request">Email support@clashwidget.online</a></p>
          </div>
        </section>
        <p>If you can still sign in, open Settings → About → Request account deletion to use the same email request process. This does not delete the account automatically. Uninstalling the app does not itself delete a cloud account.</p>
      </article>
    </ContentPage>
  );
}
