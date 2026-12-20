import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/inter/latin-400.css";
import "./style.css";
import "./pricing.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-600.css";
import "@fontsource/outfit/latin-700.css";
import "./beyond.css";
import "./motion/royal.css";
import App from "./App";
async function start() {
  const root = document.getElementById("root");
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const pages = ["/", "/contact", "/quotation", "/ui-demo"].includes(path)
    ? undefined
    : await import("./Pages");
  const app = (
    <BrowserRouter>
      <App pages={pages} />
    </BrowserRouter>
  );
  if (root.dataset.route === path && !location.search) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
start();
