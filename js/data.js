/* ============================================================
   DATA.JS — Toutes les informations du portfolio sont ici.
   Modifie UNIQUEMENT ce fichier pour mettre à jour le site.
   Chaque champ texte est un objet { fr, en }.
   ============================================================ */

const portfolioData = {
  personal: {
    name: "Hicham Mellal",
    title: { fr: "Développeur Full-Stack", en: "Full-Stack Developer" },
    location: { fr: "Tizi-Ouzou, Algérie", en: "Tizi-Ouzou, Algeria" },
    phone: "+213 654 865 281",
    email: "hichammellal.dev@gmail.com",
    mobility: { fr: "Mobilité internationale", en: "International mobility" },
    available: { fr: "Disponible pour opportunités internationales", en: "Available for international opportunities" },
    heroText: {
      fr: "Je conçois et développe des applications web, des solutions SaaS et des logiciels de gestion adaptés aux besoins métiers.",
      en: "I design and build web applications, SaaS solutions and business management software tailored to real-world needs."
    },
    cvLink: { fr: "assets/cv/CV-Hicham-Mellal.pdf", en: "assets/cv/CV-Hicham-Mellal-EN.pdf" },
    /* Liens publics : laisser "" pour masquer un lien */
    github: "", // masqué pour l'instant (à remettre : "https://github.com/Degital-it")
    linkedin: "",
    photo: "assets/images/hicham1.webp",
    showPhoto: true
  },

  about: {
    fr: "Développeur full-stack titulaire d'un BTS en Informatique (Développement d'Applications Multiplateformes), avec une expérience concrète dans la conception et la livraison d'applications web, de solutions SaaS et de logiciels de gestion. Indépendant depuis 2025, je réalise des projets pour des clients professionnels et développe mes propres produits SaaS. À l'aise sur le frontend, le backend, les bases de données, l'intégration d'API et le déploiement, je souhaite rejoindre une équipe technique pour contribuer à des projets logiciels concrets.",
    en: "Full-stack developer with a BTS in Computer Science (Multiplatform Application Development), with hands-on experience designing and delivering web applications, SaaS solutions and management software. Independent since 2025, I build projects for professional clients and develop my own SaaS products. Comfortable across frontend, backend, databases, API integration and deployment, I want to join a technical team to contribute to concrete software projects."
  },

  stats: [
    { value: "9+", label: { fr: "Projets réalisés", en: "Projects delivered" }, note: "Cf. projets ci-dessous" },
    { value: "2025", label: { fr: "Indépendant depuis", en: "Independent since" }, note: "" },
    { value: "20+", label: { fr: "Technologies", en: "Technologies" }, note: "" }
  ],

  /* Compétences par catégorie — ajouter/retirer des items librement */
  skills: [
    { category: { fr: "Frontend", en: "Frontend" }, items: ["React","TypeScript","Next.js","Angular","JavaScript","Tailwind CSS","HTML5","CSS3","Bootstrap"] },
    { category: { fr: "Backend", en: "Backend" }, items: ["Laravel","PHP","Laravel Sanctum","Java","Java EE","C#",".NET / ASP.NET"] },
    { category: { fr: "Bases de données", en: "Databases" }, items: ["PostgreSQL","MySQL","MariaDB","Row Level Security"] },
    { category: { fr: "API & intégration", en: "API & integration" }, items: ["REST API",{ fr: "Intégration de services externes", en: "Third-party service integration" },"WhatsApp Business API"] },
    { category: { fr: "Outils", en: "Tools" }, items: ["Git","GitHub","PHPUnit","Vitest","Postman","VS Code","Claude Code","Android Studio"] },
    { category: { fr: "Déploiement", en: "Deployment" }, items: [{ fr: "Déploiement sur VPS", en: "VPS deployment" },"Hostinger",{ fr: "DNS et noms de domaine", en: "DNS & domains" },"Netlify",{ fr: "Linux (notions)", en: "Linux (basics)" }] },
  ],

  /* Expérience professionnelle */
  experiences: [
    {
      role: { fr: "Développeur Full-Stack Freelance", en: "Freelance Full-Stack Developer" },
      company: { fr: "Auto-entrepreneur", en: "Self-employed" },
      period: { fr: "Mai 2025 – Présent", en: "May 2025 – Present" },
      bullets: {
        fr: [
          "Gestion du cycle complet des projets : recueil des besoins, conception, développement, tests, livraison et suivi.",
          "Développement de solutions web, SaaS et logiciels de gestion adaptés aux besoins métier de clients professionnels.",
          "Intégration de bases de données et de services externes."
        ],
        en: [
          "Full project lifecycle management: requirements gathering, design, development, testing, delivery and follow-up.",
          "Development of web solutions, SaaS and management software tailored to professional clients' business needs.",
          "Database and external service integration."
        ]
      }
    },
    {
      role: { fr: "Agent de Dispatch", en: "Dispatch Agent" },
      company: { fr: "Entreprise de livraison", en: "Delivery company" },
      period: { fr: "Oct. 2025 – Mars 2026", en: "Oct. 2025 – Mar. 2026" },
      bullets: {
        fr: ["Coordination des tournées de livraison en temps réel, suivi opérationnel des livreurs et résolution des incidents."],
        en: ["Real-time coordination of delivery routes, operational tracking of drivers and incident resolution."]
      }
    },
    {
      role: { fr: "Commerçant E-commerce", en: "E-commerce Merchant" },
      company: { fr: "Activité indépendante", en: "Independent activity" },
      period: { fr: "2023 – Présent", en: "2023 – Present" },
      bullets: {
        fr: ["Gestion d'une activité de vente en ligne en parallèle du développement : publicité Facebook / TikTok, création de contenus et gestion des réseaux sociaux."],
        en: ["Managing an online sales activity alongside development: Facebook / TikTok advertising, content creation and social media management."]
      }
    }
  ],

  /* Projets — chaque objet génère une carte + une page détail via project.html?id=... */
  projects: [
{
  id: "rentivo",
  featured: true,
  /* Chiffres clés affichés sur la carte « Projet phare » */
  metrics: [
    { value: "1 200+", label: { fr: "tests automatisés", en: "automated tests" } },
    { value: "RLS", label: { fr: "isolation PostgreSQL", en: "PostgreSQL isolation" } },
    { value: "FR · AR", label: { fr: "arabe de droite à gauche", en: "right-to-left Arabic" } }
  ],

  title: {
    fr: "Rentivo : SaaS multi-agences pour la location de véhicules",
    en: "Rentivo: multi-tenant SaaS for car rental agencies"
  },

  client: {
    fr: "Produit personnel",
    en: "Personal product"
  },

  category: "saas",

  type: {
    fr: "Produit SaaS personnel",
    en: "Personal SaaS product"
  },

  status: {
    fr: "En cours",
    en: "In progress"
  },

  short: {
    fr: "Logiciel SaaS B2B pour les agences de location de voitures : flotte, clients, réservations, contrats et abonnements, dans une seule application partagée par plusieurs agences. Laravel 13 + PostgreSQL (Row Level Security), React + TypeScript, interface en français et en arabe, mode sombre et mobile.",
    en: "B2B SaaS for car rental agencies: fleet, customers, reservations, contracts and subscriptions in a single application shared by many agencies. Laravel 13 + PostgreSQL (Row Level Security), React + TypeScript, French and Arabic interface, dark mode and mobile."
  },

  context: {
    fr: "Rentivo est mon propre produit, destiné à être vendu par abonnement mensuel aux agences de location de voitures, d'abord en Algérie puis à l'international. Beaucoup d'agences travaillent encore avec des carnets, Excel et WhatsApp : pas de vue claire sur les véhicules disponibles, des contrats papier et des documents clients dispersés. J'ai rédigé le cahier des charges (32 sections), un dictionnaire de champs, un plan des modules et un design system complet, puis je développe l'application module par module, chacun livré de bout en bout (base, API, écrans, tests).",
    en: "Rentivo is my own product, designed to be sold as a monthly subscription to car rental agencies, first in Algeria and then internationally. Many agencies still run on notebooks, Excel and WhatsApp: no clear view of available cars, paper contracts and scattered customer documents. I wrote the specification (32 sections), a field dictionary, a module plan and a full design system, then build the application module by module, each one delivered end to end (database, API, screens, tests)."
  },

  problem: {
    fr: "Plusieurs agences partagent la même application : les données d'une agence ne doivent jamais être visibles par une autre, même en cas de bug dans le code. Un véhicule ne doit jamais être réservé deux fois sur la même période. Les droits des employés doivent être fins (rôles, succursales), les pièces d'identité et permis des clients protégés, les montants exacts, et l'interface utilisable en arabe (de droite à gauche) comme en français, sur ordinateur comme sur téléphone au comptoir.",
    en: "Many agencies share the same application: one agency's data must never be visible to another, even if there is a bug in the code. A vehicle must never be booked twice for the same period. Employee permissions must be fine-grained (roles, branches), customers' ID cards and licences protected, amounts exact, and the interface usable in Arabic (right-to-left) as well as French, on desktop and on a phone at the counter."
  },

  solution: {
    fr: "Backend Laravel 13 (PHP 8.4) en monolithe modulaire (Actions, FormRequests, Resources) sur PostgreSQL 18. Isolation des données à deux niveaux : un Global Scope Laravel et la Row Level Security de PostgreSQL (avec FORCE), l'agence étant toujours déduite de l'utilisateur connecté côté serveur. Authentification Sanctum en mode SPA (cookies httpOnly + CSRF), rôles et permissions par agence avec spatie/laravel-permission, clés UUIDv7, montants en centimes, journal d'audit. Frontend React 19 + TypeScript + Vite + Tailwind + shadcn/ui, TanStack Query, i18next (FR / AR en RTL), mode sombre, et un design system unique documenté qui sert de référence à chaque écran. Une Console d'administration séparée (avec double authentification) gère les agences, les plans, les abonnements et la validation des paiements.",
    en: "Laravel 13 (PHP 8.4) modular monolith (Actions, FormRequests, Resources) on PostgreSQL 18. Two layers of data isolation: a Laravel Global Scope and PostgreSQL Row Level Security (with FORCE), the agency always resolved server-side from the authenticated user. Sanctum SPA authentication (httpOnly cookies + CSRF), per-agency roles and permissions with spatie/laravel-permission, UUIDv7 keys, amounts in cents, audit log. React 19 + TypeScript + Vite + Tailwind + shadcn/ui frontend with TanStack Query, i18next (FR / AR in RTL), dark mode, and a single documented design system used as the reference for every screen. A separate admin Console (with two-factor authentication) manages agencies, plans, subscriptions and payment validation."
  },

  features: {
    fr: [
      "Multi-tenant : une seule base, isolation par Row Level Security PostgreSQL, testée agence A contre agence B",
      "Véhicules : catégories, photos, documents (assurance, contrôle technique, vignette) avec alertes d'échéance, kilométrage, maintenance, état et dommages",
      "Clients : fiche complète, pièce d'identité et permis, documents, notes, détection des doublons, liste noire",
      "Réservations : planning de disponibilité, contrôle des conflits côté serveur, location immédiate au comptoir",
      "Employés et rôles : 54 permissions, rôles personnalisés, succursales, mot de passe provisoire",
      "Console d'administration : inscriptions, agences, plans et tarifs, abonnements, paiements BaridiMob / CCP validés sur reçu, alertes",
      "Interface FR / AR (RTL), mode sombre, version mobile (listes en cartes, barre d'onglets)",
      "Plus de 600 tests backend (PHPUnit) et 600 tests frontend (Vitest)",
      "À venir : contrats avec état des lieux, signature et PDF FR / AR, paiements et cautions, caisse, tableau de bord"
    ],
    en: [
      "Multi-tenant: one database, PostgreSQL Row Level Security isolation, tested agency A against agency B",
      "Vehicles: categories, photos, documents (insurance, inspection, road tax) with expiry alerts, mileage, maintenance, condition and damages",
      "Customers: full profile, ID card and driving licence, documents, notes, duplicate detection, blacklist",
      "Reservations: availability planning, server-side conflict checks, walk-in rentals at the counter",
      "Employees and roles: 54 permissions, custom roles, branches, temporary passwords",
      "Admin Console: sign-ups, agencies, plans and pricing, subscriptions, BaridiMob / CCP payments validated from receipts, alerts",
      "FR / AR (RTL) interface, dark mode, mobile version (lists as cards, tab bar)",
      "600+ backend tests (PHPUnit) and 600+ frontend tests (Vitest)",
      "Coming next: contracts with vehicle inspection, signature and FR / AR PDF, payments and deposits, cash desk, dashboard"
    ]
  },

  role: {
    fr: "Projet mené seul de bout en bout : analyse du métier, cahier des charges, architecture, modélisation de la base, design system et maquettes, backend, frontend, tests et documentation technique. Je travaille avec Claude Code comme assistant de développement, en relisant et en validant chaque étape.",
    en: "Solo project, end to end: business analysis, specification, architecture, database design, design system and mockups, backend, frontend, tests and technical documentation. I use Claude Code as a development assistant, reviewing and validating every step."
  },

  technologies: [
    "Laravel 13",
    "PHP 8.4",
    "PostgreSQL 18",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "TanStack Query",
    "Sanctum",
    "PHPUnit",
    "Vitest"
  ],

  filters: ["web", "saas", "backend", "frontend", "personal", "in-progress"],

  images: [
    "assets/images/rentivo/01-planning.webp"
  ],

  /* Galerie de la page détail. note = mention sous la galerie */
  gallery: {
    note: {
      fr: "Écrans issus des maquettes de l'application, avec des données de démonstration.",
      en: "Screens taken from the application mockups, with demo data."
    },
    items: [
      { src: "assets/images/rentivo/01-planning.webp", caption: { fr: "Planning de disponibilité des véhicules", en: "Vehicle availability planning" } },
      { src: "assets/images/rentivo/02-vehicules.webp", caption: { fr: "Flotte : statuts et échéances des documents", en: "Fleet: statuses and document expiry" } },
      { src: "assets/images/rentivo/03-fiche-client.webp", caption: { fr: "Fiche client", en: "Customer profile" } },
      { src: "assets/images/rentivo/04-reservations-arabe-sombre.webp", caption: { fr: "Réservations en arabe (RTL), mode sombre", en: "Reservations in Arabic (RTL), dark mode" } },
      { src: "assets/images/rentivo/05-contrat-signature.webp", caption: { fr: "Contrat : signature et aperçu PDF", en: "Contract: signature and PDF preview" } },
      { src: "assets/images/rentivo/06-console-agence.webp", caption: { fr: "Console d'administration : abonnement d'une agence", en: "Admin Console: an agency's subscription" } },
      { src: "assets/images/rentivo/07-mobile.webp", caption: { fr: "Version mobile, en français et en arabe", en: "Mobile version, in French and Arabic" } }
    ]
  },

  github: "",
  demo: ""
},

{
  id: "plateforme-ecommerce-cod",

  title: {
    fr: "Orderly : plateforme e-commerce COD sur mesure",
    en: "Orderly: custom cash-on-delivery e-commerce platform"
  },

  client: {
    fr: "Projet personnel",
    en: "Personal project"
  },

  category: "web",

  type: {
    fr: "Application métier / plateforme e-commerce",
    en: "Business application / e-commerce platform"
  },

  status: {
    fr: "En production (version 1)",
    en: "In production (version 1)"
  },

  short: {
    fr: "Ma propre alternative à Shopify, sans abonnement, pensée pour vendre et livrer en Algérie : page de vente, prise de commande, appels de confirmation, envoi des colis aux sociétés de livraison par API et suivi, dans une administration installable sur téléphone.",
    en: "My own Shopify alternative, with no subscription, built to sell and deliver in Algeria: sales page, order intake, confirmation calls, parcel dispatch to delivery companies through their APIs and tracking, in an admin panel that installs on a phone."
  },

  context: {
    fr: "Je vends en ligne en Algérie depuis 2023, avec paiement à la livraison (COD). Plutôt que de payer chaque mois un abonnement à Shopify ou à un outil équivalent, peu adaptés à la confirmation par téléphone et aux sociétés de livraison locales, j'ai construit ma propre plateforme pour gérer cette activité de bout en bout.",
    en: "I have been selling online in Algeria since 2023, with cash on delivery (COD). Instead of paying a monthly subscription to Shopify or a similar tool, which fit poorly with phone confirmation and local delivery companies, I built my own platform to run the business end to end."
  },

  problem: {
    fr: "En vente COD, chaque commande doit être confirmée par téléphone avant l'envoi, sinon les colis reviennent. Il fallait suivre les appels et les relances, ne pas perdre les clients qui abandonnent le formulaire, créer les colis chez la société de livraison sans ressaisie, gérer le stock et les variantes (coloris, pointures), être prévenu de chaque commande même loin de l'ordinateur, mesurer l'efficacité des publicités et filtrer les fausses commandes.",
    en: "With COD, every order has to be confirmed by phone before shipping, otherwise parcels come back. I needed to track calls and follow-ups, keep the customers who abandon the order form, create parcels with the delivery company without retyping anything, manage stock and variants (colours, shoe sizes), be notified of every order even away from the computer, measure ad performance and filter out fake orders."
  },

  solution: {
    fr: "Une plateforme web légère : pages de vente et administration en HTML, CSS et JavaScript, logique serveur en fonctions serverless sur Vercel, données dans Supabase (PostgreSQL). Chaque commande suit un parcours clair : nouvelle, à confirmer (jusqu'à 3 appels par jour pendant 3 jours, avec relances), confirmée, expédiée, livrée ou retournée, avec un historique complet. Depuis la fiche de la commande, un clic crée le colis chez World Express (via ECOTRACK) ou Anderson grâce à leurs API, et le numéro de suivi est enregistré sur la commande. Un message WhatsApp prérempli (récapitulatif et photo du produit) s'ouvre en un clic pour confirmer avec le client. Les paniers abandonnés sont enregistrés pendant la saisie du formulaire, avec appel et WhatsApp en un clic. L'administration est installable comme une application (PWA) et envoie une notification push et un message Telegram à chaque nouvelle commande. Un tableau de bord des visiteurs et le suivi Meta (Pixel et API de conversions) mesurent l'efficacité des publicités.",
    en: "A lightweight web platform: sales pages and admin panel in HTML, CSS and JavaScript, server logic in serverless functions on Vercel, data in Supabase (PostgreSQL). Each order follows a clear flow: new, to confirm (up to 3 calls a day over 3 days, with follow-ups), confirmed, shipped, delivered or returned, with a full history. From the order page, one click creates the parcel with World Express (through ECOTRACK) or Anderson using their APIs, and the tracking number is saved on the order. A prefilled WhatsApp message (summary and product photo) opens in one click to confirm with the customer. Abandoned carts are captured while the form is being filled in, with one-click call and WhatsApp. The admin panel installs like an app (PWA) and sends a push notification and a Telegram message for every new order. A visitor dashboard and Meta tracking (Pixel and Conversions API) measure ad performance."
  },

  features: {
    fr: [
      "Gestion des commandes : statuts, filtres, fiche détaillée et historique de chaque commande",
      "Suivi des appels de confirmation : jusqu'à 3 tentatives par jour sur 3 jours, avec relances",
      "Envoi des colis depuis l'administration vers World Express (ECOTRACK) ou Anderson via leurs API, numéro de suivi enregistré sur la commande",
      "Message WhatsApp prérempli en un clic (récapitulatif et photo du produit) pour confirmer avec le client",
      "Paniers abandonnés récupérés pendant la saisie, avec appel et WhatsApp en un clic",
      "Gestion du stock et des variantes (coloris, pointures) sans toucher au code",
      "Notifications de nouvelle commande sur téléphone (push et Telegram)",
      "Administration installable comme une application (PWA), adaptée au mobile",
      "Tableau de bord des visiteurs et entonnoir de conversion",
      "Suivi publicitaire Meta : Pixel et API de conversions côté serveur",
      "Protection contre les fausses commandes et accès administrateur sécurisé",
      "Export des commandes vers Excel"
    ],
    en: [
      "Order management: statuses, filters, detailed order page and full history of each order",
      "Confirmation call tracking: up to 3 attempts a day over 3 days, with follow-ups",
      "Parcel dispatch from the admin panel to World Express (ECOTRACK) or Anderson through their APIs, tracking number saved on the order",
      "One-click prefilled WhatsApp message (summary and product photo) to confirm with the customer",
      "Abandoned carts captured while the form is filled in, with one-click call and WhatsApp",
      "Stock and variant management (colours, shoe sizes) without touching the code",
      "New-order notifications on the phone (push and Telegram)",
      "Admin panel installable as an app (PWA), mobile-friendly",
      "Visitor dashboard and conversion funnel",
      "Meta ad tracking: Pixel and server-side Conversions API",
      "Fake-order protection and secure admin access",
      "Order export to Excel"
    ]
  },

  role: {
    fr: "Projet mené seul : conception, développement, déploiement et maintenance. Je l'utilise au quotidien pour ma propre activité de vente en ligne.",
    en: "Solo project: design, development, deployment and maintenance. I use it every day for my own online sales business."
  },

  technologies: [
    "JavaScript",
    "HTML / CSS",
    "Vercel Serverless",
    "Supabase",
    "PostgreSQL",
    "ECOTRACK API",
    "Anderson API",
    "Web Push (PWA)",
    "Telegram Bot API",
    "Meta Pixel & CAPI",
    "Git"
  ],

  filters: ["web", "frontend", "backend", "personal", "delivered"],

  images: [
    "assets/images/orderly/01-accueil.webp"
  ],

  gallery: {
    note: {
      fr: "Écrans de l'application en production, reconstitués avec des données fictives : boutiques, clients, numéros, commandes et chiffres ne sont pas réels, et aucun identifiant ni clé n'est affiché.",
      en: "Screens of the production application, recreated with fictitious data: stores, customers, phone numbers, orders and figures are not real, and no IDs or keys are shown."
    },
    items: [
      { src: "assets/images/orderly/01-accueil.webp", caption: { fr: "Accueil : commandes, confirmation, chiffre d'affaires et livraison", en: "Home: orders, confirmation, revenue and delivery" } },
      { src: "assets/images/orderly/02-commandes.webp", caption: { fr: "Commandes : onglets confirmation, expédition et suivi, filtres", en: "Orders: confirmation, shipping and tracking tabs, filters" } },
      { src: "assets/images/orderly/03-fiche-commande.webp", caption: { fr: "Fiche commande : appels de confirmation sur 3 jours et historique", en: "Order page: confirmation calls over 3 days and history" } },
      { src: "assets/images/orderly/04-expedition.webp", caption: { fr: "Envoi du colis à la société de livraison par API", en: "Sending the parcel to the delivery company through its API" } },
      { src: "assets/images/orderly/05-paniers-abandonnes.webp", caption: { fr: "Paniers abandonnés, avec WhatsApp en un clic", en: "Abandoned carts, with one-click WhatsApp" } },
      { src: "assets/images/orderly/06-visiteurs.webp", caption: { fr: "Visiteurs et entonnoir de conversion", en: "Visitors and conversion funnel" } },
      { src: "assets/images/orderly/07-reglages.webp", caption: { fr: "Réglages : notifications, variantes et connexions", en: "Settings: notifications, variants and connections" } },
      { src: "assets/images/orderly/08-mobile.webp", caption: { fr: "Administration sur téléphone (PWA)", en: "Admin panel on a phone (PWA)" } }
    ]
  },

  github: "",
  demo: ""
},

{
  id: "saas-notifications-livraison",

  metrics: [
    { value: "100+", label: { fr: "expéditeurs synchronisés", en: "synced shippers" } },
    { value: "15 min", label: { fr: "cycle de synchronisation", en: "sync cycle" } },
    { value: "800+", label: { fr: "messages WhatsApp par jour", en: "WhatsApp messages a day" } }
  ],

  title: {
    fr: "Notifications WhatsApp automatiques pour une société de livraison",
    en: "Automated WhatsApp notifications for a delivery company"
  },

  client: {
    fr: "Société de livraison algérienne",
    en: "Algerian delivery company"
  },

  category: "saas",

  type: {
    fr: "Projet client",
    en: "Client project"
  },

  status: {
    fr: "Livré et en production",
    en: "Delivered and in production"
  },

  short: {
    fr: "Application web Laravel qui synchronise les colis de plus de 100 expéditeurs depuis la plateforme de suivi Ecotrack et prévient automatiquement chaque client final sur WhatsApp (API WhatsApp Business de Meta), avec suivi des statuts en temps réel, gestion des erreurs et relance en un clic.",
    en: "Laravel web application that syncs parcels from 100+ shippers out of the Ecotrack tracking platform and automatically notifies each end customer on WhatsApp (Meta WhatsApp Business API), with real-time status tracking, error handling and one-click retry."
  },

  context: {
    fr: "Une société de livraison algérienne travaillait avec plus d'une centaine d'expéditeurs (boutiques en ligne) via la plateforme de suivi Ecotrack. Ses clients finaux n'étaient prévenus de l'arrivée de leur colis que par des appels ou des messages manuels. L'objectif était de centraliser les données de livraison et d'automatiser les notifications WhatsApp, à grande échelle.",
    en: "An Algerian delivery company worked with over a hundred shippers (online stores) through the Ecotrack tracking platform. End customers were only told their parcel was on its way through phone calls or manual messages. The goal was to centralize delivery data and automate WhatsApp notifications at scale."
  },

  problem: {
    fr: "Les notifications manuelles demandaient un temps de travail important et arrivaient souvent en retard. Les clients n'avaient pas toujours les informations utiles, en particulier pour les colis livrés en point relais (Stop Desk) : adresse du bureau, localisation GPS. Il n'y avait aucune visibilité sur les messages réellement reçus, lus ou en échec. Et le volume, plusieurs milliers de colis actifs et plus de 100 comptes expéditeurs, rendait tout suivi manuel impossible.",
    en: "Manual notifications took a lot of staff time and often arrived late. Customers did not always get the information they needed, especially for parcels delivered to a pickup point (Stop Desk): office address, GPS location. There was no visibility on which messages were actually delivered, read or failed. And the volume, several thousand active parcels and more than 100 shipper accounts, made any manual follow-up impossible."
  },

  solution: {
    fr: "Conception et développement d'une application web Laravel connectée à l'API Ecotrack et à l'API WhatsApp Business (Meta Cloud API). Toutes les 15 minutes, le système récupère les colis de chaque expéditeur et détecte les nouveaux colis en livraison et les changements de statut. Chaque nouveau colis déclenche un job en file d'attente qui choisit le bon modèle de message (livraison à domicile, ou Stop Desk avec l'adresse et le lien GPS du point relais) et l'envoie sur WhatsApp. Un webhook Meta reçoit les statuts (envoyé, livré, lu, échec) et met à jour la base ; à la confirmation de livraison du message, un commentaire est ajouté automatiquement sur le colis dans Ecotrack. Côté fiabilité : workers gérés par Supervisor, nouvelles tentatives sur les erreurs temporaires, arrêt immédiat sur les erreurs définitives (numéro sans WhatsApp, numéro invalide), et une tâche planifiée qui marque « non confirmés » les messages restés sans réponse après 24 h. L'interface d'administration regroupe le tableau de bord, l'historique des envois, la page des erreurs avec relance en un clic, la gestion des expéditeurs et la configuration des points relais par commune. L'application tourne sur un VPS Linux (Nginx, PHP-FPM, MySQL), avec supervision des services, nettoyage des logs et optimisation des requêtes.",
    en: "Design and development of a Laravel web application connected to the Ecotrack API and the WhatsApp Business API (Meta Cloud API). Every 15 minutes, the system fetches each shipper's parcels and detects new out-for-delivery parcels and status changes. Each new parcel triggers a queued job that picks the right message template (home delivery, or Stop Desk with the pickup point's address and GPS link) and sends it on WhatsApp. A Meta webhook receives statuses (sent, delivered, read, failed) and updates the database; once a message is confirmed delivered, a comment is automatically added to the parcel in Ecotrack. For reliability: workers managed by Supervisor, retries on temporary errors, immediate stop on permanent errors (number without WhatsApp, invalid number), and a scheduled task that flags messages left unanswered after 24 hours as \"unconfirmed\". The admin interface includes the dashboard, sent-message history, an errors page with one-click retry, shipper management and pickup-point configuration by municipality. The application runs on a Linux VPS (Nginx, PHP-FPM, MySQL), with service monitoring, log cleanup and query optimization."
  },

  features: {
    fr: [
      "Intégration de l'API WhatsApp Business (modèles de messages approuvés par Meta)",
      "Intégration de l'API Ecotrack (colis, statuts, communes, wilayas)",
      "Synchronisation automatique toutes les 15 minutes, pour plus de 100 expéditeurs",
      "Modèles de message distincts : domicile, Stop Desk avec ou sans informations du point relais",
      "Traitement asynchrone par files d'attente et workers Supervisor",
      "Webhooks Meta : suivi des statuts livré, lu et échec",
      "Commentaire automatique dans Ecotrack après livraison du message",
      "Tableau de bord : colis en traitement, envois du jour, échecs",
      "Historique des envois réussis, filtrable par date et par expéditeur",
      "Page des erreurs classées par type (sans WhatsApp, numéro invalide, non confirmés) avec relance",
      "Gestion des points relais (GPS, téléphone, adresse) par commune",
      "Gestion des expéditeurs avec validation du token Ecotrack",
      "Réglage du mode automatique ou manuel et des modèles de message",
      "Supervision et maintenance du serveur (logs, disque, workers, planification)"
    ],
    en: [
      "WhatsApp Business API integration (Meta-approved message templates)",
      "Ecotrack API integration (parcels, statuses, municipalities, provinces)",
      "Automatic sync every 15 minutes for 100+ shippers",
      "Separate message templates: home delivery, Stop Desk with or without pickup-point details",
      "Asynchronous processing with queues and Supervisor workers",
      "Meta webhooks: delivered, read and failed status tracking",
      "Automatic comment in Ecotrack once the message is delivered",
      "Dashboard: parcels in progress, today's sends, failures",
      "Sent-message history, filterable by date and shipper",
      "Errors page sorted by type (no WhatsApp, invalid number, unconfirmed) with retry",
      "Pickup-point management (GPS, phone, address) by municipality",
      "Shipper management with Ecotrack token validation",
      "Automatic or manual mode and message template settings",
      "Server monitoring and maintenance (logs, disk, workers, scheduling)"
    ]
  },

  role: {
    fr: "Conception de l'architecture, développement backend et interface, intégration des API, mise en place des automatisations (synchronisation, files d'attente, webhooks), déploiement sur VPS, supervision, diagnostic et optimisation en production.",
    en: "Architecture design, backend and interface development, API integration, automation setup (sync, queues, webhooks), VPS deployment, monitoring, troubleshooting and optimization in production."
  },

  technologies: [
    "Laravel",
    "PHP",
    "MySQL",
    "WhatsApp Business API",
    "Meta Cloud API",
    "Ecotrack API",
    "Supervisor",
    "Nginx",
    "VPS Linux",
    "Git"
  ],

  filters: ["web", "saas", "backend", "freelance", "delivered"],

  images: [
    "assets/images/notifications/01-tableau-de-bord.webp"
  ],

  gallery: {
    note: {
      fr: "Captures de l'application en production, anonymisées : le nom de la société, les expéditeurs, les clients, les numéros et les clés d'API ont été remplacés par des données fictives.",
      en: "Screenshots of the production application, anonymized: the company name, shippers, customers, phone numbers and API keys were replaced with fictitious data."
    },
    items: [
      { src: "assets/images/notifications/01-tableau-de-bord.webp", caption: { fr: "Tableau de bord : colis en cours, envois du jour et échecs", en: "Dashboard: parcels in progress, today's sends and failures" } },
      { src: "assets/images/notifications/02-envois-reussis.webp", caption: { fr: "Historique des messages WhatsApp envoyés", en: "History of sent WhatsApp messages" } },
      { src: "assets/images/notifications/03-echecs-envoi.webp", caption: { fr: "Échecs d'envoi classés par type, avec relance", en: "Send failures sorted by type, with retry" } },
      { src: "assets/images/notifications/04-expediteurs.webp", caption: { fr: "Gestion des expéditeurs et de leurs tokens", en: "Shipper and token management" } },
      { src: "assets/images/notifications/05-points-relais.webp", caption: { fr: "Points relais configurés par wilaya", en: "Pickup points configured by province" } },
      { src: "assets/images/notifications/06-mode-envoi.webp", caption: { fr: "Mode d'envoi automatique ou manuel", en: "Automatic or manual sending mode" } },
      { src: "assets/images/notifications/07-whatsapp-api.webp", caption: { fr: "Configuration de l'API WhatsApp Cloud et des modèles", en: "WhatsApp Cloud API and template settings" } },
      { src: "assets/images/notifications/08-connexion.webp", caption: { fr: "Page de connexion", en: "Sign-in page" } }
    ]
  },

  github: "",
  demo: ""
}
,
  
{
  id: "saas-archives-municipales",

  title: {
    fr: "SaaS de gestion des archives municipales",
    en: "Municipal Archives Management SaaS"
  },

  client: {
    fr: "Structure municipale",
    en: "Municipal institution"
  },

  category: "saas",

  type: {
    fr: "Projet professionnel",
    en: "Professional project"
  },

  status: {
    fr: "Livré et en production",
    en: "Delivered and in production"
  },

  short: {
    fr: "Conception et développement d'une application web dédiée à la gestion, au classement et à la recherche numérique des archives municipales.",
    en: "Design and development of a web application dedicated to the management, classification and digital search of municipal archives."
  },

  context: {
    fr: "Ce projet consiste à développer une solution numérique destinée à une structure municipale afin de faciliter la gestion et l'organisation de ses archives. L'objectif est de mettre en place un système centralisé permettant de structurer les informations archivées et de simplifier leur consultation.",
    en: "This project involves developing a digital solution for a municipal institution to facilitate archive management and organization. The objective is to establish a centralized system for structuring archived information and simplifying access to records."
  },

  problem: {
    fr: "La gestion des archives nécessite une organisation rigoureuse et un système de classement permettant de retrouver rapidement les documents. L'absence d'un outil numérique centralisé peut compliquer la consultation, le classement et le suivi des archives.",
    en: "Archive management requires a structured classification system that makes documents easy to retrieve. The absence of a centralized digital tool can make consultation, classification and archive tracking more difficult."
  },

  solution: {
    fr: "Conception et développement d'une application web avec Laravel et MySQL, destinée à centraliser la gestion des archives municipales. La solution vise à structurer les données archivées et à faciliter leur consultation grâce à un système de recherche organisé. L'application est livrée et utilisée au quotidien par le client.",
    en: "Design and development of a web application using Laravel and MySQL to centralize municipal archive management. The solution aims to structure archived data and facilitate access through an organized search system. The application has been delivered and is used daily by the client."
  },

  features: {
    fr: [
      "Gestion numérique des archives",
      "Organisation et classement des données archivées",
      "Recherche structurée des archives",
      "Centralisation des informations",
      "Consultation des archives"
    ],
    en: [
      "Digital archive management",
      "Organization and classification of archived data",
      "Structured archive search",
      "Centralized information management",
      "Archive consultation"
    ]
  },

  role: {
    fr: "Analyse des besoins, conception de la solution et développement de l'application web.",
    en: "Requirements analysis, solution design and web application development."
  },

  technologies: [
    "Laravel",
    "PHP",
    "MySQL"
  ],

  filters: ["web", "saas", "backend", "delivered"],

  images: [
    "assets/images/Admin-archivage.webp"
  ],

  github: "",
  demo: ""
}
,
 {
  id: "saas-atelier-mecanique",
  title: {
    fr: "SaaS de gestion d'atelier mécanique",
    en: "Mechanical Workshop Management SaaS"
  },
  client: {
    fr: "Projet en équipe",
    en: "Team project"
  },
  category: "saas",
  type: {
    fr: "Projet en équipe",
    en: "Team project"
  },
  status: {
    fr: "Livré et en production",
    en: "Delivered and in production"
  },
  short: {
    fr: "Conception et développement d'une plateforme SaaS de gestion d'atelier mécanique, avec une architecture frontend/backend et des fonctionnalités adaptées aux besoins métier.",
    en: "Design and development of a mechanical workshop management SaaS platform, featuring a frontend/backend architecture and business-specific management features."
  },
  context: {
    fr: "Développement en équipe d'une solution SaaS destinée à moderniser et simplifier la gestion quotidienne d'un atelier mécanique.",
    en: "Team development of a SaaS solution designed to modernise and simplify the daily operations of a mechanical workshop."
  },
  problem: {
    fr: "Nécessité de centraliser les opérations et les informations de gestion de l'atelier au sein d'une seule plateforme.",
    en: "The need to centralise workshop operations and management information within a single platform."
  },
  solution: {
    fr: "Conception et développement d'une application web complète reposant sur Angular pour le frontend, Laravel pour le backend et MySQL pour la gestion des données.",
    en: "Design and development of a complete web application using Angular for the frontend, Laravel for the backend and MySQL for data management."
  },
  features: {
    fr: [
      "Développement de l'interface frontend avec Angular",
      "Développement du backend avec Laravel",
      "Conception et gestion de la base de données MySQL",
      "Développement de fonctionnalités de gestion métier"
    ],
    en: [
      "Frontend development with Angular",
      "Backend development with Laravel",
      "MySQL database design and management",
      "Development of business management features"
    ]
  },
  role: {
    fr: "Membre de l'équipe de développement, participant à la conception et au développement frontend et backend.",
    en: "Development team member, contributing to frontend and backend design and development."
  },
  technologies: ["Angular", "Laravel", "MySQL"],
  filters: ["web", "saas", "team", "delivered"],
  images: [
    "assets/images/sira-services.webp"
  ],
  github: "",
  demo: ""
},
    



{
  id: "erp-immobilier",
  title: {
    fr: "ERP de gestion immobilière",
    en: "Real Estate Agency ERP"
  },
  client: {
    fr: "Projet en équipe",
    en: "Team project"
  },
  category: "web",
  type: {
    fr: "Projet en équipe",
    en: "Team project"
  },
  status: {
    fr: "Non livré",
    en: "Not delivered"
  },
  short: {
    fr: "Développement du frontend et du backend d'un ERP pour la gestion d'agences immobilières.",
    en: "Frontend and backend development of an ERP for managing real estate agencies."
  },
  context: {
    fr: "Projet réalisé en équipe : un ERP destiné aux agences immobilières pour centraliser leur activité.",
    en: "Team project: an ERP for real estate agencies to centralise their activity."
  },
  problem: {
    fr: "Les agences immobilières ont besoin d'un outil unique pour gérer leurs biens, leurs clients et leurs opérations.",
    en: "Real estate agencies need a single tool to manage their properties, clients and operations."
  },
  solution: {
    fr: "Application web avec un frontend React, une API Laravel et une base MySQL. Le projet n'a pas été livré à ce jour.",
    en: "Web application with a React frontend, a Laravel API and a MySQL database. The project has not been delivered to date."
  },
  features: {
    fr: [
      "Frontend React",
      "API REST Laravel",
      "Base de données MySQL"
    ],
    en: [
      "React frontend",
      "Laravel REST API",
      "MySQL database"
    ]
  },
  role: {
    fr: "Développement frontend et backend au sein de l'équipe.",
    en: "Frontend and backend development within the team."
  },
  technologies: ["React", "Laravel", "MySQL"],
  filters: ["web", "frontend", "backend", "team"],
  images: [
    "assets/images/immo.webp"
  ],
  github: "",
  demo: ""
},
{
  id: "site-livraison",
  title: {
    fr: "Site web avec administration — Société de livraison",
    en: "Website with Admin Dashboard — Delivery Company"
  },
  client: {
    fr: "Société de livraison",
    en: "Delivery company"
  },
  category: "web",
  type: {
    fr: "Site web avec interface d'administration",
    en: "Website with Admin Dashboard"
  },
  status: {
    fr: "Réalisé",
    en: "Delivered"
  },
  short: {
    fr: "Développement d'un site web avec un espace d'administration permettant de gérer les inscriptions des nouveaux expéditeurs et les messages envoyés par les clients.",
    en: "Development of a website with an administration panel to manage new sender registrations and customer messages."
  },
  context: {
    fr: "Création d'un site web pour une société de livraison afin de présenter ses services et de faciliter les échanges avec ses clients et les nouveaux expéditeurs.",
    en: "Website development for a delivery company to showcase its services and facilitate communication with customers and new senders."
  },
  problem: {
    fr: "Besoin de centraliser les demandes d'inscription des nouveaux expéditeurs et les messages des clients reçus depuis le site web.",
    en: "The need to centralise new sender registration requests and customer messages submitted through the website."
  },
  solution: {
    fr: "Développement d'un site web dynamique avec une interface d'administration permettant de consulter et de gérer les demandes reçues via des formulaires en ligne.",
    en: "Development of a dynamic website with an administration panel for viewing and managing requests submitted through online forms."
  },
  features: {
    fr: [
      "Création du site web avec HTML, CSS et JavaScript",
      "Formulaire d'inscription des nouveaux expéditeurs",
      "Formulaire de contact pour les clients",
      "Réception et enregistrement des demandes avec PHP",
      "Interface d'administration pour consulter et gérer les inscriptions",
      "Gestion des messages envoyés par les clients"
    ],
    en: [
      "Website development using HTML, CSS and JavaScript",
      "New sender registration form",
      "Customer contact form",
      "Request processing and storage with PHP",
      "Admin dashboard to view and manage registrations",
      "Management of customer messages"
    ]
  },
  role: {
    fr: "Conception et développement du site web et de son interface d'administration.",
    en: "Design and development of the website and its administration panel."
  },
  technologies: ["HTML", "CSS", "JavaScript", "PHP"],
  filters: ["web", "frontend", "backend", "delivered"],
  images: [
    "assets/images/admin.webp"
  ],
  github: "",
  demo: ""
},
   
{
  id: "site-brosses",

  title: {
    fr: "Site vitrine pour une entreprise de fabrication de brosses",
    en: "Showcase Website for a Brush Manufacturing Company"
  },

  client: {
    fr: "Entreprise de fabrication",
    en: "Manufacturing company"
  },

  category: "web",

  type: {
    fr: "Projet client",
    en: "Client project"
  },

  status: {
    fr: "Réalisé",
    en: "Completed"
  },

  short: {
    fr: "Développement d'un site vitrine professionnel pour présenter l'activité, les produits et le savoir-faire d'une entreprise spécialisée dans la fabrication de brosses, avec un formulaire de contact permettant aux visiteurs d'envoyer directement leurs demandes par e-mail.",
    en: "Development of a professional showcase website presenting the activities, products and expertise of a brush manufacturing company, featuring a contact form that allows visitors to send inquiries directly by email."
  },

  context: {
    fr: "L'entreprise souhaitait disposer d'une présence en ligne pour présenter son activité industrielle, mettre en valeur ses produits et permettre aux visiteurs de prendre facilement contact avec elle.",
    en: "The company wanted to establish an online presence to showcase its manufacturing activities, highlight its products and make it easier for visitors to get in touch."
  },

  problem: {
    fr: "L'entreprise avait besoin d'un support numérique permettant de présenter clairement ses produits et son activité, tout en offrant aux clients et prospects un moyen simple de transmettre leurs demandes.",
    en: "The company needed a digital platform to clearly present its products and activities while providing customers and prospects with a simple way to submit inquiries."
  },

  solution: {
    fr: "Conception et développement d'un site web vitrine avec HTML, CSS et JavaScript. Le site met en valeur les produits et l'activité de l'entreprise à travers une présentation structurée et intègre un formulaire de contact permettant la transmission des messages par e-mail.",
    en: "Design and development of a showcase website using HTML, CSS and JavaScript. The website highlights the company's products and activities through a structured presentation and includes a contact form that enables messages to be received by email."
  },

  features: {
    fr: [
      "Présentation de l'entreprise et de son activité",
      "Mise en valeur du catalogue de produits",
      "Interface web structurée et intuitive",
      "Formulaire de contact",
      "Transmission des demandes par e-mail"
    ],
    en: [
      "Company and business presentation",
      "Product catalog showcase",
      "Structured and intuitive web interface",
      "Contact form",
      "Email inquiry submission"
    ]
  },

  role: {
    fr: "Développement frontend, intégration des interfaces et mise en place du formulaire de contact.",
    en: "Frontend development, interface implementation and contact form integration."
  },

  technologies: [
    "HTML5",
    "CSS3",
    "JavaScript"
  ],

  filters: ["web", "frontend", "delivered"],

  images: [
    "assets/images/brosserie-tamgout.webp"
  ],

  github: "",
  demo: ""
}
,
   
{
  id: "site-startup-canadienne",
  title: {
    fr: "Site web professionnel — Startup canadienne",
    en: "Professional Website — Canadian Startup"
  },
  client: {
    fr: "Startup canadienne",
    en: "Canadian Startup"
  },
  category: "web",
  type: {
    fr: "Développement web / Site vitrine",
    en: "Web Development / Corporate Website"
  },
  status: {
    fr: "Réalisé et livré",
    en: "Completed and delivered"
  },
  short: {
    fr: "Conception et développement d'un site web professionnel pour une startup canadienne, avec une interface moderne, une présentation structurée de ses activités et une expérience utilisateur adaptée aux différents appareils.",
    en: "Design and development of a professional website for a Canadian startup, featuring a modern interface, structured presentation of its services and an optimized user experience across devices."
  },
  context: {
    fr: "Projet réalisé pour une startup canadienne souhaitant renforcer sa présence en ligne et disposer d'un site professionnel pour présenter son entreprise, son activité et ses services.",
    en: "Website developed for a Canadian startup seeking to strengthen its online presence and establish a professional platform to showcase its business, activities and services."
  },
  problem: {
    fr: "La startup avait besoin d'une présence digitale professionnelle permettant de présenter clairement son activité, de valoriser son image de marque et de faciliter la découverte de ses services par ses visiteurs.",
    en: "The startup needed a professional digital presence to clearly communicate its business, strengthen its brand image and help visitors discover its services."
  },
  solution: {
    fr: "Développement d'un site web avec Next.js, en mettant l'accent sur une interface soignée, une navigation fluide, une structure claire du contenu et une adaptation responsive aux ordinateurs, tablettes et smartphones.",
    en: "Development of a website using Next.js, focusing on a polished interface, smooth navigation, clear content structure and responsive layouts for desktops, tablets and smartphones."
  },
  features: {
    fr: [
      "Présentation professionnelle de la startup",
      "Mise en valeur de son activité et de ses services",
      "Interface utilisateur moderne et soignée",
      "Navigation intuitive et structure claire",
      "Design responsive multi-appareils",
      "Organisation et hiérarchisation du contenu"
    ],
    en: [
      "Professional company presentation",
      "Business activities and services showcase",
      "Modern and polished user interface",
      "Intuitive navigation and clear structure",
      "Responsive multi-device design",
      "Structured and well-organized content"
    ]
  },
  role: {
    fr: "Prise en charge du développement frontend, de l'intégration des interfaces et de l'adaptation responsive du site.",
    en: "Responsible for frontend development, interface integration and responsive implementation."
  },
  technologies: [
    "Next.js",
    "React",
    "JavaScript"
  ],
  filters: ["web", "frontend", "delivered"],
  images: [
    "assets/images/spikegate.webp"
  ],
  github: "",
  demo: ""
}
,
  {
  id: "logiciel-gestion-atelier",
  title: {
    fr: "Logiciel de gestion d'entreprise — Atelier mécanique et tôlerie",
    en: "Business Management Software — Mechanical and Bodywork Workshop"
  },
  client: {
    fr: "Projet réalisé en équipe pour une entreprise",
    en: "Team project developed for a company"
  },
  category: "desktop",
  type: {
    fr: "Application desktop",
    en: "Desktop application"
  },
  status: {
    fr: "Livré et en production",
    en: "Delivered and in production"
  },
  short: {
    fr: "Développement d'une application desktop permettant de centraliser et de simplifier la gestion quotidienne d'un atelier mécanique et de tôlerie : clients, véhicules, prestations, devis, factures et casses.",
    en: "Development of a desktop application designed to centralize and streamline the daily operations of a mechanical and bodywork workshop, including clients, vehicles, services, quotations, invoices and damage records."
  },
  context: {
    fr: "Projet réalisé en équipe pour une entreprise souhaitant informatiser et structurer la gestion de ses activités administratives et commerciales.",
    en: "Team project developed for a company seeking to digitize and organize its administrative and business operations."
  },
  problem: {
    fr: "La gestion des informations clients, des véhicules, des prestations et des documents commerciaux nécessitait une solution centralisée afin de faciliter le suivi des opérations et l'organisation du travail.",
    en: "Managing customer information, vehicles, services and business documents required a centralized solution to improve operational tracking and workflow organization."
  },
  solution: {
    fr: "Conception et développement d'une application desktop en Java Swing, connectée à une base de données MySQL, permettant de centraliser les données et de gérer les principales opérations de l'entreprise.",
    en: "Design and development of a Java Swing desktop application connected to a MySQL database, providing centralized data management and support for the company's main business operations."
  },
  features: {
    fr: [
      "Gestion et suivi des clients",
      "Gestion des véhicules",
      "Gestion des prestations et services",
      "Création et suivi des devis",
      "Gestion des factures",
      "Enregistrement et suivi des casses"
    ],
    en: [
      "Customer management and tracking",
      "Vehicle management",
      "Services and operations management",
      "Quotation creation and tracking",
      "Invoice management",
      "Damage recording and tracking"
    ]
  },
  role: {
    fr: "Participation au développement de l'application au sein d'une équipe, avec contribution à la conception et à l'implémentation des fonctionnalités.",
    en: "Contributed to application development as part of a team, participating in the design and implementation of its features."
  },
  technologies: [
    "Java",
    "Java Swing",
    "MySQL"
  ],
  filters: ["desktop", "team", "delivered"],
  images: [ "assets/images/java.webp"],
  github: "",
  demo: ""
}
  ],

 education: [
  { 
    title: { fr: "Formation Web Application Development — Academy IQRA / APFET (720 heures)", en: "Web Application Development Training — Academy IQRA / APFET (720 hours)" }, 
    period: { fr: "2025", en: "2025" } 
  },
  { 
    title: { fr: "Formation Développement d'applications web — CCR Center Azazga (6 mois, théorique et pratique)", en: "Web Application Development Training — CCR Center Azazga (6 months, theory and practice)" }, 
    period: { fr: "2024", en: "2024" } 
  },
  { 
    title: { fr: "BTS Informatique — Développement d'Applications Multiplateformes", en: "BTS Computer Science — Multiplatform Application Development" }, 
    period: { fr: "Nov. 2023", en: "Nov. 2023" } 
  },
  { 
    title: { fr: "Baccalauréat — Gestion & Économie", en: "Baccalaureate — Management & Economics" }, 
    period: { fr: "2017 – 2018", en: "2017 – 2018" } 
  },
],
  associative: {
    role: { fr: "Membre fondateur d'AYEN", en: "Founding member of AYEN" },
    period: { fr: "2018 – 2022", en: "2018 – 2022" },
    description: {
      fr: "Animation et formation d'activités scientifiques et numériques pour les jeunes. Participation à l'organisation d'initiatives éducatives.",
      en: "Running and teaching scientific and digital activities for young people. Participation in organising educational initiatives."
    }
  },

  languages: [
    { name: { fr: "Arabe", en: "Arabic" }, level: { fr: "Courant", en: "Fluent" } },
    { name: { fr: "Kabyle", en: "Kabyle" }, level: { fr: "Courant", en: "Fluent" } },
    { name: { fr: "Français", en: "French" }, level: { fr: "C1 (TCF : 590 points)", en: "C1 (TCF: 590 points)" } },
    { name: { fr: "Anglais", en: "English" }, level: { fr: "B2 (EF SET)", en: "B2 (EF SET)" } }
  ],

  qualities: [
    { key: "autonomy", fr: "Autonomie", en: "Autonomy" },
    { key: "team", fr: "Travail d'équipe", en: "Teamwork" },
    { key: "adapt", fr: "Adaptabilité", en: "Adaptability" },
    { key: "problem", fr: "Résolution de problèmes", en: "Problem solving" },
    { key: "learn", fr: "Apprentissage rapide", en: "Fast learning" },
    { key: "reliability", fr: "Fiabilité", en: "Reliability" }
  ],

  problemSolving: {
    fr: "Au cours de mes projets, je suis régulièrement sollicité pour analyser et résoudre des problèmes techniques complexes, notamment lorsque l'origine d'un bug est difficile à identifier.",
    en: "Throughout my projects, I am regularly called upon to analyse and solve complex technical problems, especially when the root cause of a bug is hard to identify."
  },

  interests: [
    { fr: "Développement logiciel & technologie", en: "Software development & technology" },
    { fr: "Innovation numérique", en: "Digital innovation" },
    { fr: "Photographie", en: "Photography" },
    { fr: "Voyages", en: "Travel" },
    { fr: "Sport", en: "Sports" }
  ]
};

/* Libellés de filtres (FR/EN) */
const projectFilters = [
  { key: "all", fr: "Tous", en: "All" },
  { key: "web", fr: "Web", en: "Web" },
  { key: "saas", fr: "SaaS", en: "SaaS" },
  { key: "desktop", fr: "Desktop", en: "Desktop" },
  { key: "frontend", fr: "Frontend", en: "Frontend" },
  { key: "backend", fr: "Backend", en: "Backend" },
  { key: "team", fr: "Projet en équipe", en: "Team project" },
  { key: "personal", fr: "Projet personnel", en: "Personal project" },
  { key: "in-progress", fr: "En cours", en: "In progress" },
  { key: "delivered", fr: "Réalisé", en: "Delivered" }
];
