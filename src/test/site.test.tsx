import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { site } from "@/config/site";
import { content } from "@/content";
import { projectIds, projects } from "@/content/projects";
import { homePath, LANGS, projectPath, translatePath } from "@/i18n/routes";
import { allPaths, getSeo } from "@/seo/seo";

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});

describe.each(LANGS)("accueil (%s)", (lang) => {
  const t = content[lang];

  it("affiche l'identité et toutes les sections", () => {
    open(homePath(lang));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Bitulu Beni");
    for (const title of [
      t.profile.title,
      t.experience.title,
      t.projectsSection.title,
      t.skills.title,
      t.certifications.title,
      t.learning.title,
      t.contact.title,
    ]) {
      expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
    }
    expect(document.documentElement.lang).toBe(lang);
    expect(document.title).toBe(t.seo.title);
  });

  it("liste les projets dans l'ordre demandé", () => {
    open(homePath(lang));
    const text = document.getElementById("projets")!.textContent!;
    const positions = projectIds.map((id) => text.indexOf(t.projects[id].title));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it("n'affiche ni pourcentage ni statut d'étudiant", () => {
    open(homePath(lang));
    expect(document.body.textContent).not.toMatch(/\d\s?%|étudiant|student/i);
  });
});

describe("liens", () => {
  it.each(allPaths())("%s : chaque lien interne mène à une page et une section existantes", (path) => {
    const { container } = open(path);
    const links = [...container.querySelectorAll<HTMLAnchorElement>("a[href]")].map((a) => a.getAttribute("href")!);
    expect(links.length).toBeGreaterThan(5);
    const home = document.createElement("div");
    for (const href of links) {
      if (/^(https:|mailto:|tel:)/.test(href)) continue;
      if (href.startsWith("#")) {
        expect(container.querySelector(href)).not.toBeNull();
        continue;
      }
      const [target, hash] = href.split("#");
      if (/\.pdf$/.test(target)) {
        expect(existsSync(`public${target}`), href).toBe(true);
        continue;
      }
      expect(allPaths()).toContain(target);
      if (hash) {
        if (!home.hasChildNodes()) {
          render(
            <MemoryRouter initialEntries={[target]}>
              <App />
            </MemoryRouter>,
            { container: home },
          );
        }
        expect(home.querySelector(`[id="${hash}"]`), href).not.toBeNull();
      }
    }
  });

  it("les fichiers locaux déclarés existent dans public/", () => {
    const files = [
      site.cv.fr,
      site.cv.en,
      ...projectIds.flatMap((id) => projects[id].screenshots.map((s) => s.src)),
      "/og-fr.png",
      "/og-en.png",
      "/logo.svg",
      "/favicon.ico",
      "/apple-touch-icon.png",
    ].filter((f): f is string => Boolean(f));
    for (const file of files) expect(existsSync(`public${file}`), file).toBe(true);
  });
});

describe("langues", () => {
  it("garde la même page en changeant de langue", () => {
    const slug = projects.secureNet.slug;
    expect(translatePath(projectPath("fr", slug), "en")).toBe(projectPath("en", slug));
    expect(translatePath("/en", "fr")).toBe("/");

    open(projectPath("fr", slug));
    expect(screen.getByRole("heading", { level: 2, name: "Problématique" })).toBeInTheDocument();
    fireEvent.click(within(screen.getByRole("navigation", { name: "Langue" })).getByRole("link", { name: "English" }));
    expect(screen.getByRole("heading", { level: 2, name: "Problem" })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
  });

  it("a le même nombre d'éléments dans les deux langues", () => {
    const shape = (value: unknown): unknown =>
      Array.isArray(value)
        ? value.map(shape)
        : value && typeof value === "object"
          ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
          : "texte";
    expect(shape(content.en)).toEqual(shape(content.fr));
  });
});

describe("SEO", () => {
  it("donne un titre et une adresse canonique uniques à chaque page", () => {
    const seo = allPaths().map(getSeo);
    expect(new Set(seo.map((s) => s.canonical)).size).toBe(seo.length);
    for (const lang of LANGS) {
      const titles = seo.filter((s) => s.lang === lang).map((s) => s.title);
      expect(new Set(titles).size).toBe(titles.length);
    }
  });

  it("n'indexe pas une page inconnue", () => {
    open("/en/projects/inconnu");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("This page does not exist");
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  });
});
