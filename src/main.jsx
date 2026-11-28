import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "@fontsource/geist-sans/latin-400.css";
import "@fontsource/geist-sans/latin-500.css";
import "@fontsource/syne/latin-600.css";
import "@fontsource/inter/latin-400.css";
import "./style.css";
import App from "./App";
async function start() {
  const root = document.getElementById("root");
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const pages = ["/", "/contact", "/pricing"].includes(path)
    ? undefined
    : await import("./Pages");
  const Contact =
    path === "/contact" ? (await import("./Contact")).default : undefined;
  const app = (
    <BrowserRouter>
      <App pages={pages} Contact={Contact} />
    </BrowserRouter>
  );
  if (root.dataset.route === path && !location.search) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
start();
