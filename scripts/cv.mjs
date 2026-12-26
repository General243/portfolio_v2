// Génère les CV PDF dans public/cv/ avec Microsoft Edge ou Chrome : node scripts/cv.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browser = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("Edge ou Chrome introuvable (indiquer BROWSER_PATH).");

const site = "portfolio-v2-omega-rosy.vercel.app";
const cvs = {
  fr: {
    title: "CV de Bitulu Beni",
    place: "Tunis, Tunisie",
    profile: [
      "Profil",
      "Diplômé d’un Master professionnel en Communication Embarquée et Sécurité des Réseaux, spécialisé dans l’analyse, la sécurisation et la supervision des infrastructures informatiques. Je développe des solutions pour l’analyse des menaces, la détection des incidents et l’automatisation des opérations de sécurité.",
    ],
    experience: "Expérience professionnelle",
    job: ["Stagiaire, Tunisie Telecom", "Février à juin 2026"],
    jobText:
      "Conception et développement d’une plateforme intelligente d’analyse, de corrélation et de remédiation des menaces de sécurité basée sur l’intelligence artificielle.",
    jobItems: [
      "Conception de l’architecture de la plateforme",
      "Moteur de corrélation des alertes : campagnes, chaînes d’attaque et score de criticité",
      "Gestion des alertes et des incidents, tableaux de bord par rôle (Python, Streamlit, Plotly)",
      "Détection des menaces par Machine Learning (Random Forest, XGBoost, Isolation Forest)",
    ],
    projects: "Projets techniques",
    projectItems: [
      ["Cybernexus", "Plateforme locale de détection et de réponse aux incidents, en cours de développement : collecte de journaux, règles Sigma, enquête et actions après approbation (Python, FastAPI, PostgreSQL, Next.js, Docker). github.com/General243/cybernexus"],
      ["SecureNet Lab", "Cœur redondant, VLAN, OSPF, HSRP, Rapid-PVST+, ACL, pare-feu ASA et DMZ, protection des ports (Cisco Packet Tracer)."],
      ["NETLAB ACADEMY", "Plateforme en ligne d’apprentissage des réseaux, avec labs guidés et examens (Next.js, PostgreSQL, Prisma). netlab-academy.vercel.app"],
      ["Audit réseau", "Scan TCP SYN, relevé des services exposés et analyse de trafic (Nmap, Wireshark)."],
      ["Analyse des vulnérabilités", "Scan complet, lecture des CVE et scores CVSS, recommandations par priorité (OpenVAS)."],
      ["Hardening Linux", "Blocage par défaut et accès SSH seul autorisé sur un serveur Ubuntu (UFW)."],
    ],
    skills: "Compétences techniques",
    skillItems: [
      ["Réseaux", "TCP/IP, VLAN, routage, OSPF, HSRP, STP, segmentation réseau"],
      ["Cybersécurité", "Nmap, Wireshark, OpenVAS, ACL, pare-feu, hardening"],
      ["SOC / Blue Team", "Analyse de logs, détection, corrélation d’événements, gestion des alertes et incidents"],
      ["Systèmes et infrastructure", "Ubuntu, Debian, Windows, Docker, VMware"],
      ["Développement", "Python, Bash, Flask, Django, React, Node.js"],
      ["Bases de données", "PostgreSQL, MySQL, MongoDB"],
    ],
    education: "Formation",
    educationItems: [
      ["Master professionnel en Communication Embarquée et Sécurité des Réseaux", "2024-2026"],
      ["Licence en Business Intelligence", "2020-2023"],
    ],
    certs: ["Certifications", "Cisco Introduction to Cybersecurity", "Cisco Introduction to IoT"],
    langs: ["Langues", "Français, lingala, anglais (élémentaire)"],
  },
  en: {
    title: "Bitulu Beni CV",
    place: "Tunis, Tunisia",
    profile: [
      "Profile",
      "Holder of a professional Master’s degree in Embedded Communication and Network Security, specialised in analysing, securing and monitoring IT infrastructure. I build solutions for threat analysis, incident detection and the automation of security operations.",
    ],
    experience: "Professional experience",
    job: ["Intern, Tunisie Telecom", "February to June 2026"],
    jobText:
      "Design and development of an intelligent, AI-based platform for analysing, correlating and remediating security threats.",
    jobItems: [
      "Designed the platform architecture",
      "Built an alert correlation engine: campaigns, attack chains and criticality score",
      "Managed alerts and incidents, with role-based dashboards (Python, Streamlit, Plotly)",
      "Detected threats with Machine Learning (Random Forest, XGBoost, Isolation Forest)",
    ],
    projects: "Technical projects",
    projectItems: [
      ["Cybernexus", "Local detection and incident response platform, in development: log collection, Sigma rules, investigation and actions after approval (Python, FastAPI, PostgreSQL, Next.js, Docker). github.com/General243/cybernexus"],
      ["SecureNet Lab", "Redundant core, VLAN, OSPF, HSRP, Rapid-PVST+, ACL, ASA firewall and DMZ, port protection (Cisco Packet Tracer)."],
      ["NETLAB ACADEMY", "Online platform for learning networking, with guided labs and exams (Next.js, PostgreSQL, Prisma). netlab-academy.vercel.app"],
      ["Network audit", "TCP SYN scan, listing of exposed services and traffic analysis (Nmap, Wireshark)."],
      ["Vulnerability analysis", "Full scan, review of CVEs and CVSS scores, prioritised recommendations (OpenVAS)."],
      ["Linux hardening", "Deny by default, with SSH access only, on an Ubuntu server (UFW)."],
    ],
    skills: "Technical skills",
    skillItems: [
      ["Networking", "TCP/IP, VLAN, routing, OSPF, HSRP, STP, network segmentation"],
      ["Cybersecurity", "Nmap, Wireshark, OpenVAS, ACL, firewalls, hardening"],
      ["SOC / Blue Team", "Log analysis, detection, event correlation, alert and incident management"],
      ["Systems and infrastructure", "Ubuntu, Debian, Windows, Docker, VMware"],
      ["Development", "Python, Bash, Flask, Django, React, Node.js"],
      ["Databases", "PostgreSQL, MySQL, MongoDB"],
    ],
    education: "Education",
    educationItems: [
      ["Professional Master’s degree in Embedded Communication and Network Security", "2024-2026"],
      ["Bachelor’s degree in Business Intelligence", "2020-2023"],
    ],
    certs: ["Certifications", "Cisco Introduction to Cybersecurity", "Cisco Introduction to IoT"],
    langs: ["Languages", "French, Lingala, English (elementary)"],
  },
};

const font = readFileSync(
  "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
).toString("base64");

const page = (lang, c) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${c.title}</title><style>
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}
@page{size:A4;margin:13mm 16mm}
*{margin:0;padding:0;box-sizing:border-box}
body{font:9.6pt/1.42 Archivo;color:#14202f}
a{color:inherit;text-decoration:none}
h1{font-size:27pt;font-stretch:116%;font-weight:750;line-height:1;letter-spacing:-.01em}
.role{font-size:12.5pt;font-weight:600;color:#0b6b48;margin:5pt 0 6pt}
.contact{display:flex;flex-wrap:wrap;gap:1pt 14pt;color:#3d4c60;padding-bottom:9pt;border-bottom:1.5pt solid #0b6b48}
h2{font-size:12pt;font-stretch:108%;font-weight:700;color:#0b6b48;margin:11pt 0 4pt;break-after:avoid}
.row{display:flex;justify-content:space-between;gap:14pt;font-weight:650}
.row span{font-weight:450;color:#3d4c60;white-space:nowrap}
ul{padding-left:12pt}li{margin-top:1.5pt}
.p{margin-top:3.5pt}b{font-weight:650}
dl{display:grid;grid-template-columns:43mm 1fr;gap:2.5pt 8pt}dt{font-weight:650}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14pt}
</style>
<h1>Bitulu Beni</h1><p class="role">Network Security Engineer | Cybersecurity Analyst</p>
<div class="contact"><span>${c.place}</span><a href="tel:+21652321087">+216 52 321 087</a><a href="mailto:benbtl99@gmail.com">benbtl99@gmail.com</a><a href="https://www.linkedin.com/in/bitulu-beni-40aa62200/">linkedin.com/in/bitulu-beni-40aa62200</a><a href="https://github.com/General243">github.com/General243</a><a href="https://${site}${lang === "en" ? "/en" : ""}">${site}</a></div>
<h2>${c.profile[0]}</h2><p>${c.profile[1]}</p>
<h2>${c.experience}</h2><p class="row">${c.job[0]}<span>${c.job[1]}</span></p><p>${c.jobText}</p><ul>${c.jobItems.map((i) => `<li>${i}</li>`).join("")}</ul>
<h2>${c.projects}</h2>${c.projectItems.map(([n, d]) => `<p class="p"><b>${n}.</b> ${d}</p>`).join("")}
<h2>${c.skills}</h2><dl>${c.skillItems.map(([n, d]) => `<dt>${n}</dt><dd>${d}</dd>`).join("")}</dl>
<h2>${c.education}</h2>${c.educationItems.map(([n, d]) => `<p class="row">${n}<span>${d}</span></p>`).join("")}
<div class="two"><div><h2>${c.certs[0]}</h2>${c.certs.slice(1).map((n) => `<p>${n}</p>`).join("")}</div><div><h2>${c.langs[0]}</h2><p>${c.langs[1]}</p></div></div></html>`;

const work = mkdtempSync(join(tmpdir(), "cv-"));
for (const [lang, c] of Object.entries(cvs)) {
  const html = join(work, `${lang}.html`);
  const pdf = resolve(`public/cv/bitulu-beni-cv-${lang}.pdf`);
  rmSync(pdf, { force: true });
  writeFileSync(html, page(lang, c));
  spawnSync(
    browser,
    ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${join(work, "profil")}`, "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, pathToFileURL(html).href],
    { timeout: 40000, stdio: "ignore" },
  );
  // Edge peut rendre la main avant d'avoir fini d'écrire le fichier.
  for (let i = 0; i < 80 && !existsSync(pdf); i++) await new Promise((r) => setTimeout(r, 500));
  if (!existsSync(pdf)) throw new Error(`Échec de la génération : ${pdf}`);
  console.log(pdf);
}
