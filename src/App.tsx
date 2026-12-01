import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import "./styles/site.css";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return path === "/" ? <HomePage /> : <NotFoundPage />;
}

export default App;
