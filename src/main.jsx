import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { preloadRouteModule } from "./routes/lazyPages.js";
import "./styles/main.css";

async function bootstrap() {
  const root = document.getElementById("root");
  if (!root) return;

  await preloadRouteModule(window.location.pathname);

  const tree = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (root.hasChildNodes()) {
    hydrateRoot(root, tree);
  } else {
    createRoot(root).render(tree);
  }
}

bootstrap();
