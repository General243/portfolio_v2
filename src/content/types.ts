import type { OtherId, ProjectId, ProjectStatus, SkillId } from "./projects";

export type SectionId =
  | "profil"
  | "experience"
  | "projets"
  | "competences"
  | "certifications"
  | "approfondissement"
  | "contact";

export interface ProjectText {
  title: string;
  category: string;
  summary: string;
  problem: string;
  objectives: string[];
  architecture: { name: string; role: string }[];
  features: string[];
  /** Précision sur la portée réelle du travail. */
  note?: string;
}

/** Contenu complet d'une langue. Le typage garantit que rien n'est oublié à la traduction. */
export interface Content {
  seo: { title: string; description: string; ogAlt: string };
  ui: {
    skipToContent: string;
    mainNav: string;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    menuDescription: string;
    language: string;
    homeLink: string;
    downloadCv: string;
    cvPending: string;
    viewProjects: string;
    linkedinPending: string;
    email: string;
    phone: string;
    newTab: string;
  };
  nav: Partial<Record<SectionId, string>>;
  hero: { intro: string; location: string; topologyCaption: string; topologyAlt: string; topology: TopologyText };
  profile: {
    title: string;
    paragraphs: string[];
    educationTitle: string;
    education: { degree: string; period: string }[];
    languages: string;
  };
  experience: {
    title: string;
    company: string;
    duration: string;
    project: string;
    worksTitle: string;
    works: { name: string; detail: string }[];
    note: string;
    link: string;
  };
  projectsSection: { title: string; intro: string; view: string; othersTitle: string; othersIntro: string };
  status: Record<ProjectStatus | "unknown", string>;
  projectPage: {
    back: string;
    status: string;
    problem: string;
    objectives: string;
    architecture: string;
    technologies: string;
    features: string;
    scope: string;
    source: string;
    viewSource: string;
    viewLive: string;
    noSource: string;
    screenshots: string;
    noScreenshots: string;
    next: string;
  };
  projects: Record<ProjectId, ProjectText>;
  others: Record<OtherId, { title: string; category: string; features: string[] }>;
  skills: {
    title: string;
    intro: string;
    appliedIn: string;
    groups: Record<SkillId, { name: string; items: string[] }>;
  };
  certifications: { title: string; issuedBy: string; verify: string; pending: string };
  learning: { title: string; intro: string; topics: { name: string; detail: string }[] };
  contact: { title: string; text: string; roles: string[]; availability: string };
  notFound: { title: string; text: string; link: string };
}

export interface TopologyText {
  internet: string;
  firewall: string;
  dmz: string;
  core: string;
  access: string;
  /** Ce que dessert chacun des deux commutateurs d'accès. */
  zones: [string, string];
}
