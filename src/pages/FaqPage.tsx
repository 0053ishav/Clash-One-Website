import { ContentPage } from "../components/layout/ContentPage";
import { APP_ROUTES } from "../routes";

const questions = [
  {
    question: "What is Clash One?",
    answer: "Clash One is an independent Android companion for organizing Clash of Clans accounts and tracking village progression, upgrades, timers, and related information."
  },
  {
    question: "Is Clash One an official Supercell app?",
    answer: "No. Clash One is published by Strnge Labs and is not affiliated with, endorsed, sponsored, or specifically approved by Supercell."
  },
  {
    question: "Where can I download Clash One?",
    answer: "Clash One is available on Google Play for Android."
  },
  {
    question: "Does Clash One sync every upgrade automatically from the Clash of Clans API?",
    answer: "No. The official API exposes public player and game information, but it does not expose every building level or active upgrade timer. Clash One combines supported API information with village data you import and progression information tracked by the app."
  },
  {
    question: "How do I keep my village data up to date?",
    answer: "Import a fresh village JSON export after meaningful progression changes, such as starting or completing upgrades or using boosts. Check the import guide for the current workflow."
  },
  {
    question: "Can I manage more than one Clash of Clans account?",
    answer: "Yes. Clash One supports multiple accounts. Add and import each village separately, and check the selected account before importing to keep progression data correctly separated."
  },
  {
    question: "Why is a widget or notification not updating?",
    answer: "Widgets and notifications depend on the data available to Clash One and Android background execution. Import fresh village data after changes, check notification permission, and review battery or background restrictions if alerts are delayed."
  },
  {
    question: "Does Clash One need my Supercell password?",
    answer: "No. Clash One does not ask for your Clash of Clans login credentials and does not modify your Supercell account."
  },
  {
    question: "How do I delete my Clash One account?",
    answer: "Open Settings → About → Request account deletion in the app, or follow the instructions on the account deletion page. We may verify account ownership and aim to process verified requests within 30 days."
  },
  {
    question: "How can I contact support?",
    answer: "For Clash One app support, email support@clashwidget.online. For company or Strnge Labs enquiries, email strngeapps@gmail.com. Include your app version and Android version where relevant, but never send passwords or verification codes."
  }
];

export function FaqPage() {
  return (
    <ContentPage
      eyebrow="CLASH ONE · HELP"
      pageTitle="FAQ | Clash One"
      title={<>Questions, <em>answered.</em></>}
      description="Quick answers about importing village data, account tracking, widgets, notifications, and your Clash One account."
    >
      <section className="faq-list" aria-label="Frequently asked questions">
        {questions.map((item, index) => (
          <details className="faq-item" key={item.question}>
            <summary>
              <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.question}</span>
              <span className="faq-toggle" aria-hidden="true">+</span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>
      <section className="content-cta faq-cta">
        <div>
          <span className="section-eyebrow">STILL NEED A HAND?</span>
          <h2>We can help you get back on track.</h2>
        </div>
        <a className="button button-primary" href={APP_ROUTES.support}>Contact support <span aria-hidden="true">↗</span></a>
      </section>
    </ContentPage>
  );
}
