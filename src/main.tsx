import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "@/App";
import "@/style/global.css";

// Mounts the React component tree into `<div id="root">` from index.html.
// `StrictMode` runs extra dev-only checks (like double-invoking effects) to surface bugs early.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
