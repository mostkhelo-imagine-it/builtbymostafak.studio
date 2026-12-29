import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

/* Used only at build time by prerender.js: renders a route to HTML so every
 * static page carries its full text, not just an empty root for JS to fill. */
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
