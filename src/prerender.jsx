import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
export { getSeo, seoByPath } from "./seo.js";

export function render(path) {
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>);
}
