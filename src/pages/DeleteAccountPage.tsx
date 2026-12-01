import { ContentPage } from "../components/layout/ContentPage";

const SUPPORT_EMAIL = "support@clashwidget.online";
const subject = encodeURIComponent("Clash One account deletion request");
const body = encodeURIComponent(
  "Please delete my Clash One account and associated cloud data.\n\nRegistered email address: \nI understand that this request will be verified before processing."
);

export function DeleteAccountPage() {
  return (
    <ContentPage
      eyebrow="CLASH ONE · ACCOUNT"
      pageTitle="Delete Your Clash One Account"
      title="Request account deletion"
      description="You can request deletion of your Clash One account and associated cloud data, even if you can no longer access the app."
    >
      <article className="legal-article deletion-article">
        <section className="legal-section">
          <h2>How to request deletion</h2>
          <ol className="support-steps">
            <li>Send the request from the email address registered to your Clash One account.</li>
            <li>Use the subject “Clash One account deletion request”. Include the registered email address in the message.</li>
            <li>We may ask you to verify account ownership before processing the request. Never send your password or verification codes.</li>
            <li>We aim to process verified requests within 30 days. Some records may be retained where required by law or to resolve security, fraud, or financial obligations.</li>
          </ol>
          <a className="button button-primary legal-action" href={`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`}>
            Email deletion request <span aria-hidden="true">↗</span>
          </a>
          <p className="legal-contact">Or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
        </section>
        <section className="legal-section">
          <h2>Request from inside the app</h2>
          <p>If you can still sign in, open <strong>Settings → About → Request account deletion</strong>. The app opens an email request; it does not delete the account automatically.</p>
        </section>
        <section className="legal-section">
          <h2>What deletion means</h2>
          <p>The request covers your Clash One account and associated cloud data. Some app information may remain on your device until you remove it. Uninstalling Clash One does not itself delete a cloud account. Certain records may be retained where required or permitted by law.</p>
        </section>
      </article>
    </ContentPage>
  );
}
