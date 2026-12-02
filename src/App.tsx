import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { FeaturesPage } from "./pages/FeaturesPage";
import { AboutPage } from "./pages/AboutPage";
import { GuidesPage } from "./pages/GuidesPage";
import { GuideDetailPage } from "./pages/GuideDetailPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "./pages/TermsOfServicePage";
import { DeleteAccountPage } from "./pages/DeleteAccountPage";
import { FaqPage } from "./pages/FaqPage";
import { SupportPage } from "./pages/SupportPage";
import "./styles/site.css";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  switch (path) {
    case "/":
      return <HomePage />;
    case "/features":
      return <FeaturesPage />;
    case "/about":
      return <AboutPage />;
    case "/guides":
      return <GuidesPage />;
    case "/privacy-policy":
      return <PrivacyPolicyPage />;
    case "/terms-of-service":
      return <TermsOfServicePage />;
    case "/delete-account":
    case "/apps/clash-one/delete-account":
      return <DeleteAccountPage />;
    case "/faq":
      return <FaqPage />;
    case "/support":
      return <SupportPage />;
    case "/404":
      return <NotFoundPage />;
    default:
      if (path.startsWith("/guides/")) {
        return <GuideDetailPage slug={decodeURIComponent(path.slice("/guides/".length))} />;
      }
      return <NotFoundPage />;
  }
}

export default App;
