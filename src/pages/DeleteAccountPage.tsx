import { useEffect, useRef, useState, type FormEvent } from "react";
import { ContentPage } from "../components/layout/ContentPage";

const SUPPORT_EMAIL = "support@clashwidget.online";
const DELETION_ENDPOINT = "https://support.clashwidget.online/account-deletion";
const TURNSTILE_SITEKEY = "0x4AAAAAAGcjALjAory9YGMc";

interface TurnstileApi {
  render: (container: HTMLElement, options: {
    sitekey: string;
    action: string;
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; requestId: string }
  | { status: "error"; message: string };

export function DeleteAccountPage() {
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [playerTag, setPlayerTag] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });
  const isFormVisible = submission.status !== "success";

  useEffect(() => {
    let widgetId: string | undefined;
    let cancelled = false;

    function renderWidget() {
      if (cancelled || !window.turnstile || !turnstileContainerRef.current || widgetId) return;
      widgetId = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITEKEY,
        action: "account_deletion",
        callback: setTurnstileToken,
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
      turnstileWidgetIdRef.current = widgetId;
    }

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>('script[src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"]');
      const script = existingScript ?? document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.addEventListener("load", renderWidget);
      if (!existingScript) document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
      turnstileWidgetIdRef.current = null;
    };
  }, [isFormVisible]);

  function resetTurnstile() {
    setTurnstileToken("");
    if (turnstileWidgetIdRef.current) window.turnstile?.reset(turnstileWidgetIdRef.current);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!confirmed || !turnstileToken || submission.status === "submitting") return;

    setSubmission({ status: "submitting" });

    try {
      const response = await fetch(DELETION_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registeredEmail: registeredEmail.trim(),
          playerTag: playerTag.trim(),
          confirmed,
          website,
          turnstileToken,
        }),
      });

      const result: { success?: boolean; requestId?: string; error?: string } =
        await response.json();

      if (!response.ok || !result.success || !result.requestId) {
        throw new Error(result.error || "We couldn't submit your request. Please try again.");
      }

      setSubmission({ status: "success", requestId: result.requestId });
      setRegisteredEmail("");
      setPlayerTag("");
      setConfirmed(false);
      setWebsite("");
      resetTurnstile();
    } catch (error) {
      resetTurnstile();
      setSubmission({
        status: "error",
        message: error instanceof Error
          ? error.message
          : "Something went wrong. Please email our support team.",
      });
    }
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
          <p>Submit a request here. We will email your request to our support team. This form does not delete your account automatically; we verify ownership and process the request manually.</p>

          {submission.status === "success" ? (
            <div className="deletion-result deletion-result-success" role="status" aria-live="polite">
              <h3>Request submitted</h3>
              <p>Your request has been sent to our support team. Keep this reference for follow-up:</p>
              <strong>{submission.requestId}</strong>
              <p>We will contact you at the registered email address after reviewing your request.</p>
              <button className="button button-primary" type="button" onClick={() => { resetTurnstile(); setSubmission({ status: "idle" }); }}>
                Submit another request
              </button>
            </div>
          ) : (
            <form className="deletion-form" onSubmit={handleSubmit}>
              <label htmlFor="deletion-email">Registered email address <span aria-hidden="true">*</span></label>
              <input
                id="deletion-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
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
                maxLength={16}
                value={playerTag}
                onChange={(event) => setPlayerTag(event.target.value.toUpperCase())}
                placeholder="#PLAYER_TAG"
                autoCapitalize="characters"
              />

              <div className="deletion-honeypot" aria-hidden="true">
                <label htmlFor="deletion-website">Leave this field empty</label>
                <input
                  id="deletion-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div className="deletion-turnstile" ref={turnstileContainerRef} aria-label="Security verification" />

              <label className="deletion-confirmation">
                <input
                  type="checkbox"
                  required
                  checked={confirmed}
                  onChange={(event) => setConfirmed(event.target.checked)}
                />
                <span>I understand that account deletion is permanent.</span>
              </label>

              {submission.status === "error" && (
                <p className="deletion-error" role="alert">{submission.message}</p>
              )}

              <button
                className="button button-primary deletion-submit"
                type="submit"
                disabled={!confirmed || !turnstileToken || submission.status === "submitting"}
              >
                {submission.status === "submitting" ? "Submitting…" : "Submit deletion request"}
                {submission.status !== "submitting" && <span aria-hidden="true">↗</span>}
              </button>
            </form>
          )}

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
