import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/main.css";

const rootEl = document.getElementById("root");
const hasSsrMarkup = rootEl && rootEl.firstElementChild !== null;

const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (hasSsrMarkup) {
  hydrateRoot(rootEl, appTree);
} else if (rootEl) {
  createRoot(rootEl).render(appTree);
}
