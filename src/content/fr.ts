import type { Content } from "./types";

export const fr: Content = {
  seo: {
    title: "Bitulu Beni | Sécurité réseau et cybersécurité, Tunis",
    description:
      "Portfolio de Bitulu Beni, Network Security Engineer et Cybersecurity Analyst à Tunis : corrélation de menaces, supervision SOC, infrastructures réseau sécurisées et automatisation.",
    ogAlt: "Bitulu Beni, Network Security Engineer et Cybersecurity Analyst, avec un schéma de réseau d'entreprise segmenté",
  },
  ui: {
    skipToContent: "Aller au contenu",
    mainNav: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    menuTitle: "Menu",
    menuDescription: "Sections du portfolio",
    language: "Langue",
    homeLink: "Bitulu Beni, accueil",
    downloadCv: "Télécharger mon CV",
    cvPending: "CV bientôt disponible",
    viewProjects: "Voir mes projets",
    linkedinPending: "LinkedIn : lien à venir",
    email: "E-mail",
    phone: "Téléphone",
    newTab: "(nouvel onglet)",
  },
  nav: {
    profil: "Profil",
    experience: "Expérience",
    projets: "Projets",
    competences: "Compétences",
    certifications: "Certifications",
    contact: "Contact",
  },
  hero: {
    intro:
      "Diplômé d’un Master professionnel en Communication Embarquée et Sécurité des Réseaux, avec mention très bien, je suis spécialisé dans l’analyse, la sécurisation et la supervision des infrastructures informatiques.",
    location: "Tunis, Tunisie",
    topologyCaption: "Schéma de principe de mon projet d’infrastructure d’entreprise sécurisée",
    topologyAlt:
      "Schéma réseau : Internet est relié à un pare-feu ASA, qui protège une DMZ et deux commutateurs cœur redondants en HSRP. Trois commutateurs d’accès desservent un VLAN par étage.",
    topology: {
      internet: "Internet",
      firewall: "Pare-feu ASA",
      dmz: "DMZ",
      core: "Cœur",
      access: "Accès",
      floors: ["VLAN étage 1", "VLAN étage 2", "VLAN étage 3"],
    },
  },
  profile: {
    title: "Profil",
    paragraphs: [
      "Je développe des solutions techniques autour de la cybersécurité, de l’analyse des menaces, de la détection des incidents et de l’automatisation des opérations de sécurité.",
      "Mon objectif est de contribuer à la protection des systèmes d’information et à l’amélioration de la sécurité des infrastructures réseau.",
    ],
    educationTitle: "Formation",
    education: [
      {
        degree: "Master professionnel en Communication Embarquée et Sécurité des Réseaux",
        period: "2024-2026",
        detail: "Mention très bien",
      },
      { degree: "Licence en Business Intelligence", period: "2020-2023" },
    ],
    languages: "Langues : français, lingala",
  },
  experience: {
    title: "Expérience professionnelle",
    company: "Tunisie Telecom",
    duration: "6 mois",
    project:
      "Conception et développement d’une plateforme intelligente d’analyse, de corrélation et de remédiation des menaces de sécurité basée sur l’intelligence artificielle.",
    worksTitle: "Travaux réalisés",
    works: [
      { name: "Architecture", detail: "Conception de l’architecture de la plateforme." },
      { name: "Corrélation", detail: "Analyse et corrélation des événements de sécurité." },
      { name: "Scoring", detail: "Attribution d’un score aux menaces." },
      { name: "Alertes et incidents", detail: "Gestion des alertes et des incidents." },
      { name: "Supervision", detail: "Tableau de bord de supervision." },
      { name: "Modèles d’IA", detail: "Exploration de modèles Machine Learning et Deep Learning." },
    ],
    note: "Les modèles d’IA relèvent d’un travail d’exploration.",
    link: "Voir le détail du projet",
  },
  projectsSection: {
    title: "Projets techniques",
    intro: "Détection, infrastructure, audit et durcissement : chaque fiche précise la problématique, l’architecture et ce qui a réellement été développé.",
    view: "Voir le projet",
    othersTitle: "Autres réalisations",
    othersIntro: "Mes projets de développement web et logiciel.",
  },
  status: {
    done: "Terminé",
    "in-progress": "En cours",
    experimental: "Expérimental",
    unknown: "Statut à confirmer",
  },
  projectPage: {
    back: "Tous les projets",
    status: "Statut",
    problem: "Problématique",
    objectives: "Objectifs",
    architecture: "Architecture technique",
    technologies: "Technologies",
    features: "Fonctionnalités développées",
    scope: "Portée du projet",
    source: "Code source",
    viewSource: "Voir le dépôt GitHub",
    viewLive: "Voir le site en ligne",
    noSource: "Le code de ce projet n’est pas public.",
    screenshots: "Captures d’écran",
    noScreenshots: "Emplacement réservé : les captures de ce projet seront ajoutées ici.",
    next: "Projet suivant",
  },
  projects: {
    threatPlatform: {
      title: "Plateforme intelligente d’analyse et de corrélation des menaces",
      category: "SOC et intelligence artificielle",
      summary:
        "Une plateforme qui rapproche les événements de sécurité, évalue les menaces et suit les alertes jusqu’à l’incident. Projet mené chez Tunisie Telecom.",
      problem:
        "Pris isolément, un événement de sécurité dit peu de chose. Sans corrélation ni priorité, l’analyste trie des alertes au lieu de traiter les menaces qui comptent.",
      objectives: [
        "Analyser et rapprocher des événements de sécurité issus de plusieurs sources.",
        "Classer les menaces à l’aide d’un score.",
        "Suivre les alertes et les incidents, jusqu’à la remédiation.",
        "Étudier l’apport du Machine Learning et du Deep Learning à la détection.",
      ],
      architecture: [
        { name: "Événements", role: "Entrée des événements de sécurité à analyser." },
        { name: "Corrélation", role: "Rapprochement des événements liés entre eux." },
        { name: "Scoring", role: "Évaluation du niveau de menace." },
        { name: "Alertes et incidents", role: "Suivi et traitement par l’analyste." },
        { name: "Tableau de bord", role: "Vue de supervision de l’ensemble." },
      ],
      features: [
        "Analyse et corrélation des événements de sécurité",
        "Scoring des menaces",
        "Gestion des alertes",
        "Gestion des incidents",
        "Tableau de bord de supervision",
      ],
      note: "Les modèles Machine Learning et Deep Learning ont été explorés à titre expérimental. Cette fiche ne revendique ni résultat chiffré, ni déploiement en production.",
    },
    secureNet: {
      title: "SecureNet Lab",
      category: "Surveillance et protection réseau",
      summary:
        "Un environnement Ubuntu qui surveille les tentatives de connexion SSH et bloque automatiquement les comportements suspects.",
      problem:
        "Un service SSH accessible attire des tentatives de connexion répétées. Les repérer et les bloquer à la main ne permet pas de réagir à temps.",
      objectives: [
        "Surveiller les tentatives de connexion SSH.",
        "Repérer les comportements suspects.",
        "Automatiser leur blocage.",
      ],
      architecture: [
        { name: "Ubuntu", role: "Système hôte surveillé et protégé." },
        { name: "Flask", role: "Application web de l’environnement." },
        { name: "Nmap", role: "Analyse du réseau." },
        { name: "UFW", role: "Pare-feu utilisé pour la protection de l’hôte." },
      ],
      features: [
        "Surveillance des tentatives de connexion SSH",
        "Blocage automatisé des comportements suspects",
      ],
    },
    netlab: {
      title: "NETLAB ACADEMY",
      category: "Formation aux réseaux",
      summary:
        "Une plateforme en ligne pour apprendre les réseaux et la cybersécurité en français, des premières notions jusqu’au niveau CCNA, avec des labs guidés.",
      problem:
        "Les réseaux s’apprennent difficilement par la seule théorie. Il faut pouvoir relier chaque notion à une situation concrète de dépannage.",
      objectives: [
        "Rendre l’apprentissage des réseaux accessible en français, dès le niveau débutant.",
        "Associer les leçons à des labs guidés.",
        "Évaluer les acquis et suivre la progression.",
      ],
      architecture: [
        { name: "Application web", role: "Next.js et React, en TypeScript, avec Tailwind CSS." },
        { name: "Données", role: "PostgreSQL avec Prisma, et validation des entrées avec Zod." },
        { name: "Évaluations", role: "Quiz, tests et examens corrigés côté serveur." },
        { name: "Certificats", role: "PDF générés par la plateforme, vérifiables par QR code." },
        { name: "Hébergement", role: "Vercel." },
      ],
      features: [
        "Leçons illustrées et interactives, construites autour de cas de dépannage",
        "Labs guidés",
        "Quiz, tests de module et examens de niveau",
        "Suivi de la progression",
        "Certificats PDF vérifiables par QR code",
      ],
      note: "Les certificats sont délivrés par la plateforme elle-même. Ils ne remplacent pas une certification officielle comme le CCNA.",
    },
    enterpriseNetwork: {
      title: "Infrastructure réseau d’entreprise sécurisée",
      category: "Architecture réseau",
      summary:
        "Une architecture d’entreprise sur trois étages, segmentée, redondante et protégée par un pare-feu ASA, conçue sous Cisco Packet Tracer.",
      problem:
        "Un réseau à plat laisse un incident se propager d’un service à l’autre, et une panne unique peut couper toute l’entreprise.",
      objectives: [
        "Isoler les étages et contrôler les échanges entre eux.",
        "Maintenir le service en cas de panne d’un équipement ou d’un lien.",
        "Séparer les services exposés du réseau interne.",
      ],
      architecture: [
        { name: "Segmentation", role: "VLAN par étage et ACL pour filtrer les échanges." },
        { name: "Routage", role: "OSPF pour l’échange des routes internes." },
        { name: "Redondance", role: "HSRP pour la passerelle, EtherChannel pour les liens, STP contre les boucles." },
        { name: "Périmètre", role: "Pare-feu ASA et DMZ entre Internet et le réseau interne." },
      ],
      features: [
        "Segmentation par VLAN et par étage",
        "Architecture cœur, distribution et accès",
        "Politiques d’isolation entre VLAN",
        "Plan d’adressage et redondance",
      ],
      note: "Réseau conçu et simulé sous Cisco Packet Tracer.",
    },
    networkAudit: {
      title: "Audit réseau avec Nmap et Wireshark",
      category: "Audit de sécurité",
      summary: "Cartographie d’un réseau, identification des services exposés et analyse du trafic capturé.",
      problem: "On ne protège pas ce que l’on ne connaît pas : un service oublié mais accessible devient un point d’entrée.",
      objectives: [
        "Recenser les hôtes actifs du réseau.",
        "Identifier les ports et services exposés.",
        "Examiner le trafic pour repérer les échanges suspects.",
      ],
      architecture: [
        { name: "Découverte", role: "Nmap repère les hôtes actifs." },
        { name: "Scan", role: "Un scan TCP SYN relève les ports ouverts, dont 22, 80 et 443." },
        { name: "Capture", role: "Wireshark enregistre et décode le trafic." },
        { name: "Cartographie", role: "Les résultats décrivent la surface d’attaque." },
      ],
      features: [
        "Scan TCP SYN et identification des hôtes actifs",
        "Relevé des ports critiques",
        "Capture et analyse de trafic suspect",
        "Cartographie de la surface d’attaque",
      ],
    },
    openvas: {
      title: "Analyse des vulnérabilités avec OpenVAS",
      category: "Gestion des vulnérabilités",
      summary: "Scan complet d’une machine cible, lecture des CVE détectées et recommandations classées par priorité.",
      problem: "Un scan produit une longue liste de failles. Sans hiérarchie, impossible de savoir laquelle corriger en premier.",
      objectives: [
        "Identifier les vulnérabilités d’un système cible.",
        "Évaluer leur gravité.",
        "Produire un rapport de remédiation exploitable.",
      ],
      architecture: [
        { name: "Scanner", role: "OpenVAS (Greenbone) installé et configuré." },
        { name: "Cible", role: "Machine soumise à un scan complet." },
        { name: "Analyse", role: "CVE détectées, évaluées avec le score CVSS." },
        { name: "Rapport", role: "Recommandations classées par priorité." },
      ],
      features: [
        "Installation et configuration d’OpenVAS",
        "Scan complet d’une machine cible",
        "Analyse des CVE et de leur score CVSS",
        "Recommandations de remédiation classées par priorité",
      ],
    },
    hardening: {
      title: "Hardening Linux avec UFW",
      category: "Durcissement système",
      summary: "Sécurisation d’un serveur Ubuntu selon un principe simple : tout bloquer, sauf ce qui est nécessaire.",
      problem: "Chaque port ouvert sans raison élargit la surface d’attaque d’un serveur.",
      objectives: [
        "Appliquer une politique de blocage par défaut.",
        "N’autoriser que l’accès d’administration.",
        "Vérifier que les règles tiennent.",
      ],
      architecture: [
        { name: "Serveur", role: "Ubuntu, administré en SSH." },
        { name: "Pare-feu", role: "UFW, avec refus par défaut." },
        { name: "Exception", role: "Seul le port SSH est autorisé." },
      ],
      features: [
        "Règles UFW n’autorisant que SSH",
        "Blocage par défaut de tous les autres ports",
        "Tests d’intrusion locaux pour valider la configuration",
      ],
    },
  },
  others: {
    jalon: {
      title: "Jalon Academy",
      category: "Formation à la gestion de projet",
      features: ["70 leçons en 8 niveaux", "Ateliers interactifs", "Quiz et examens blancs", "Certificats PDF vérifiables"],
    },
    ecommerce: {
      title: "Boutique en ligne Django",
      category: "Développement web",
      features: ["Catalogue par catégories", "Panier", "Commandes"],
    },
    multiRole: {
      title: "Plateforme multi-rôles Django",
      category: "Application web",
      features: ["Rôles admin, agent, client et décideur", "Gestion des transactions", "Tableau de bord métier"],
    },
    mernApi: {
      title: "API de publications (MERN)",
      category: "API REST",
      features: ["Inscription et connexion", "Gestion des utilisateurs", "Gestion des publications"],
    },
    clinic: {
      title: "Gestion de clinique en Java",
      category: "Application de bureau",
      features: ["Gestion des patients", "Persistance avec JDBC", "Interface de bureau"],
    },
  },
  skills: {
    title: "Compétences techniques",
    intro: "Les outils et notions que j’ai mis en pratique, avec les projets où les retrouver.",
    appliedIn: "Appliqué dans",
    groups: {
      networks: { name: "Réseaux", items: ["TCP/IP", "VLAN", "Routage", "OSPF", "HSRP", "STP", "Segmentation réseau"] },
      security: { name: "Cybersécurité", items: ["Nmap", "Wireshark", "OpenVAS", "ACL", "Pare-feu", "Hardening"] },
      soc: {
        name: "SOC / Blue Team",
        items: ["Analyse de logs", "Détection", "Corrélation d’événements", "Gestion des alertes et incidents"],
      },
      systems: { name: "Systèmes", items: ["Ubuntu", "Debian", "Windows"] },
      automation: { name: "Automatisation", items: ["Python", "Bash"] },
      infrastructure: { name: "Infrastructure", items: ["Docker", "VMware"] },
      development: { name: "Développement", items: ["Flask", "Django", "React", "Node.js"] },
      databases: { name: "Bases de données", items: ["PostgreSQL", "MySQL", "MongoDB"] },
    },
  },
  certifications: {
    title: "Certifications",
    issuedBy: "Délivrée par",
    verify: "Voir le justificatif",
    pending: "Justificatif à venir",
  },
  learning: {
    title: "Formation continue",
    intro: "Ces domaines sont en cours d’approfondissement. Ils ne font pas encore partie des compétences présentées plus haut.",
    topics: [
      { name: "SOC Operations", detail: "Organisation et procédures d’un centre opérationnel de sécurité." },
      { name: "Threat Hunting", detail: "Recherche proactive de menaces non détectées." },
      { name: "Digital Forensics", detail: "Collecte et analyse de preuves numériques." },
      { name: "Pentesting", detail: "Méthodologies de test d’intrusion." },
      { name: "Sécurité des infrastructures", detail: "Protection des réseaux, systèmes et services." },
      {
        name: "Agentic Engineering appliquée à la cybersécurité",
        detail: "Agents d’IA au service des opérations de sécurité.",
      },
    ],
  },
  contact: {
    title: "Contact",
    text: "Je suis disponible pour échanger sur un poste de :",
    roles: ["SOC Analyst L1", "Cybersecurity Analyst", "Network Security Engineer"],
    availability: "Basé à Tunis, ouvert au télétravail.",
  },
  notFound: {
    title: "Cette page n’existe pas",
    text: "L’adresse est peut-être erronée, ou la page a été déplacée.",
    link: "Retour à l’accueil",
  },
};
