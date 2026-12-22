import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { renderHead } from "./seo/head";
import { allPaths, getSeo } from "./seo/seo";

export { allPaths, getSeo };

/** Utilisé par scripts/prerender.mjs pour produire une page HTML complète par adresse. */
export const render = (path: string) => {
  const seo = getSeo(path);
  return {
    lang: seo.lang,
    head: renderHead(seo),
    html: renderToString(
      <StaticRouter location={path}>
        <App />
      </StaticRouter>,
    ),
  };
};
