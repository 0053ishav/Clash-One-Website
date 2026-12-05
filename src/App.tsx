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
import { APP_ROUTES } from "./routes";
import "./styles/site.css";

const LEGACY_BASE_PATHS = ["/apps/clashone", "/apps/clash-one"];

function getLegacyRedirectPath(pathname: string): string | null {
  for (const legacyBasePath of LEGACY_BASE_PATHS) {
    if (pathname === legacyBasePath || pathname.startsWith(`${legacyBasePath}/`)) {
      return pathname.slice(legacyBasePath.length) || "/";
    }
  }

  const legacyRoutes: Record<string, string> = {
    "/privacy": APP_ROUTES.privacy,
    "/terms": APP_ROUTES.terms,
  };

  if (legacyRoutes[pathname]) return legacyRoutes[pathname];
  return null;
}

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const redirectPath = getLegacyRedirectPath(pathname);
    if (redirectPath) {
      window.location.replace(`${redirectPath}${window.location.search}${window.location.hash}`);
    }
  }, [pathname]);

  if (getLegacyRedirectPath(pathname)) return null;

  switch (pathname) {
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
      if (pathname.startsWith("/guides/")) {
        return <GuideDetailPage slug={decodeURIComponent(pathname.slice("/guides/".length))} />;
      }
      return <NotFoundPage />;
  }
}

export default App;
