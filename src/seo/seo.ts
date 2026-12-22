import { site } from "@/config/site";
import { content } from "@/content";
import { certifications, projectIdFromSlug, projectIds, projects } from "@/content/projects";
import { homePath, langFromPath, LANGS, projectPath, translatePath, type Lang } from "@/i18n/routes";

export interface Seo {
  lang: Lang;
  title: string;
  description: string;
  /** `null` pour une page inconnue, qui ne doit pas être indexée. */
  canonical: string | null;
  alternates: { hreflang: string; href: string }[];
  image: string;
  imageAlt: string;
  jsonLd: object | null;
}

const absolute = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

export const allPaths = (): string[] =>
  LANGS.flatMap((lang) => [homePath(lang), ...projectIds.map((id) => projectPath(lang, projects[id].slug))]);

const personJsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  inLanguage: lang,
  url: absolute(homePath(lang)),
  mainEntity: {
    "@type": "Person",
    name: site.name,
    jobTitle: ["Network Security Engineer", "Cybersecurity Analyst"],
    description: content[lang].seo.description,
    url: site.url,
    address: { "@type": "PostalAddress", addressLocality: "Tunis", addressCountry: "TN" },
    sameAs: [site.github, site.linkedin].filter(Boolean),
    hasCredential: Object.values(certifications).map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
  },
});

export const getSeo = (rawPath: string): Seo => {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  const lang = langFromPath(path);
  const t = content[lang];
  const base = { lang, image: `${site.url}/og-${lang}.png`, imageAlt: t.seo.ogAlt };

  if (!allPaths().includes(path)) {
    return {
      ...base,
      title: `${t.notFound.title} | ${site.name}`,
      description: t.notFound.text,
      canonical: null,
      alternates: [],
      jsonLd: null,
    };
  }

  const alternates = [
    ...LANGS.map((l) => ({ hreflang: l as string, href: absolute(translatePath(path, l)) })),
    { hreflang: "x-default", href: absolute(translatePath(path, "fr")) },
  ];
  const id = projectIdFromSlug(path.split("/").pop());

  if (id) {
    const project = t.projects[id];
    return {
      ...base,
      title: `${project.title} | ${site.name}`,
      description: project.summary,
      canonical: absolute(path),
      alternates,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: absolute(homePath(lang)) },
          { "@type": "ListItem", position: 2, name: project.title, item: absolute(path) },
        ],
      },
    };
  }

  return {
    ...base,
    title: t.seo.title,
    description: t.seo.description,
    canonical: absolute(path),
    alternates,
    jsonLd: personJsonLd(lang),
  };
};
