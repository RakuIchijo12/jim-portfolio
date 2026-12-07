export const contactEmail = "rjimueldave12@gmail.com";
export const contactPhone  = "+63 976 317 0755";
export const resumeHref    = "/resume/Rodado-Resume-2026.pdf";

/** The production address, for share cards, the sitemap and canonical links. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jimuel-rdd.vercel.app";

export const socialLinks = [
  { href: "https://www.linkedin.com/in/jimuel-dave-rodado-1731b9182/", label: "LinkedIn",  icon: "linkedin"  },
  { href: "https://github.com/RakuIchijo12",                           label: "GitHub",    icon: "github"    },
  { href: "https://www.facebook.com/jimueldave.rodado",                label: "Facebook",  icon: "facebook"  },
  { href: `mailto:${contactEmail}`,                                    label: "Email",     icon: "mail"      },
] as const;

/**
 * The sections, named the way a game menu would name them, each with the
 * plain word beside it so nobody has to guess what "Arsenal" holds.
 */
export const navLinks = [
  { href: "#home",       label: "Home",     plain: "Home"       },
  { href: "#about",      label: "Profile",  plain: "About"      },
  { href: "#stack",      label: "Arsenal",  plain: "Tech stack" },
  { href: "#projects",   label: "Missions", plain: "Projects"   },
  { href: "#experience", label: "Career",    plain: "Experience" },
  { href: "#services",   label: "Contracts", plain: "Services"   },
  { href: "#contact",    label: "Contact",   plain: "Contact"    },
];

export const identityTags = [
  "Laravel & FilamentPHP",
  "React & Next.js",
  "AI-Assisted Dev",
  "Computer Engineer",
];

export const aboutBio = [
  "I am a Software Engineer with a Computer Engineering background and hands-on experience building healthcare, ERP, CRM, HR, payroll, and operational systems.",
  "I work mainly in Laravel, FilamentPHP, React, and TypeScript, with additional experience in Django, Angular, NestJS, MySQL, PostgreSQL, and REST APIs. My focus is reliable, maintainable software for institutions and teams that depend on accurate daily operations.",
];

export const aboutCards = [
  {
    title: "Current Role",
    value: "Healthcare Systems",
    copy:  "Daily work on hospital workflows where reliability, accuracy, and speed matter.",
  },
  {
    title: "Specialization",
    value: "Enterprise Tools",
    copy:  "ERP, CRM, dashboards, user management, automation, and operational platforms.",
  },
  {
    title: "Education",
    value: "Computer Engineering",
    copy:  "Bachelor of Science from the University of Mindanao.",
  },
];

export const labNotes = [
  { label: "Reliability",         value: 97, display: "97%" },
  { label: "Code Clarity",        value: 91, display: "91%" },
  { label: "Attention to Detail", value: 99, display: "99%" },
];

export const stackGroups = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React",        icon: "frontend/react",        color: "#61dafb" },
      { name: "Next.js",      icon: "frontend/next-js",      color: "#e2e8f0" },
      { name: "Vue.js",       icon: "frontend/vue-js",       color: "#42b883" },
      { name: "Angular",      icon: "frontend/angular",      color: "#dd0031" },
      { name: "Alpine.js",    icon: "frontend/alpine-js",    color: "#77c1d2" },
      { name: "Tailwind CSS", icon: "frontend/tailwind-css", color: "#38bdf8" },
      { name: "Livewire",     icon: "frontend/livewire",     color: "#fb70b6" },
      { name: "Inertia.js",   icon: "frontend/inertia-js",   color: "#9553e9" },
      { name: "HTML5",        icon: "frontend/html5",        color: "#e34f26" },
      { name: "CSS3",         icon: "frontend/css3",         color: "#1572b6" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Laravel",  icon: "backend/laravel",  color: "#ff4d3d" },
      { name: "Filament", icon: "backend/filament", color: "#f6a800", bleed: true },
      { name: "Django",   icon: "backend/django",   color: "#0c4b33" },
      { name: "NestJS",   icon: "backend/nestjs",   color: "#e0234e" },
      { name: "Node.js",  icon: "backend/Node.js",  color: "#339933" },
    ],
  },
  {
    id: "database",
    label: "Database",
    items: [
      { name: "MySQL",      icon: "database/mysql",      color: "#00758f" },
      { name: "PostgreSQL", icon: "database/postgresql", color: "#336791" },
      { name: "SQLite",     icon: "database/sqlite",     color: "#0f80cc" },
      { name: "Redis",      icon: "database/redis",      color: "#d82c20" },
      { name: "Firebase",   icon: "database/Firebase",   color: "#ffca28" },
      { name: "Supabase",   icon: "database/supabase",   color: "#3ecf8e" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "JavaScript",   icon: "languages/javascript",   color: "#f7df1e" },
      { name: "TypeScript",   icon: "languages/typescript",   color: "#3178c6" },
      { name: "PHP",          icon: "languages/php",          color: "#777bb4" },
      { name: "Python",       icon: "languages/python",       color: "#3776ab" },
      { name: "Java",         icon: "languages/java",         color: "#ea2d2e" },
      { name: "C++",          icon: "languages/cplusplus",    color: "#00599c" },
      { name: "C",            icon: "languages/c",            color: "#a8b9cc" },
      { name: "Visual Basic", icon: "languages/visual-basic", color: "#945db7" },
    ],
  },
  {
    id: "ai",
    label: "AI Tools",
    items: [
      { name: "Claude", icon: "claude", color: "#D4806A", ai: true },
      { name: "OpenAI", icon: "openai", color: "#CCCCCC", ai: true },
      { name: "Codex",  icon: "codex",  color: "#7C83F0", ai: true },
    ],
  },
  {
    id: "tools",
    label: "Other Tools",
    items: [
      { name: "Git",            icon: "tools/git",            color: "#f05032" },
      { name: "GitHub",         icon: "tools/GitHub",         color: "#e2e8f0" },
      { name: "GitLab",         icon: "tools/gitlab",         color: "#fc6d26" },
      { name: "Docker",         icon: "tools/docker",         color: "#2496ed" },
      { name: "Figma",          icon: "tools/figma",          color: "#f24e1e" },
      { name: "Postman",        icon: "tools/postman",        color: "#ff6c37" },
      { name: "VS Code",        icon: "tools/vs-code",        color: "#007acc" },
      { name: "Linux",          icon: "tools/linux",          color: "#fcc624" },
      { name: "Azure",          icon: "tools/azure",          color: "#0078d4" },
      { name: "Composer",       icon: "tools/composer",       color: "#885630" },
      { name: "Jira",           icon: "tools/jira",           color: "#0052cc" },
      { name: "Android Studio", icon: "tools/android-studio", color: "#3ddc84" },
      { name: "Visual Studio",  icon: "tools/visual-studio",  color: "#5c2d91" },
      { name: "Slack",          icon: "tools/slack",          color: "#4a154b" },
      { name: "Ren'Py",         icon: "tools/renpy",          color: "#ff7f7f" },
    ],
  },
] as const;

/** Kept in step with stackGroups so the hero counter cannot drift. */
export const totalTechnologies = stackGroups.reduce((n, g) => n + g.items.length, 0);

/** Numeric so the hero can count them up on entry. */
export const heroStats = [
  { n: 2,                  suffix: "+", label: "Years in the field"  },
  { n: totalTechnologies,  suffix: "",  label: "Tools in the arsenal" },
  { n: 3,                  suffix: "",  label: "Industries"          },
];

export const projects = [
  {
    id: "obsentry",
    name: "Obsentry",
    category: "Vehicle Tracking",
    tagline: "School vehicle monitoring at the University of Mindanao",
    overview:
      "A web-based system to monitor data from GPS, gas sensors, and RFID. Built to help track untracked school vehicles at the University of Mindanao.",
    details: [
      "Arduino handles sensor data capture; an SSL/HTTP module sends data to the deployed web server.",
      "Socket.io paired with Leaflet.js powers real-time map updates and live sensor dashboards.",
    ],
    features: [
      "Real-time GPS tracking of vehicles",
      "Gas sensor data monitoring",
      "RFID, Gas Sensor, and GPS Sensor integration",
      "Responsive web dashboard",
      "Authentication",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "Firebase", "GitHub"],
    images: [
      { src: "/projects/obsentry/login.webp",            alt: "Obsentry: Login"           },
      { src: "/projects/obsentry/admin-dashboard.webp",  alt: "Obsentry: Admin Dashboard" },
      { src: "/projects/obsentry/admin-maps.webp",       alt: "Obsentry: Admin Maps"      },
      { src: "/projects/obsentry/user-dashboard.webp",   alt: "Obsentry: User Dashboard"  },
      { src: "/projects/obsentry/user-maps.webp",        alt: "Obsentry: User Maps"       },
    ],
    link: "https://um-obsentry.onrender.com/",
    linkLabel: "View Live Site",
  },
  {
    id: "eingress",
    name: "Eingress",
    category: "Door Lock System",
    tagline: "Door lock security & employee monitoring system",
    overview:
      "A door lock system built to secure and monitor a company building. The admin panel includes user management to track employees in and out, along with their personal details.",
    details: [
      "Understanding of UI/UX principles, browser dev tools, client-server architecture, rendering, and security.",
      "A robust REST API built with NestJS handles authentication, authorization, and all employee access records.",
    ],
    features: [
      "Secure door lock monitoring",
      "Employee access tracking",
      "Robust REST API with NestJS",
      "Relational database management",
      "Authentication and Authorization",
    ],
    technologies: ["HTML", "CSS", "TypeScript", "Angular", "Node.js", "NestJS", "PostgreSQL", "GitHub"],
    images: [
      { src: "/projects/eingress/login.webp",              alt: "Eingress: Login"             },
      { src: "/projects/eingress/dashboard.webp",          alt: "Eingress: Dashboard"         },
      { src: "/projects/eingress/users.webp",              alt: "Eingress: Users"             },
      { src: "/projects/eingress/add-user.webp",           alt: "Eingress: Add User"          },
      { src: "/projects/eingress/profile-details.webp",    alt: "Eingress: Profile Details"   },
      { src: "/projects/eingress/change-password.webp",    alt: "Eingress: Change Password"   },
      { src: "/projects/eingress/forgot-password.webp",    alt: "Eingress: Forgot Password"   },
      { src: "/projects/eingress/verification-code.webp",  alt: "Eingress: Verification Code" },
      { src: "/projects/eingress/reports.webp",            alt: "Eingress: Reports"           },
    ],
    link: "https://github.com/RakuIchijo12",
    linkLabel: "GitHub",
  },
  {
    id: "velora-motors",
    name: "Velora Motors",
    category: "Car Dealership",
    tagline: "Pre-owned car storefront and dealer back office with a budget finder and lead pipeline",
    overview:
      "A full-stack dealership platform for a Davao City pre-owned car lot: a public storefront and a staff back office on one database. Buyers browse a live inventory, shortlist and compare units, turn a monthly budget into a price ceiling and book a test drive. Staff run inventory, photos, brands, customers and every enquiry from the admin. Built with Angular and NestJS on PostgreSQL.",
    details: [
      "Angular 22 drives both apps with standalone components, signals and lazy routes. The \"Rosso\" design system pairs obsidian black, bone white and a single racing red with condensed capitals and monospaced spec data, so the lot reads like a race programme, and it ships light, dark and system themes from one token file.",
      "NestJS 11 and TypeORM serve a public API and a JWT-guarded admin API over PostgreSQL on Neon, with a rate-limited enquiry endpoint. The whole stack deploys to Vercel as one project: the Angular build from the CDN and the Nest app behind a single serverless function.",
    ],
    features: [
      "Spotlight hero that rotates featured units with price, monthly estimate and a pause control",
      "Faceted inventory over price, brand, year, transmission, fuel and seats, with live body-type counts",
      "Budget finder that turns a monthly budget into a price ceiling and shows what on the lot fits",
      "Quick search on / or Ctrl+K with instant results and keyboard navigation",
      "Vehicle pages with specs, equipment, a 360° turntable viewer, payment estimator and enquiry form",
      "Saved shortlist and side-by-side comparison of up to three units, best value highlighted per row",
      "Sell-or-trade appraisal flow, WhatsApp and call routes, and a thumb-reach action bar on phones",
      "Staff back office: KPI dashboard, inventory status and featuring, and a new-to-won lead pipeline",
      "Light, dark and system themes across the storefront and the admin",
    ],
    technologies: ["HTML", "CSS", "Tailwind CSS", "Angular", "TypeScript", "Node.js", "NestJS", "PostgreSQL"],
    images: [
      { src: "/projects/velora-motors/home.webp",                  alt: "Velora Motors: Home"                  },
      { src: "/projects/velora-motors/inventory.webp",             alt: "Velora Motors: Inventory"             },
      { src: "/projects/velora-motors/vehicle.webp",               alt: "Velora Motors: Vehicle Detail"        },
      { src: "/projects/velora-motors/body-types.webp",            alt: "Velora Motors: Shop by Body Type"     },
      { src: "/projects/velora-motors/why-velora.webp",            alt: "Velora Motors: Why Velora"            },
      { src: "/projects/velora-motors/budget-finder.webp",         alt: "Velora Motors: Budget Finder"         },
      { src: "/projects/velora-motors/quick-search.webp",          alt: "Velora Motors: Quick Search"          },
      { src: "/projects/velora-motors/compare.webp",               alt: "Velora Motors: Compare Vehicles"      },
      { src: "/projects/velora-motors/saved.webp",                 alt: "Velora Motors: Saved Vehicles"        },
      { src: "/projects/velora-motors/sell.webp",                  alt: "Velora Motors: Sell or Trade"         },
      { src: "/projects/velora-motors/about.webp",                 alt: "Velora Motors: About"                 },
      { src: "/projects/velora-motors/contact.webp",               alt: "Velora Motors: Contact"               },
      { src: "/projects/velora-motors/mobile-home.webp",           alt: "Velora Motors: Mobile Home and Menu"  },
      { src: "/projects/velora-motors/mobile-inventory.webp",      alt: "Velora Motors: Mobile Shopping"       },
      { src: "/projects/velora-motors/not-found.webp",             alt: "Velora Motors: Not Found"             },
      { src: "/projects/velora-motors/staff-login.webp",           alt: "Velora Motors: Staff Sign In"         },
      { src: "/projects/velora-motors/admin-dashboard.webp",       alt: "Velora Motors: Admin Dashboard"       },
      { src: "/projects/velora-motors/admin-dashboard-light.webp", alt: "Velora Motors: Admin Light Theme"     },
      { src: "/projects/velora-motors/admin-inventory.webp",       alt: "Velora Motors: Admin Inventory"       },
      { src: "/projects/velora-motors/admin-vehicle.webp",         alt: "Velora Motors: Admin Vehicle"         },
      { src: "/projects/velora-motors/admin-edit-vehicle.webp",    alt: "Velora Motors: Edit Vehicle"          },
      { src: "/projects/velora-motors/admin-leads.webp",           alt: "Velora Motors: Lead Pipeline"         },
      { src: "/projects/velora-motors/admin-brands.webp",          alt: "Velora Motors: Brands"                },
      { src: "/projects/velora-motors/admin-customers.webp",       alt: "Velora Motors: Customers"             },
    ],
    link: "https://velora-motors-ph.vercel.app/",
    linkLabel: "View Live Site",
  },
  {
    id:       "marrea-erp",
    name:     "Marrea Estates Corporation",
    category: "Real Estate Management System",
    tagline:  "Back-office ERP built and maintained for 1+ year across real estate, construction & hospitality",
    overview:
      "The real estate management system behind Marrea Estates Corporation, a developer in Agusan del Sur, and its sister companies in construction and hospitality. It replaced entirely manual workflows with one unified platform, developed and maintained for over a year.",
    details: [
      "Eight modules shipped and integrated into one system: project management, sales CRM, receivables, accounting, payroll, purchasing, inventory, and resort booking.",
      "Delivered 70% faster processing and real-time visibility across all companies within months of launch.",
    ],
    features: [
      "Project management for subdivision & high-rise unit tracking",
      "Site development plan maps with live lot status per housing project",
      "Sales, inventory, expense & equipment insight dashboards",
      "Sales CRM with buyer profiles & equity scheduling",
      "Receivables with payment tracking & collection monitoring",
      "Accounting for journal entries, bank reconciliation & reports",
      "Payroll, HR & multi-level cash management",
      "Purchasing, inventory & supplier management",
      "Resort booking & marketing module",
      "Role-based access, audit trails & compliance",
    ],
    technologies: ["Laravel", "Filament", "Livewire", "Alpine.js", "Tailwind CSS", "PHP", "MySQL"],
    images: [
      { src: "/projects/marrea-erp/logo.webp",                alt: "Marrea Estates Corporation: Company Logo"        },
      { src: "/projects/marrea-erp/site-plan-map.webp",       alt: "Marrea Estates Corporation: Site Development Plan" },
      { src: "/projects/marrea-erp/sales-insights.webp",      alt: "Marrea Estates Corporation: Sales Insights"      },
      { src: "/projects/marrea-erp/employee-records.webp",    alt: "Marrea Estates Corporation: Employee Records"    },
      { src: "/projects/marrea-erp/purchase-orders.webp",     alt: "Marrea Estates Corporation: Purchase Orders"     },
      { src: "/projects/marrea-erp/dashboard.webp",           alt: "Marrea Estates Corporation: Dashboard Calendar"  },
      { src: "/projects/marrea-erp/inventory-insights.webp",  alt: "Marrea Estates Corporation: Inventory Insights"  },
      { src: "/projects/marrea-erp/expense-insights.webp",    alt: "Marrea Estates Corporation: Expense Insights"    },
      { src: "/projects/marrea-erp/equipment-insights.webp",  alt: "Marrea Estates Corporation: Equipment Insights"  },
      { src: "/projects/marrea-erp/create-buyer.webp",        alt: "Marrea Estates Corporation: Create Buyer"        },
      { src: "/projects/marrea-erp/housing-project-map.webp", alt: "Marrea Estates Corporation: Housing Project Map" },
    ],
    link:      "https://marrea.ph/",
    linkLabel: "View Live Site",
  },
] as const;

export const experience = [
  {
    role: "Computer Programmer I",
    company: "Southern Philippines Medical Center (SPMC)",
    period: "Apr 2026 - Present",
    type: "Full-time · On-site",
    location: "Davao, Philippines",
    current: true,
    stack: ["Laravel", "Inertia.js", "React", "TypeScript", "Django", "MySQL", "SQLite"],
    points: [
      "Design, develop, and maintain hospital management systems supporting clinical and administrative operations.",
      "Built payroll and healthcare workflow systems with role-based access control, user management, reporting, and multi-system API integration.",
      "Contributed to database architecture and legacy modernization through schema design, migrations, and performance-focused improvements.",
      "Build responsive enterprise interfaces with React and TypeScript while resolving critical frontend and backend issues.",
      "Use AI-assisted development tools including Claude, OpenAI, and Codex to accelerate development, review code, and improve delivery workflows.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "DevbeansPH",
    period: "Nov 2024 - Oct 2025",
    type: "Full-time · On-site",
    location: "Davao, Philippines",
    current: false,
    stack: ["Laravel", "Filament", "Livewire", "Alpine.js", "Tailwind CSS", "PHP", "MySQL", "Redis", "Git", "Jira"],
    points: [
      "Built and maintained ERP and CRM systems supporting sales, HR, payroll, inventory, and customer management workflows.",
      "Developed admin dashboards, CRUD modules, role-based access control, and RESTful APIs using Laravel, FilamentPHP, and the TALL stack.",
      "Applied clean architecture and SOLID principles to keep modules maintainable and extensible as requirements evolved.",
      "Improved system performance using Redis caching and Laravel tooling while covering critical paths with unit and feature tests in PestPHP.",
      "Worked in Agile sprints with Git, GitHub, and Jira, contributing to requirements analysis, sprint planning, code reviews, and feature delivery.",
    ],
  },
  {
    role: "Junior Software Engineer",
    company: "Jairosoft Inc.",
    period: "Sep 2024 - Oct 2024",
    type: "Contract · On-site",
    location: "Davao, Philippines",
    current: false,
    stack: ["Angular", "TypeScript", "NestJS", "Node.js", "HTML", "CSS", "Git"],
    points: [
      "Developed full-stack web applications using Angular 16 and NestJS, delivering features within a fast-paced 2-month contract engagement.",
      "Built and delivered an Automated Magnetic Lock Admin Website, providing administrators with a centralized interface for managing access control systems.",
      "Implemented responsive frontend interfaces with Angular components and RESTful backend APIs with NestJS, ensuring seamless client-server integration.",
      "Completed structured onboarding in full-stack development practices, quickly ramping up on the company's tech stack and coding standards.",
      "Collaborated with the development team through code reviews and version control workflows to deliver features aligned with project requirements.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Jairosoft Inc.",
    period: "Feb 2024 - May 2024",
    type: "Internship · On-site",
    location: "Davao, Philippines",
    current: false,
    stack: ["NestJS", "Node.js", "Angular", "TypeScript", "PostgreSQL", "HTML", "CSS"],
    points: [
      "Developed the backend of an Automated Magnetic Lock Admin Website using NestJS, building RESTful APIs to manage access control operations.",
      "Integrated the web application with physical door lock hardware via Raspberry Pi 4, enabling real-time device communication and remote lock control.",
      "Designed database models and API endpoints to handle user access records, device status, and administrative functions.",
      "Worked across the stack with Angular 16 on the frontend to connect UI features with backend services.",
      "Gained hands-on experience in IoT integration, bridging web software with embedded hardware in a production-oriented project.",
    ],
  },
] as const;

/**
 * The kinds of work on offer, each one tied to the proof below it: a
 * mission (a project id) or a role (a company, as written in `experience`).
 * Every promise here comes from something already shipped.
 */
export type ContractProof = { mission: string } | { role: string };

export const contracts = [
  {
    id: "back-office",
    codename: "The Back Office",
    title: "ERP & business systems",
    ask: "an ERP or business system",
    pitch: "One platform for sales, HR, payroll, inventory and accounting, so the business stops running on spreadsheets.",
    gets: [
      "Admin panels with role-based access and audit trails",
      "Modules for sales, receivables, payroll and purchasing",
      "Insight dashboards your managers will actually open",
    ],
    proof: [{ mission: "marrea-erp" }, { role: "DevbeansPH" }],
    stack: ["Laravel", "Filament", "Livewire", "MySQL"],
    hue: "#B07CFF",
  },
  {
    id: "code-blue",
    codename: "Code Blue",
    title: "Healthcare & operations",
    ask: "a healthcare or operations system",
    pitch: "Hospital and back-office workflows where accuracy, access control and uptime come before anything else.",
    gets: [
      "Clinical and administrative workflows with role-based access",
      "Payroll, reporting and integrations across existing systems",
      "Schema design, migrations and legacy modernization",
    ],
    proof: [{ role: "Southern Philippines Medical Center (SPMC)" }],
    stack: ["Laravel", "Inertia.js", "React", "Django"],
    hue: "#5AA8FF",
  },
  {
    id: "showroom",
    codename: "Showroom",
    title: "Web apps & storefronts",
    ask: "a web app or storefront",
    pitch: "Customer-facing sites with a real back office behind them: a catalogue, search, enquiries and an admin.",
    gets: [
      "A fast storefront with search, filters and comparisons",
      "A staff back office with a KPI dashboard and lead pipeline",
      "Light and dark themes, built for phones first",
    ],
    proof: [{ mission: "velora-motors" }],
    stack: ["React", "Next.js", "Angular", "NestJS"],
    hue: "#FF4D5A",
  },
  {
    id: "wiretap",
    codename: "Wiretap",
    title: "APIs & live dashboards",
    ask: "an API or a live dashboard",
    pitch: "REST APIs, real-time maps and dashboards, and the glue that lets separate systems talk to each other.",
    gets: [
      "REST APIs with authentication, roles and clean errors",
      "Live dashboards and maps pushed over Socket.io",
      "Integrations between the systems you already run",
    ],
    proof: [{ mission: "obsentry" }, { mission: "eingress" }],
    stack: ["Node.js", "NestJS", "Express.js", "PostgreSQL"],
    hue: "#FF8A3D",
  },
  {
    id: "hot-wire",
    codename: "Hot Wire",
    title: "IoT & connected hardware",
    ask: "an IoT or hardware project",
    pitch: "Sensors, door locks and microcontrollers wired to a web dashboard: the computer engineering side of the job.",
    gets: [
      "Arduino and Raspberry Pi devices wired to a web backend",
      "GPS, RFID and sensor readings, stored and shown live",
      "Admin panels to monitor and control devices remotely",
    ],
    proof: [{ mission: "obsentry" }, { role: "Jairosoft Inc." }],
    stack: ["Node.js", "Firebase", "NestJS", "C++"],
    hue: "#FFC23D",
  },
  {
    id: "fixer",
    codename: "The Fixer",
    title: "Maintenance & rescues",
    ask: "keeping an existing system alive",
    pitch: "Keep an old system alive or move it forward: bug fixes, speed-ups, migrations and tests that stay green.",
    gets: [
      "Bug fixes and performance work, from queries to Redis caching",
      "Schema migrations and step-by-step legacy modernization",
      "Unit and feature tests on the paths that matter most",
    ],
    proof: [{ role: "Southern Philippines Medical Center (SPMC)" }, { role: "DevbeansPH" }],
    stack: ["Laravel", "Redis", "MySQL", "PostgreSQL"],
    hue: "#FF2E88",
  },
] as const satisfies readonly {
  id: string;
  codename: string;
  title: string;
  /** Finishes "I'd like to talk about ..." in a prefilled message. */
  ask: string;
  pitch: string;
  gets: readonly string[];
  proof: readonly ContractProof[];
  stack: readonly string[];
  hue: string;
}[];

/** How a contract runs, start to finish, as the steps of a heist. */
export const planSteps = [
  {
    tag: "Setup 01",
    label: "Scope out",
    plain: "Discovery",
    copy: "We talk through the problem, the people who will use the system and what done looks like.",
    get: "A short written brief",
  },
  {
    tag: "Setup 02",
    label: "The plans",
    plain: "Planning",
    copy: "Screens, data model and milestones, agreed on before the first line of code.",
    get: "A plan with milestones",
  },
  {
    tag: "Setup 03",
    label: "The job",
    plain: "Build",
    copy: "Built in short sprints with code reviews, so you see working software as it lands.",
    get: "Working builds along the way",
  },
  {
    tag: "Finale",
    label: "Getaway",
    plain: "Launch & support",
    copy: "Launch, handover and documentation, then I stay on for fixes and the next features.",
    get: "A live system, and support after",
  },
] as const;

/** Ways to start a message on the phone, offered as quick-reply chips. */
export const quickReplies = [
  {
    topic: "Hiring for a role",
    label: "Hiring for a role",
    body: "Hi Jimuel! I'm hiring for a role and I'd like to talk. The role: ",
  },
  {
    topic: "New project",
    label: "I have a project",
    body: "Hi Jimuel! I have a project in mind and I'd like your help building it. The idea: ",
  },
  {
    topic: "Fix an existing system",
    label: "Fix an old system",
    body: "Hi Jimuel! We have a system that needs fixing or updating. What's going on: ",
  },
] as const;
