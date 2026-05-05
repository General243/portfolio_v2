import { Shield, Network, Code2, Database, Terminal, Mail, Phone, ArrowRight, ExternalLink, Github, Lock, Activity, Cpu, Wifi, Search, Server, Globe, Languages, MapPin, GraduationCap, Target, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const skills = {
  "Réseaux": [
    { name: "Modèle OSI / TCP-IP", level: 85 },
    { name: "VLAN / Segmentation", level: 80 },
    { name: "Routage", level: 75 },
  ],
  "Cybersécurité": [
    { name: "Scan réseau", level: 85 },
    { name: "Analyse de paquets", level: 80 },
    { name: "Hardening système", level: 75 },
    { name: "Détection de vulnérabilités", level: 80 },
  ],
  "Développement": [
    { name: "Django / Python", level: 85 },
    { name: "MERN Stack", level: 75 },
    { name: "API REST", level: 80 },
  ],
};

const tools = [
  { name: "Nmap", icon: Search },
  { name: "Wireshark", icon: Activity },
  { name: "OpenVAS", icon: Shield },
  { name: "UFW", icon: Lock },
  { name: "Cisco Packet Tracer", icon: Network },
  { name: "Power BI", icon: Database },
];

const securityProjects = [
  {
    n: "01",
    title: "Audit réseau — Nmap & Wireshark",
    type: "Sécurité réseau",
    status: "Achevé",
    objective: "Cartographier un réseau et identifier les services exposés.",
    stack: ["Nmap", "Wireshark", "TCP SYN Scan"],
    bullets: [
      "Scan TCP SYN et fingerprinting des hôtes actifs",
      "Identification des ports critiques (22, 80, 443)",
      "Capture & analyse de trafic suspect avec Wireshark",
      "Cartographie complète de la surface d'attaque",
    ],
    icon: Search,
  },
  {
    n: "02",
    title: "Scan de vulnérabilités — OpenVAS",
    type: "Cybersécurité",
    status: "Achevé",
    objective: "Identifier les vulnérabilités d'un système cible et produire un rapport.",
    stack: ["OpenVAS", "Greenbone", "CVSS"],
    bullets: [
      "Installation et configuration d'OpenVAS",
      "Scan complet d'une machine cible",
      "Analyse des CVE détectées et scoring CVSS",
      "Recommandations de remédiation priorisées",
    ],
    icon: Shield,
  },
  {
    n: "03",
    title: "Hardening Linux — UFW",
    type: "Hardening système",
    status: "Achevé",
    objective: "Sécuriser un serveur Ubuntu via politique \"deny by default\".",
    stack: ["Ubuntu", "UFW", "SSH"],
    bullets: [
      "Configuration UFW : autoriser SSH uniquement",
      "Politique de blocage par défaut sur tout autre port",
      "Tests d'intrusion locaux pour validation",
      "Serveur durci contre les accès non autorisés",
    ],
    icon: Lock,
  },
  {
    n: "04",
    title: "Réseau d'entreprise sécurisé — 3 étages",
    type: "Architecture réseau",
    status: "En cours",
    objective: "Concevoir une architecture hiérarchique sécurisée multi-étages.",
    stack: ["Cisco Packet Tracer", "VLAN", "Core/Access"],
    bullets: [
      "Segmentation réseau par VLAN par étage",
      "Architecture core + distribution + access",
      "Politiques d'isolation inter-VLAN",
      "Plan d'adressage et redondance",
    ],
    icon: Network,
  },
  {
    n: "05",
    title: "SOC — Security Operations Center",
    type: "Cybersécurité avancée",
    status: "En cours",
    objective: "Système de détection et scoring d'alertes de sécurité.",
    stack: ["Python", "PostgreSQL", "Dashboard"],
    bullets: [
      "Pipeline d'ingestion d'événements",
      "Scoring d'alertes & détection d'anomalies",
      "Tableau de bord temps réel",
      "Corrélation multi-sources",
    ],
    icon: Activity,
  },
];

const devProjects = [
  {
    title: "E-commerce Django",
    type: "Développement web",
    bullets: ["Gestion produits, panier, commandes", "Authentification utilisateurs", "Architecture backend complète"],
    stack: ["Django", "MongoDB", "REST"],
    icon: Globe,
  },
  {
    title: "Plateforme multi-rôles Django",
    type: "Application web",
    bullets: ["Rôles : Admin, Agent, Client, Décideur", "Gestion des transactions", "Dashboard métier"],
    stack: ["Django", "PostgreSQL"],
    icon: Server,
  },
  {
    title: "Gestion clinique — Java",
    type: "Application desktop",
    bullets: ["Gestion des patients", "Persistance via JDBC", "Interface desktop dédiée"],
    stack: ["Java", "JDBC", "MySQL"],
    icon: Cpu,
  },
];

const Section = ({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="container py-20 md:py-28 scroll-mt-20">
    <div className="mb-10 animate-fade-in">
      <div className="mono-label mb-3">// {label}</div>
      <h2 className="section-title">{title}</h2>
    </div>
    {children}
  </section>
);

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
        <nav className="container flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2 font-mono font-semibold">
            <span className="text-primary">{">"}</span>
            <span>bitulu<span className="text-primary">_</span>beni</span>
          </a>
          <div className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">À propos</a>
            <a href="#skills" className="hover:text-primary transition-colors">Compétences</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projets</a>
            <a href="#learning" className="hover:text-primary transition-colors">En cours</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <Button asChild size="sm" variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 hover:text-primary">
            <a href="#contact">Recrutez-moi</a>
          </Button>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="relative">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="scanline" />
        <div className="container relative pt-20 pb-24 md:pt-32 md:pb-36">
          <div className="max-w-3xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
              <span className="text-primary">DISPONIBLE</span>
              <span className="text-muted-foreground">— stage en sécurité réseau</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
              Bitulu Beni<br />
              <span className="text-primary glow-text">Sécurité Réseau</span> &<br />
              Cybersécurité<span className="text-primary terminal-cursor"></span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
              Étudiant en cybersécurité spécialisé en <span className="text-foreground font-medium">sécurisation des réseaux</span> et <span className="text-foreground font-medium">analyse des vulnérabilités</span>. Je conçois, audite et durcis des infrastructures.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium">
                <a href="#projects">Voir mes projets <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border hover:border-primary/60 hover:bg-primary/5">
                <a href="#contact">Me contacter</a>
              </Button>
            </div>

            <div className="mt-14 flex flex-wrap gap-6 text-sm font-mono text-muted-foreground">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Tunis, Tunisie</span>
              <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-primary" /> Master 1 — CESR</span>
              <span className="flex items-center gap-2"><Languages className="h-4 w-4 text-primary" /> Français · Lingala</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" label="01. about" title="À propos">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card-glow rounded-lg p-6 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center">
                <Terminal className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Parcours & orientation</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Étudiant en <span className="text-foreground font-medium">Master Communication Embarquée & Sécurité des Réseaux</span>, j'ai construit un socle solide en réseaux (TCP/IP, segmentation, routage) puis orienté ma trajectoire vers la cybersécurité opérationnelle : reconnaissance, analyse de trafic, détection de vulnérabilités et hardening système.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Je complète cette expertise par un profil développeur (Django, MERN) qui me permet de <span className="text-foreground font-medium">construire mes propres outils de sécurité</span> — du scanner au tableau de bord SOC.
            </p>
          </div>

          <div className="card-glow rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Objectif</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Devenir <span className="text-primary font-medium">ingénieur sécurité réseau</span>. Court terme : décrocher un stage opérationnel pour confronter mes acquis à un environnement réel.
            </p>
            <div className="mt-6 pt-6 border-t border-border space-y-2 font-mono text-xs">
              <div className="flex justify-between"><span className="text-muted-foreground">role</span><span className="text-primary">network_security</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">level</span><span>junior</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">status</span><span className="text-primary">open_to_work</span></div>
            </div>
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" label="02. skills" title="Compétences techniques">
        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([cat, items]) => (
            <div key={cat} className="card-glow rounded-lg p-6">
              <h3 className="font-semibold mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                {cat}
              </h3>
              <ul className="space-y-4">
                {items.map((s) => (
                  <li key={s.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span>{s.name}</span>
                      <span className="font-mono text-xs text-primary">{s.level}%</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent animate-bar-grow"
                        style={{ ["--bar-w" as any]: `${s.level}%`, width: `${s.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <div className="mono-label mb-4">// outils</div>
          <div className="flex flex-wrap gap-3">
            {tools.map((t) => (
              <div key={t.name} className="flex items-center gap-2 px-4 py-2 rounded-md border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all">
                <t.icon className="h-4 w-4 text-primary" />
                <span className="text-sm font-mono">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Projects — Security */}
      <Section id="projects" label="03. projects" title="Projets sécurité & réseau">
        <div className="grid md:grid-cols-2 gap-5">
          {securityProjects.map((p) => (
            <article key={p.n} className="card-glow rounded-lg p-6 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <p.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-muted-foreground">PROJ_{p.n}</div>
                    <div className="font-mono text-xs text-primary">{p.type}</div>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={p.status === "Achevé"
                    ? "border-primary/40 text-primary bg-primary/5"
                    : "border-warning/40 text-warning bg-warning/5"}
                >
                  {p.status === "Achevé" ? "● Achevé" : "◌ En cours"}
                </Badge>
              </div>

              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{p.objective}</p>

              <ul className="space-y-1.5 mb-5">
                {p.bullets.map((b) => (
                  <li key={b} className="text-sm text-muted-foreground flex gap-2">
                    <span className="text-primary font-mono mt-0.5">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                {p.stack.map((s) => (
                  <span key={s} className="text-xs font-mono px-2 py-0.5 rounded bg-secondary text-secondary-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Dev projects */}
        <div className="mt-16">
          <div className="mono-label mb-3">// dev_portfolio</div>
          <h3 className="text-2xl font-bold mb-6">Projets développement</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {devProjects.map((p) => (
              <article key={p.title} className="card-glow rounded-lg p-6">
                <div className="w-10 h-10 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center mb-4">
                  <p.icon className="h-5 w-5 text-accent" />
                </div>
                <div className="font-mono text-xs text-accent mb-1">{p.type}</div>
                <h4 className="font-semibold mb-3">{p.title}</h4>
                <ul className="space-y-1 mb-4">
                  {p.bullets.map((b) => (
                    <li key={b} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-accent">·</span>{b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span key={s} className="text-xs font-mono px-2 py-0.5 rounded bg-secondary text-secondary-foreground">{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Looking for + Learning */}
      <Section id="learning" label="04. roadmap" title="Ce que je cherche & ce que j'apprends">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card-glow rounded-lg p-7">
            <div className="flex items-center gap-3 mb-4">
              <Target className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Ce que je cherche</h3>
            </div>
            <div className="font-mono text-sm space-y-3 mb-4">
              <div className="flex items-start gap-3">
                <span className="text-primary">$</span>
                <span>recherche --type=stage --domaine="sécurité réseau" --durée=1mois</span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Je recherche un <span className="text-primary font-medium">stage d'1 mois en sécurité réseau</span> pour mettre en pratique mes compétences sur une infrastructure réelle : audit, hardening, analyse d'incidents.
            </p>
          </div>

          <div className="card-glow rounded-lg p-7">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">En cours d'apprentissage</h3>
            </div>
            <ul className="space-y-3">
              {[
                { name: "Pentesting", desc: "Méthodologies offensives & exploitation" },
                { name: "SOC", desc: "Détection, corrélation, réponse à incident" },
                { name: "Sécurité avancée", desc: "Threat hunting & forensics" },
              ].map((l) => (
                <li key={l.name} className="flex items-start gap-3 p-3 rounded-md bg-secondary/50 border border-border">
                  <Wifi className="h-4 w-4 text-primary mt-1 animate-pulse-glow" />
                  <div>
                    <div className="font-medium">{l.name}</div>
                    <div className="text-sm text-muted-foreground">{l.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" label="05. contact" title="Travaillons ensemble">
        <div className="card-glow rounded-lg p-8 md:p-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 font-mono text-xs text-primary">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" /> CONNECTION_OPEN
          </div>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Un projet en sécurité réseau ?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Je suis ouvert aux opportunités de stage, missions courtes et collaborations techniques.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="mailto:bitulu.beni@example.com"><Mail className="mr-2 h-4 w-4" /> bitulu.beni@example.com</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border hover:border-primary/60 hover:bg-primary/5">
              <a href="tel:+21600000000"><Phone className="mr-2 h-4 w-4" /> Téléphone</a>
            </Button>
          </div>
          <div className="mt-8 pt-8 border-t border-border font-mono text-xs text-muted-foreground">
            <span className="text-primary">{"//"}</span> Réponse sous 24-48h · Basé à Tunis · Ouvert au remote
          </div>
        </div>
      </Section>

      <footer className="border-t border-border py-8 mt-10">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-mono">
          <div>© {new Date().getFullYear()} Bitulu Beni — All systems secure.</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            uptime: 100%
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
