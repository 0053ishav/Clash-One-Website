import { ContentPage } from "../components/layout/ContentPage";
import { APP_ROUTES } from "../routes";

const SUPPORT_EMAIL = "support@clashwidget.online";
const COMPANY_EMAIL = "strngeapps@gmail.com";

export function SupportPage() {
  return (
    <ContentPage
      eyebrow="CLASH ONE · SUPPORT"
      pageTitle="Support | Clash One"
      title={<>Let's get your <em>village sorted.</em></>}
      description="Contact Strnge Labs for help with Clash One, imports, accounts, widgets, notifications, or privacy requests."
    >
      <section className="support-layout">
        <div className="support-card support-primary">
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2>Tell us what went wrong.</h2>
          <p>Email our support address and we’ll help you work through it.</p>
          <a className="button button-primary" href={`mailto:${SUPPORT_EMAIL}?subject=Clash%20One%20Support`}>
            Email support <span aria-hidden="true">↗</span>
          </a>
          <a className="support-email" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          <p className="support-safety">For Strnge Labs or company enquiries: <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a></p>
        </div>
        <div className="support-card">
          <span className="section-eyebrow">HELP US HELP YOU</span>
          <h2>Include these details.</h2>
          <ul className="support-checklist">
            <li>Clash One app version</li>
            <li>Your Android version and device model</li>
            <li>The steps that led to the issue</li>
            <li>A screenshot or error message, if useful</li>
          </ul>
          <p className="support-safety">Never include your password, sign-in verification codes, or other account credentials.</p>
        </div>
      </section>
      <section className="support-links">
        <a href={APP_ROUTES.guides}>Browse setup guides <span aria-hidden="true">↗</span></a>
        <a href={APP_ROUTES.faq}>Read frequently asked questions <span aria-hidden="true">↗</span></a>
        <a href={APP_ROUTES.deleteAccount}>Request account deletion <span aria-hidden="true">↗</span></a>
        <a href={APP_ROUTES.privacy}>Privacy questions <span aria-hidden="true">↗</span></a>
      </section>
    </ContentPage>
  );
}
