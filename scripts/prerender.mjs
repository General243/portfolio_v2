// Génère une page HTML par adresse, la page 404 et le sitemap, après `vite build`.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const ssr = resolve("dist-ssr");
const { allPaths, getSeo, render } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);

const template = await readFile(join(dist, "index.html"), "utf8");
const SEO = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO.test(template) || !template.includes(ROOT)) {
  throw new Error("index.html : repères <!--seo--> ou #root introuvables.");
}

// La police latine sert dès le premier affichage : on la précharge.
const font = (await readdir(join(dist, "assets"))).find((f) => /^archivo-latin-(?!ext).*normal.*\.woff2$/.test(f));
const preload = font
  ? `\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`
  : "";

const page = ({ lang, head, html }) =>
  template
    .replace(/<html lang="[^"]*"/, () => `<html lang="${lang}"`)
    .replace(SEO, () => head + preload)
    .replace(ROOT, () => `<div id="root">${html}</div>`);

const paths = allPaths();
for (const path of paths) {
  const file = join(dist, path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(render(path)));
}

// La 404 est rendue dans le navigateur, dans la langue de l'adresse demandée.
await writeFile(join(dist, "404.html"), page({ ...render("/404"), html: "" }));

const urls = paths.map((path) => {
  const { canonical, alternates } = getSeo(path);
  const links = alternates
    .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
    .join("");
  return `  <url>\n    <loc>${canonical}</loc>${links}\n  </url>`;
});
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
);

await rm(ssr, { recursive: true, force: true });
console.log(`${paths.length} pages générées, plus 404.html et sitemap.xml.`);
