import { useEffect } from "react";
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
import { APP_BASE_PATH } from "./routes";
import "./styles/site.css";

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  useEffect(() => {
    if (pathname === "/") {
      window.location.replace(`${APP_BASE_PATH}/`);
    }
  }, [pathname]);

  if (pathname === "/") {
    return null;
  }

  const isLegacyDeletionPath =
    pathname === "/delete-account" ||
    pathname === "/apps/clash-one/delete-account";
  const isAppPath = pathname === APP_BASE_PATH || pathname.startsWith(`${APP_BASE_PATH}/`);

  if (!isAppPath && !isLegacyDeletionPath) {
    return <NotFoundPage />;
  }

  const path = isLegacyDeletionPath
    ? "/delete-account"
    : pathname.slice(APP_BASE_PATH.length) || "/";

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
