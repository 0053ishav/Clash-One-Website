import { ContentPage } from "../components/layout/ContentPage";

const sections = [
  ["1. About Clash One", "Clash One is an independent companion application published by Strnge Labs. It helps players track village progression, upgrades, timers, and related planning information. Clash One is not an official Supercell product and is not affiliated with, endorsed, sponsored, or specifically approved by Supercell."],
  ["2. Eligibility and accounts", "You must be legally able to enter into these Terms in your jurisdiction. You are responsible for the accuracy of information you provide, protecting your sign-in credentials, and activity performed through your account. Do not share verification codes or passwords. We may suspend access where reasonably necessary to protect users, the service, or our legal rights."],
  ["3. Acceptable use", "Use Clash One only for lawful purposes and in accordance with applicable Supercell terms and the Supercell Fan Content Policy. Do not attempt to disrupt, reverse engineer, abuse, scrape, or compromise the app or its services; bypass access controls; submit malicious content; or use the app to infringe another person's rights."],
  ["4. Game data and availability", "Clash One may retrieve public player and game information from the official Clash of Clans API and may use village data that you import. The API does not expose every game detail or active upgrade timer. Data can be delayed, incomplete, changed, or unavailable. Timers and progression estimates are informational tools, not guarantees. Clash One does not modify your Supercell account or game data and does not require your Supercell password."],
  ["5. Accounts, cloud sync, and deletion", "If you create a Clash One account, Clerk provides authentication. If you use cloud sync, selected account and progression data is transmitted to and stored in Supabase to synchronize app data across supported sessions or devices. Some app data also remains on your device. Uninstalling the app does not delete your account or cloud data. You can request deletion through the in-app account settings or our account deletion page. Deletion may take time to propagate to service providers; limited backups, security records, and records may be retained for periods permitted or required by law."],
  ["6. Third-party services", "The app uses third-party providers for distinct purposes: Clerk for account authentication; Supabase for cloud database and synchronization; PostHog for app usage analytics; Sentry for crash, error, and diagnostic reporting; Google AdMob for advertising when ads are enabled; and RevenueCat plus the relevant app store for purchase and entitlement management. Each provider processes relevant information under its own terms and privacy policy. The optional diagnostic attachment and consent in the support form are separate from the app's analytics and crash-reporting integrations described in our Privacy Policy. Provider availability, security practices, and operations are outside our direct control."],
  ["7. Ads and purchases", "The app may display advertisements and offer optional paid features. Purchases are processed by the applicable app store and purchase-management provider. Pricing, taxes, billing, refunds, and subscription management are governed by the store's applicable terms and the offer shown at purchase. We do not receive or store your full payment-card details."],
  ["8. Intellectual property and fan content", "Clash One's original app code, branding, and materials belong to Strnge Labs or their respective rights holders. Clash of Clans names, game assets, and related intellectual property belong to Supercell. Our use of game-related references is intended to comply with the Supercell Fan Content Policy."],
  ["9. Disclaimer and limitation", "Clash One is provided on an 'as available' basis. Game data, official API responses, cloud synchronization, notifications, widgets, ads, analytics, and third-party integrations may be delayed, interrupted, incomplete, or unavailable. Timers and progression estimates are informational and may not match in-game state. To the extent permitted by law, we disclaim warranties regarding uninterrupted availability, accuracy, or fitness for a particular purpose. To the extent permitted by law, Strnge Labs will not be liable for indirect, incidental, special, or consequential loss arising from use of the app. Nothing in these Terms limits rights that cannot lawfully be excluded."],
  ["10. Changes and contact", "We may update these Terms as the app or applicable requirements change. We will update the date shown below when we do. Continued use after an updated version takes effect constitutes acceptance where permitted by law. For questions or legal requests, contact strngeapps@gmail.com."]
] as const;

export function TermsOfServicePage() {
  return (
    <ContentPage
      eyebrow="CLASH ONE · LEGAL"
      pageTitle="Terms of Service | Clash One"
      title="Terms of Service"
      description="The terms that apply when you use the Clash One companion app."
    >
      <article className="legal-article">
        <p className="legal-updated">Last updated: 2 December 2026</p>
        {sections.map(([heading, body]) => (
          <section className="legal-section" key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
        <p className="legal-contact">Clash One support: <a href="mailto:support@clashwidget.online?subject=Clash%20One%20Support">support@clashwidget.online</a>. Legal and Strnge Labs enquiries: <a href="mailto:strngeapps@gmail.com?subject=Clash%20One%20Legal%20Question">strngeapps@gmail.com</a></p>
        <p className="legal-reference">See the <a href="https://supercell.com/en/fan-content-policy/" target="_blank" rel="noreferrer">Supercell Fan Content Policy</a> and the <a href="https://developer.clashofclans.com/" target="_blank" rel="noreferrer">Clash of Clans API documentation</a>.</p>
      </article>
    </ContentPage>
  );
}
