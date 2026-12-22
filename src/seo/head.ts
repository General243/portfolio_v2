import { site } from "@/config/site";
import type { Seo } from "./seo";

type Tag = { tag: "meta" | "link"; attrs: Record<string, string> };

const tags = (seo: Seo): Tag[] => {
  const meta = (key: "name" | "property", name: string, value: string): Tag => ({
    tag: "meta",
    attrs: { [key]: name, content: value },
  });
  return [
    meta("name", "description", seo.description),
    meta("name", "robots", seo.canonical ? "index, follow" : "noindex"),
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", site.name),
    meta("property", "og:locale", seo.lang === "fr" ? "fr_FR" : "en_US"),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    meta("property", "og:image", seo.image),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", seo.imageAlt),
    meta("name", "twitter:card", "summary_large_image"),
    ...(seo.canonical
      ? [
          meta("property", "og:url", seo.canonical),
          { tag: "link" as const, attrs: { rel: "canonical", href: seo.canonical } },
        ]
      : []),
    ...seo.alternates.map((a) => ({ tag: "link" as const, attrs: { rel: "alternate", ...a } })),
  ];
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Balises `<head>` écrites au moment du build. */
export const renderHead = (seo: Seo): string =>
  [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...tags(seo).map(
      ({ tag, attrs }) =>
        `<${tag} data-seo ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${escapeHtml(v)}"`)
          .join(" ")} />`,
    ),
    ...(seo.jsonLd
      ? [`<script data-seo type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c")}</script>`]
      : []),
  ].join("\n    ");

/** Mise à jour des mêmes balises lors d'une navigation dans le navigateur. */
export const applyHead = (seo: Seo) => {
  document.documentElement.lang = seo.lang;
  document.title = seo.title;
  document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
  for (const { tag, attrs } of tags(seo)) {
    const el = document.createElement(tag);
    el.setAttribute("data-seo", "");
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.append(el);
  }
  if (seo.jsonLd) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "");
    script.textContent = JSON.stringify(seo.jsonLd);
    document.head.append(script);
  }
};
