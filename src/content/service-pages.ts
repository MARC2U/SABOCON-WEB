import type { Locale, services } from "./site";

type ServiceSlug = (typeof services)[number]["slug"];

type ServiceCopy = {
  title: string;
  question: string;
  description: string;
  answer: string;
  deliverables: string[];
};

export const servicePages: Record<string, {
  copy: Record<Locale, ServiceCopy>;
  projects: string[];
}> = {
  "brand-strategy": {
    projects: ["rieger-hofmann", "mainglueckskind"],
    copy: {
      de: {
        title: "Markenstrategie und Corporate Design",
        question: "Wie wird unsere Marke klarer und wiedererkennbar?",
        description: "SABOCON entwickelt Markenstrategie, visuelle Identitäten und Corporate Design für Marken, die über alle Kontaktpunkte erkennbar bleiben.",
        answer: "Wir klären zuerst, wen ihr erreichen wollt, wofür eure Marke steht und was sie von anderen unterscheidet. Daraus entwickeln wir eine Positionierung und eine visuelle Identität, die sich vom ersten Kontakt bis zur Website und Kampagne wiedererkennen lässt.",
        deliverables: ["Positionierung, Zielgruppen und Kernbotschaften", "Logo, Typografie, Farben und Bildsprache", "Gestaltungsrichtlinien und Vorlagen für den Alltag"],
      },
      en: {
        title: "Brand strategy and visual identity",
        question: "How do we make our brand clearer and easier to recognise?",
        description: "SABOCON develops brand strategy, visual identities and design systems for consistent communication across channels.",
        answer: "We clarify who you want to reach, what your brand stands for and what makes it distinctive. We use that foundation to develop a position and visual identity people can recognise across your website, campaigns and everyday communications.",
        deliverables: ["Positioning, audiences and key messages", "Logo, typography, colour and imagery", "Guidelines and templates for everyday use"],
      },
      fr: {
        title: "Stratégie de marque et identité visuelle",
        question: "Comment rendre notre marque plus claire et reconnaissable ?",
        description: "SABOCON développe des stratégies de marque, des identités visuelles et des systèmes graphiques pour une communication cohérente.",
        answer: "Nous définissons le public à toucher, ce que représente votre marque et ce qui la distingue. Sur cette base, nous développons un positionnement et une identité visuelle reconnaissable sur votre site, dans vos campagnes et dans votre communication quotidienne.",
        deliverables: ["Positionnement, publics et messages clés", "Logo, typographie, couleurs et univers visuel", "Charte graphique et modèles pour le quotidien"],
      },
    },
  },
  "web-design-and-applications": {
    projects: ["mainglueckskind", "treedonator"],
    copy: {
      de: {
        title: "Webdesign und digitale Anwendungen",
        question: "Wie wird aus unserer Website ein Werkzeug, das Kunden gern nutzen?",
        description: "SABOCON konzipiert und entwickelt Websites, digitale Anwendungen und interaktive Plattformen mit klaren Nutzerwegen.",
        answer: "Wir beginnen mit der Aufgabe, die eure Besucher erledigen möchten. Das kann eine Buchung, eine Anfrage oder die Auswahl eines Pflanzorts sein. Daraus entstehen Seitenstruktur, Oberfläche und technische Lösung. Für Inhalte, die euer Team selbst pflegt, wählen wir ein passendes Redaktionssystem.",
        deliverables: ["Seitenstruktur, Nutzerführung und responsives Interface-Design", "Entwicklung von Websites, Anfragen, Buchungen und interaktiven Funktionen", "CMS, redaktionelle Abläufe und technische Übergabe"],
      },
      en: {
        title: "Web design and digital applications",
        question: "How can our website become a tool customers enjoy using?",
        description: "SABOCON designs and builds websites, digital applications and interactive platforms with clear user journeys.",
        answer: "We start with what visitors want to do, whether that is making a booking, submitting an enquiry or selecting a planting location. That task informs the site structure, interface and technical approach. We choose a CMS that suits how your team publishes content.",
        deliverables: ["Information architecture, user journeys and responsive interfaces", "Development of websites, enquiries, bookings and interactive features", "CMS, editorial workflows and technical handover"],
      },
      fr: {
        title: "Web design et applications numériques",
        question: "Comment créer un site que les clients auront envie d’utiliser ?",
        description: "SABOCON conçoit et développe des sites, des applications et des plateformes interactives aux parcours clairs.",
        answer: "Nous partons de ce que vos visiteurs veulent faire, qu’il s’agisse de réserver, d’envoyer une demande ou de choisir un lieu de plantation. Cette tâche guide la structure, l’interface et la solution technique. Nous choisissons un CMS adapté à votre équipe.",
        deliverables: ["Structure du site, parcours utilisateurs et interfaces responsives", "Développement de sites, de formulaires, de réservations et de fonctions interactives", "CMS, processus éditoriaux et transfert technique"],
      },
    },
  },
  "ai-and-automation": {
    projects: ["sinoscan", "treedonator"],
    copy: {
      de: {
        title: "KI-Integration und Prozessautomatisierung",
        question: "Welche Abläufe können wir sinnvoll automatisieren?",
        description: "SABOCON analysiert Arbeitsabläufe und entwickelt passende Automatisierungen, Wissenssysteme und KI-Integrationen.",
        answer: "Wir schauen zuerst, wo Informationen doppelt erfasst werden oder Rückfragen Arbeit verursachen. Für einen konkreten Ablauf halten wir Eingaben, Regeln und Ausnahmen fest. Dann testen wir einen Prototyp und entscheiden gemeinsam, welche Schritte automatisiert werden können und wo Menschen prüfen oder freigeben.",
        deliverables: ["Analyse von Abläufen, Schnittstellen und Datenquellen", "Prototyp für einen priorisierten Anwendungsfall", "Anbindung an vorhandene Systeme und Übergabe an das Team"],
      },
      en: {
        title: "AI integration and process automation",
        question: "Which workflows are worth automating?",
        description: "SABOCON analyses workflows and develops targeted automation, knowledge systems and AI integrations.",
        answer: "We start where people enter the same information twice or spend time following up. For one workflow, we define inputs, rules and exceptions. We then test a prototype and agree which steps can be automated and where people should review or approve the result.",
        deliverables: ["Analysis of workflows, integrations and data sources", "Prototype for a prioritised use case", "Integration with existing systems and team handover"],
      },
      fr: {
        title: "Intégration de l’IA et automatisation",
        question: "Quels processus gagneraient à être automatisés ?",
        description: "SABOCON analyse les processus et développe des automatisations, des systèmes de connaissances et des intégrations IA ciblés.",
        answer: "Nous repérons les doubles saisies et les échanges qui ralentissent le travail. Pour un processus concret, nous définissons les données d’entrée, les règles et les exceptions. Un prototype permet ensuite d’identifier les étapes à automatiser et celles qui nécessitent une validation humaine.",
        deliverables: ["Analyse des processus, des interfaces et des sources de données", "Prototype pour un cas d’usage prioritaire", "Intégration aux systèmes existants et transfert à l’équipe"],
      },
    },
  },
  "content-and-communication": {
    projects: ["sinoscan"],
    copy: {
      de: {
        title: "Content-Strategie und digitale Kommunikation",
        question: "Welche Inhalte helfen unseren Kunden bei ihrer Entscheidung?",
        description: "SABOCON entwickelt Content-Strategien, Kampagnen und digitale Kommunikation für Websites, Social Media und Suche.",
        answer: "Wir sammeln die Fragen, die Kunden vor einer Anfrage stellen, und ordnen sie passenden Formaten zu. Eine Leistungsseite kann das Angebot erklären, eine Fallstudie die Umsetzung zeigen und ein Social-Media-Beitrag den Einstieg liefern. Ein Redaktionsplan verbindet die Formate und legt fest, was sich messen lässt.",
        deliverables: ["Themen, Formate und Redaktionsplan", "Texte und Gestaltung für Websites, Social Media und Kampagnen", "Suchgerechte Struktur und Erfolgsmessung"],
      },
      en: {
        title: "Content strategy and digital communications",
        question: "What content helps customers make a decision?",
        description: "SABOCON develops content strategies, campaigns and digital communications for websites, social media and search.",
        answer: "We collect the questions customers ask before getting in touch and match them to the right formats. A service page can explain the offer, a case study can show the work and a social post can provide a way in. An editorial plan connects the formats and defines what to measure.",
        deliverables: ["Topics, formats and editorial planning", "Copy and design for websites, social media and campaigns", "Search-friendly content structure and measurement"],
      },
      fr: {
        title: "Stratégie de contenu et communication numérique",
        question: "Quels contenus aident nos clients à prendre une décision ?",
        description: "SABOCON développe des stratégies de contenu et des campagnes pour les sites web, les réseaux sociaux et la recherche.",
        answer: "Nous recensons les questions que posent les clients avant de vous contacter et choisissons les formats adaptés. Une page de service explique l’offre, une étude de cas montre sa mise en œuvre et une publication sociale invite à la découvrir. Un calendrier éditorial coordonne les formats et fixe les indicateurs.",
        deliverables: ["Sujets, formats et calendrier éditorial", "Rédaction et design pour sites, réseaux sociaux et campagnes", "Structure adaptée à la recherche et mesure des résultats"],
      },
    },
  },
  "sonic-branding": {
    projects: [],
    copy: {
      de: {
        title: "Sonic Branding und Sounddesign",
        question: "Wie klingt unsere Marke über alle Kanäle hinweg?",
        description: "SABOCON Sound Scouts entwickelt akustische Markenidentitäten, Sonic Logos, Musikproduktionen und Sounddesign.",
        answer: "Wir klären, an welchen Stellen eure Marke hörbar sein soll, etwa im Film, in einer App oder auf einem Event. Aus einem musikalischen Leitmotiv entstehen Varianten für die einzelnen Anwendungen, vom kurzen Sonic Logo bis zur längeren Musikproduktion.",
        deliverables: ["Klangkonzept und Sonic Logo", "Komposition, Sprachaufnahme und Sounddesign", "Abmischung, Formate und Leitlinien für die Nutzung"],
      },
      en: {
        title: "Sonic branding and sound design",
        question: "What should our brand sound like across channels?",
        description: "SABOCON Sound Scouts develops sonic identities, sonic logos, music productions and sound design.",
        answer: "We identify where your brand should be heard, such as a film, an app or a live event. We develop a musical signature and adapt it for each use, from a brief sonic logo to a longer music production.",
        deliverables: ["Sonic concept and sonic logo", "Composition, voice recording and sound design", "Mixing, delivery formats and usage guidelines"],
      },
      fr: {
        title: "Identité sonore et design sonore",
        question: "Comment notre marque doit-elle sonner sur chaque canal ?",
        description: "SABOCON Sound Scouts crée des identités sonores, des logos sonores, des compositions musicales et du design sonore.",
        answer: "Nous identifions les moments où votre marque doit se faire entendre, par exemple dans une vidéo, une application ou un événement. Un thème musical sert ensuite de base aux déclinaisons, du logo sonore court à une production musicale plus longue.",
        deliverables: ["Concept sonore et logo sonore", "Composition, enregistrement de voix et design sonore", "Mixage, formats de livraison et recommandations d’utilisation"],
      },
    },
  },
};

export function getServicePath(slug: ServiceSlug) {
  return `/services/${slug}`;
}
