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
import { APP_BASE_PATH, APP_ROUTES } from "./routes";
import "./styles/site.css";

const LEGACY_BASE_PATH = "/apps/clashone";

function getLegacyRedirectPath(pathname: string): string | null {
  if (pathname === "/") return APP_ROUTES.home;

  if (pathname === LEGACY_BASE_PATH || pathname.startsWith(`${LEGACY_BASE_PATH}/`)) {
    return `${APP_BASE_PATH}${pathname.slice(LEGACY_BASE_PATH.length)}`;
  }

  const legacyRoutes: Record<string, string> = {
    "/features": APP_ROUTES.features,
    "/about": APP_ROUTES.about,
    "/guides": APP_ROUTES.guides,
    "/privacy": APP_ROUTES.privacy,
    "/privacy-policy": APP_ROUTES.privacy,
    "/terms": APP_ROUTES.terms,
    "/terms-of-service": APP_ROUTES.terms,
    "/delete-account": APP_ROUTES.deleteAccount,
    "/faq": APP_ROUTES.faq,
    "/support": APP_ROUTES.support,
  };

  if (legacyRoutes[pathname]) return legacyRoutes[pathname];
  if (pathname.startsWith("/guides/")) return `${APP_ROUTES.guides}/${pathname.slice("/guides/".length)}`;

  return null;
}

function App() {
  const pathname = window.location.pathname.replace(/\\/+$/, "") || "/";
  const isAppPath = pathname === APP_BASE_PATH || pathname.startsWith(`${APP_BASE_PATH}/`);

  useEffect(() => {
    const redirectPath = getLegacyRedirectPath(pathname);
    if (redirectPath) {
      window.location.replace(`${redirectPath}${window.location.search}${window.location.hash}`);
    }
  }, [pathname]);

  if (getLegacyRedirectPath(pathname)) return null;
  if (!isAppPath) return <NotFoundPage />;

  const path = pathname.slice(APP_BASE_PATH.length) || "/";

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
