/** Données des projets communes aux deux langues. Les textes sont dans fr.ts et en.ts. */

export type ProjectStatus = "done" | "in-progress" | "experimental";

export interface Screenshot {
  /** Chemin dans `public/`, ex. "/projets/securenet-lab/tableau-de-bord.webp" */
  src: string;
  width: number;
  height: number;
  alt: { fr: string; en: string };
}

export interface ProjectMeta {
  slug: string;
  /** `null` : statut non communiqué, affiché « Statut à confirmer ». */
  status: ProjectStatus | null;
  stack: string[];
  /** `null` : aucun dépôt public. */
  repo: string | null;
  /** Adresse du site en ligne, s'il y en a un. */
  live?: string;
  screenshots: Screenshot[];
}

export const projectIds = [
  "threatPlatform",
  "secureNet",
  "netlab",
  "enterpriseNetwork",
  "networkAudit",
  "openvas",
  "hardening",
] as const;
export type ProjectId = (typeof projectIds)[number];

export const projects: Record<ProjectId, ProjectMeta> = {
  threatPlatform: {
    slug: "plateforme-analyse-menaces-ia",
    status: "in-progress",
    stack: ["Python", "PostgreSQL", "Machine Learning", "Deep Learning"],
    repo: null,
    screenshots: [],
  },
  secureNet: {
    slug: "securenet-lab",
    status: "done",
    stack: ["Ubuntu", "Flask", "Nmap", "UFW", "SSH"],
    repo: null,
    screenshots: [],
  },
  netlab: {
    slug: "netlab-academy",
    status: "done",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    repo: null, // dépôt privé
    live: "https://netlab-academy.vercel.app",
    screenshots: [
      {
        src: "/projets/netlab-academy/accueil.png",
        width: 1280,
        height: 550,
        alt: {
          fr: "Page d’accueil de NETLAB ACADEMY, avec le parcours présenté comme un plan de métro menant au CCNA",
          en: "NETLAB ACADEMY home page, showing the learning path as a metro map leading to the CCNA",
        },
      },
    ],
  },
  enterpriseNetwork: {
    slug: "infrastructure-reseau-entreprise",
    status: "in-progress",
    stack: ["Cisco Packet Tracer", "VLAN", "OSPF", "HSRP", "EtherChannel", "STP", "ACL", "DMZ", "ASA"],
    repo: null,
    screenshots: [],
  },
  networkAudit: {
    slug: "audit-reseau-nmap-wireshark",
    status: "done",
    stack: ["Nmap", "Wireshark", "TCP SYN Scan"],
    repo: null,
    screenshots: [],
  },
  openvas: {
    slug: "analyse-vulnerabilites-openvas",
    status: "done",
    stack: ["OpenVAS", "Greenbone", "CVE", "CVSS"],
    repo: null,
    screenshots: [],
  },
  hardening: {
    slug: "hardening-linux-ufw",
    status: "done",
    stack: ["Ubuntu", "UFW", "SSH"],
    repo: null,
    screenshots: [],
  },
};

export const projectIdFromSlug = (slug: string | undefined): ProjectId | undefined =>
  projectIds.find((id) => projects[id].slug === slug);

export const otherIds = ["jalon", "ecommerce", "multiRole", "mernApi", "clinic"] as const;
export type OtherId = (typeof otherIds)[number];

/**
 * Les dépôts publics E-com et MERN existent, mais leur lien reste désactivé tant
 * que les identifiants qu'ils contiennent n'ont pas été révoqués et retirés.
 */
export const otherProjects: Record<OtherId, { stack: string[]; repo: string | null; live?: string }> = {
  jalon: {
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
    repo: null, // dépôt privé
    live: "https://jalonacademy.vercel.app",
  },
  ecommerce: { stack: ["Django", "SQLite"], repo: null },
  multiRole: { stack: ["Django", "PostgreSQL"], repo: null },
  mernApi: { stack: ["Node.js", "Express", "MongoDB", "JWT"], repo: null },
  clinic: { stack: ["Java", "JDBC", "MySQL"], repo: null },
};

export const certificationIds = ["ibm", "cisco"] as const;
export type CertificationId = (typeof certificationIds)[number];

export const certifications: Record<
  CertificationId,
  { name: string; issuer: string; credentialUrl: string | null }
> = {
  ibm: { name: "IBM Cybersecurity Fundamentals", issuer: "IBM", credentialUrl: null }, // À COMPLÉTER
  cisco: { name: "Cisco Introduction to Cybersecurity", issuer: "Cisco", credentialUrl: null }, // À COMPLÉTER
};

export const skillIds = [
  "networks",
  "security",
  "soc",
  "systems",
  "automation",
  "infrastructure",
  "development",
  "databases",
] as const;
export type SkillId = (typeof skillIds)[number];

/** Projets où chaque famille de compétences a été appliquée. */
export const skillProjects: Record<SkillId, ProjectId[]> = {
  networks: ["enterpriseNetwork", "networkAudit"],
  security: ["networkAudit", "openvas", "hardening"],
  soc: ["threatPlatform", "secureNet"],
  systems: ["secureNet", "hardening"],
  automation: ["secureNet"],
  infrastructure: [],
  development: ["secureNet", "netlab"],
  databases: ["netlab"],
};
