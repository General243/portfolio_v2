/**
 * Informations personnelles et liens du portfolio.
 *
 * Une valeur `null` signifie « pas encore fournie » : le site affiche alors un
 * emplacement provisoire identifié au lieu d'un lien cassé.
 */
export interface SiteConfig {
  url: string;
  name: string;
  jobTitle: string;
  email: string;
  phone: { label: string; href: string };
  github: string;
  linkedin: string | null;
  /** Déposer les PDF dans `public/cv/`, puis indiquer ici leur chemin. */
  cv: { fr: string | null; en: string | null };
}

export const site: SiteConfig = {
  url: "https://portfolio-v2-omega-rosy.vercel.app",
  name: "Bitulu Beni",
  jobTitle: "Network Security Engineer | Cybersecurity Analyst",
  email: "benbtl99@gmail.com",
  phone: { label: "+216 52 321 087", href: "tel:+21652321087" },
  github: "https://github.com/General243",
  linkedin: null, // À COMPLÉTER, ex. "https://www.linkedin.com/in/votre-profil"
  cv: {
    fr: null, // À COMPLÉTER, ex. "/cv/bitulu-beni-cv-fr.pdf"
    en: null, // À COMPLÉTER, ex. "/cv/bitulu-beni-cv-en.pdf"
  },
};
