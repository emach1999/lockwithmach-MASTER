import { readFile, writeFile } from "node:fs/promises";
import { render, getSeo, seoByPath } from "../dist-ssr/prerender.js";

const template = await readFile("dist/index.html", "utf8");
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const routes = Object.keys(seoByPath);
for (const route of [...routes, "/404"]) {
  const seo = getSeo(route);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(seo.title)}</title>`);
  for (const [attribute, name, value] of [
    ["name", "description", seo.description],
    ["name", "robots", seo.robots],
    ["property", "og:url", seo.canonicalUrl],
    ["property", "og:title", seo.title],
    ["property", "og:description", seo.description],
    ["name", "twitter:title", seo.title],
    ["name", "twitter:description", seo.description],
  ]) {
    html = html.replace(new RegExp(`<meta ${attribute}="${name}" content="[^"]*"[^>]*>`),
      () => `<meta ${attribute}="${name}" content="${escape(value)}" />`);
  }
  html = html.replace(/<link rel="canonical" href="[^"]*"[^>]*>/,
    route === "/404" ? "" : `<link rel="canonical" href="${escape(seo.canonicalUrl)}" />`);
  html = html.replace('<div id="root"></div>', () =>
    `<div id="root" data-prerender-path="${escape(route)}">${render(route)}</div>`);
  const file = route === "/" ? "dist/index.html" : `dist${route}.html`;
  await writeFile(file, html);
  console.log(`Pre-rendered ${route} → ${file}`);
}
