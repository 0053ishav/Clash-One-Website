import { useState, type FormEvent } from "react";
import { ContentPage } from "../components/layout/ContentPage";

const SUPPORT_EMAIL = "support@clashwidget.online";

export function DeleteAccountPage() {
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [playerTag, setPlayerTag] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent("Clash One account deletion request");
    const body = encodeURIComponent(
      [
        "I am requesting deletion of my Clash One account and associated personal data.",
        "",
        `Registered email address: ${registeredEmail.trim()}`,
        `Player tag (optional): ${playerTag.trim() || "Not provided"}`,
        "",
        "I understand that account deletion is permanent."
      ].join("\\n")
    );

    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <ContentPage
      eyebrow="CLASH ONE · ACCOUNT"
      pageTitle="Delete Your Clash One Account"
      title={<>Your data. <em>Your choice.</em></>}
      description="This page explains how to permanently delete your Clash One account and the data associated with it."
    >
      <article className="legal-article deletion-article">
        <section className="legal-section">
          <h2>Clash One account and data deletion</h2>
          <p>Clash One is developed by Strnge Labs. You can delete your account directly from inside the Clash One app, or submit a request below if you cannot access the app.</p>
        </section>

        <section className="legal-section">
          <h2>What gets deleted</h2>
          <p>When your account deletion is processed, the request covers the following information associated with your account, where applicable:</p>
          <ul className="support-checklist">
            <li>Your Clerk account and authentication identity.</li>
            <li>Cloud-synced player progression and account data.</li>
            <li>Local app data associated with the account, where applicable.</li>
            <li>Other personal data associated with your account.</li>
          </ul>
          <p>Some records may be retained where required by law or where necessary for legitimate security, fraud-prevention, or financial-record purposes. Any retained data will be limited to that purpose.</p>
        </section>

        <section className="legal-section">
          <h2>Delete your account in the app</h2>
          <p>If you can open Clash One, use the <strong>Delete Account</strong> button in the app and follow its confirmation steps. This action starts account deletion directly; it is not just an email request. Account deletion is permanent.</p>
        </section>

        <section className="legal-section deletion-form-section">
          <h2>Cannot access the app?</h2>
          <p>Submit an account deletion request using the form. Your email app will open with the request details filled in. Review the message and send it to our support team.</p>
          <form className="deletion-form" onSubmit={handleSubmit}>
            <label htmlFor="deletion-email">Registered email address <span aria-hidden="true">*</span></label>
            <input
              id="deletion-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={registeredEmail}
              onChange={(event) => setRegisteredEmail(event.target.value)}
              placeholder="The email linked to your Clash One account"
            />

            <label htmlFor="deletion-player-tag">Player tag <span className="optional-label">(optional)</span></label>
            <input
              id="deletion-player-tag"
              name="playerTag"
              type="text"
              value={playerTag}
              onChange={(event) => setPlayerTag(event.target.value)}
              placeholder="#PLAYER_TAG"
            />

            <label className="deletion-confirmation">
              <input
                type="checkbox"
                required
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
              />
              <span>I understand that account deletion is permanent.</span>
            </label>

            <button className="button button-primary deletion-submit" type="submit" disabled={!confirmed}>
              Prepare deletion request <span aria-hidden="true">↗</span>
            </button>
          </form>
          <p className="legal-contact">Prefer email? Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
        </section>

        <section className="legal-section">
          <h2>What happens next?</h2>
          <ol className="support-steps">
            <li>We verify that you own the account using the registered email address and, if needed, additional information.</li>
            <li>After verification, we process deletion of the Clerk identity and associated cloud account and progression data.</li>
            <li>We send a confirmation to your registered email when processing is complete.</li>
          </ol>
          <p>We aim to process verified requests within 30 days. If a request requires additional verification or more time, we will let you know.</p>
        </section>
      </article>
    </ContentPage>
  );
}
