export type Lang = "fr" | "en";

export const LANGS: readonly Lang[] = ["fr", "en"];

export const homePath = (lang: Lang) => (lang === "fr" ? "/" : "/en");

export const sectionPath = (lang: Lang, id: string) => `${homePath(lang)}#${id}`;

export const projectPath = (lang: Lang, slug: string) =>
  lang === "fr" ? `/projets/${slug}` : `/en/projects/${slug}`;

export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "fr");

/** Adresse de la même page dans l'autre langue. */
export const translatePath = (pathname: string, target: Lang): string => {
  const project = pathname.match(/^(?:\/projets|\/en\/projects)\/([^/]+)\/?$/);
  return project ? projectPath(target, project[1]) : homePath(target);
};
