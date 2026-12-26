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
  "cybernexus",
  "secureNet",
  "netlab",
  "networkAudit",
  "openvas",
  "hardening",
] as const;
export type ProjectId = (typeof projectIds)[number];

export const projects: Record<ProjectId, ProjectMeta> = {
  threatPlatform: {
    slug: "plateforme-analyse-menaces-ia",
    status: "done",
    stack: ["Python", "Streamlit", "pandas", "scikit-learn", "XGBoost", "Plotly"],
    repo: null,
    screenshots: [],
  },
  cybernexus: {
    slug: "cybernexus",
    status: "in-progress",
    stack: ["Python", "FastAPI", "PostgreSQL", "Valkey", "Next.js", "React", "TypeScript", "Tailwind CSS", "Docker"],
    repo: "https://github.com/General243/cybernexus",
    screenshots: [],
  },
  secureNet: {
    slug: "securenet-lab",
    status: "done",
    stack: ["Cisco Packet Tracer", "VLAN", "OSPF", "HSRP", "Rapid-PVST+", "ACL", "ASA 5505", "DMZ", "NAT/PAT", "DHCP Snooping"],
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

export const otherIds = ["jalon", "ecommerce", "multiRole", "mernApi"] as const;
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
};

export const certificationIds = ["cisco", "ciscoIot"] as const;
export type CertificationId = (typeof certificationIds)[number];

export const certifications: Record<
  CertificationId,
  { name: string; issuer: string; credentialUrl: string | null }
> = {
  cisco: {
    name: "Cisco Introduction to Cybersecurity",
    issuer: "Cisco",
    credentialUrl: "https://www.credly.com/badges/29b36636-d90d-4d71-aa9b-8183adc8be7b/public_url",
  },
  ciscoIot: {
    name: "Cisco Introduction to IoT",
    issuer: "Cisco",
    credentialUrl: "https://www.credly.com/badges/7d61e641-204b-4be3-bf02-200362f90fcf/public_url",
  },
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
  networks: ["secureNet", "networkAudit"],
  security: ["networkAudit", "openvas", "hardening"],
  soc: ["threatPlatform", "cybernexus"],
  systems: ["hardening"],
  automation: ["threatPlatform", "cybernexus"],
  infrastructure: ["cybernexus"],
  development: ["threatPlatform", "cybernexus", "netlab"],
  databases: ["cybernexus", "netlab"],
};
