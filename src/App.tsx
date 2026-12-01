import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { FeaturesPage } from "./pages/FeaturesPage";
import { AboutPage } from "./pages/AboutPage";
import { GuidesPage } from "./pages/GuidesPage";
import { GuideDetailPage } from "./pages/GuideDetailPage";
import "./styles/site.css";
import "./styles/villager-companion.css";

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
    default:
      if (path.startsWith("/guides/")) {
        return <GuideDetailPage slug={decodeURIComponent(path.slice("/guides/".length))} />;
      }
      return <NotFoundPage />;
  }
}

export default App;
