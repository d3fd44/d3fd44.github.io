import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Import global Tailwind styles BEFORE App so `@layer theme, base, components, utilities`
// is registered first (otherwise component CSS files declare `@layer components` below `@layer base`).
import "@/style/global.css";
import App from "@/App";

// Mounts the React component tree into `<div id="root">` from index.html.
// `StrictMode` runs extra dev-only checks (like double-invoking effects) to surface bugs early.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
