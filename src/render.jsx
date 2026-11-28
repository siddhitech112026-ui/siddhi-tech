import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import * as pages from "./Pages";
import Contact from "./Contact";
export { metadata, paths } from "./meta";
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App pages={pages} Contact={Contact} />
    </StaticRouter>,
  );
}
