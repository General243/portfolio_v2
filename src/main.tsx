import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "@fontsource-variable/archivo/wdth.css";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <App />
  </BrowserRouter>
);

// Les pages générées au build contiennent déjà leur HTML ; le serveur de développement non.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
