// Contenido del portfolio en un solo lugar. Fuente principal: el CV.
// Lo marcado con "fuera del CV" viene del portfolio anterior.

export const profile = {
  name: "Jendry De León Abreu",
  shortName: "Jendry",
  logo: "JD",
  handle: "tuerre",
  location: "Santo Domingo, República Dominicana",
  shortLocation: "Santo Domingo, RD",
  timeZone: "America/Santo_Domingo",
  timeZoneLabel: "AST",
  email: "jendryjhancel@gmail.com",
  avatar: "/avatar.webp",
  cv: "/CV-JendryDeLeonAbreu.pdf",
  tldr: "Desarrollador Full Stack con 3 años de experiencia construyendo soluciones web y móviles. React, Next.js, Node.js y TypeScript.",
  currentRole: "Full Stack Developer Intern",
  currentCompany: "XpertCode",
};

export const socials = [
  { id: "x", label: "X", href: "https://x.com/tuerredev" }, // fuera del CV
  { id: "github", label: "GitHub", href: "https://github.com/tuerre" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/tuerre" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com/de1eonzz" }, // fuera del CV
  { id: "email", label: "Correo", href: "mailto:jendryjhancel@gmail.com" },
  { id: "cv", label: "CV", href: "/resume" },
] as const;

/** Viñetas de "¡Hola a todos!". `[texto](url)` marca los enlaces. */
export const about: string[] = [
  "Soy Jendry, desarrollador Full Stack de Santo Domingo, República Dominicana. Hoy soy Full Stack Developer Intern en XpertCode. Me encuentras como [@tuerre en GitHub](https://github.com/tuerre), [@tuerredev en X](https://x.com/tuerredev) y [@tuerre en LinkedIn](https://linkedin.com/in/tuerre).",
  "Lideré el desarrollo FrontEnd de un ecosistema de gestión institucional para más de 700 estudiantes, que redujo más de un 75% la carga operativa manual del campus.",
  "Construyo interfaces web con React y Next.js, y aplicaciones móviles con React Native. En el BackEnd uso Node.js, Express.js, PostgreSQL y MongoDB, con APIs REST y GraphQL.",
  "Trabajo con APIs de LLM, flujos de agentes y prompt engineering.",
  "También configuro y administro servidores locales y en la nube, CI/CD y despliegues a producción.",
  "Cuando estoy lejos del teclado, me relajo con juegos, series y documentales, y disfruto de la música, el gym y el deporte.", // fuera del CV
  "[Currículum](/resume) · [Hablemos](/#contact)",
];

// Propuesta basada en las cifras del CV.
export const productWork = {
  intro: "Plataformas en producción que digitalizaron procesos académicos y administrativos.",
  items: [
    {
      name: "Gestión institucional",
      href: undefined as string | undefined,
      meta: "Instituto Técnico Salesiano",
      description: "Lideré el desarrollo FrontEnd de un ecosistema de gestión institucional para más de 700 estudiantes y contribuí al BackEnd.",
      metric: "-75%",
      mono: true, // en la fuente pixelada el 5 parece una S
      metricLabel: "de carga operativa manual",
    },
    {
      name: "Ecosistema salesiano",
      href: undefined as string | undefined,
      meta: "Organizaciones salesianas del país",
      description: "Plataformas desarrolladas en equipo para distintos programas, con React, TypeScript, Node.js y Express.js: APIs REST, autenticación, acceso por roles e interfaces responsivas.",
      metric: "Full Stack",
      mono: false,
      metricLabel: "APIs, accesos e interfaces",
    },
  ],
};

export interface Project {
  slug: string;
  name: string;
  description: string;
  image: string;
  /** La imagen es temporal y falta la real. */
  placeholder?: boolean;
  tags: string[];
  year?: string;
  live?: string;
  github?: string;
  caseStudy?: string;
  /** Aparece en la home (los tres del CV). */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "sarlight",
    name: "SarLight",
    description: "Globo interactivo con datos radar del satélite NISAR que los convierte en historias fáciles de entender. NASA Space Apps Challenge 2026, mención de honor local.",
    image: "/sarlight.webp",
    tags: ["Next.js", "React", "TypeScript", "Python", "NASA NISAR", "Groq"],
    year: "2026",
    live: "https://sarlight.vercel.app",
    github: "https://github.com/Bryan-De-Jesus-Mejia/SarLight-NSAC2026",
    caseStudy: "/projects/sarlight",
    featured: true,
  },
  {
    slug: "toctoc",
    name: "TocToc",
    description: "Detección de losetas huecas mediante análisis acústico e inteligencia artificial: analiza el sonido para identificar qué losetas tienen vacíos. El proyecto obtuvo el Top 1 mundial en ConstruThon 2026, organizado por AECODE.",
    image: "/placeholder.svg",
    placeholder: true,
    tags: ["IA", "Análisis acústico"],
    year: "2026",
    live: "https://toctoc85.vercel.app",
    featured: true,
  },
  {
    slug: "amanera",
    name: "Amanera",
    description: "Aplicación web y móvil para la gestión de incidencias hoteleras en tiempo real. La versión móvil está construida con React Native y Expo, y la web con Next.js y Tailwind CSS, sobre una base de datos PostgreSQL.",
    image: "/amanera.webp",
    tags: ["React Native", "Expo", "Next.js", "Tailwind CSS", "PostgreSQL"],
    github: "https://github.com/tuerre/incidents-app",
    featured: true,
  },
  // fuera del CV
  {
    slug: "taipeando",
    name: "Taipeando",
    description: "Herramienta de refinamiento de texto con IA que mejora la gramática y ajusta el tono, el tipo y la longitud.",
    image: "/taipeando.webp",
    tags: ["Groq", "React", "Next.js", "Llama 3.3", "TypeScript", "Tailwind CSS"],
    live: "https://taipeando.vercel.app",
    github: "https://github.com/tuerre/taipeando",
  },
  {
    slug: "syntbot",
    name: "SyntBot",
    description: "Bot privado de Discord para la moderación de servidores: roles, canales, mensajes, logs avanzados y sanciones automatizadas por niveles.",
    image: "/placeholder.svg",
    placeholder: true,
    tags: ["Node.js", "Discord.js", "PostgreSQL", "Vue.js"],
    github: "https://github.com/tuerre/SyntBot",
  },
  {
    slug: "focus-mode",
    name: "Focus Mode Extension",
    description: "Extensión de Chrome que bloquea sitios web durante un tiempo definido, con modo AFK personalizable.",
    image: "/focusmode.webp",
    tags: ["HTML5", "CSS3", "JavaScript", "Chrome Extension"],
    github: "https://github.com/tuerre/focus-mode-extension",
  },
];

export const achievements = [
  { name: "ConstruThon 2026", meta: "AECODE", description: "Con TocToc, detección de losetas huecas mediante análisis acústico e IA.", metric: "Top 1", metricLabel: "mundial", href: "https://drive.google.com/file/d/1XhhN6Eejhc5RH4MoI_yeY4uBGY9-Ay__/view?usp=sharing" },
  { name: "INDOTEL x MAGIC CTF 2026", meta: "Ciberseguridad", description: "Competencia Capture The Flag.", metric: "Top 4", metricLabel: "mundial", href: undefined },
  { name: "NASA Space Apps Challenge 2026", meta: "NASA", description: "Con SarLight, globo interactivo con datos del satélite NISAR.", metric: "Mención", metricLabel: "de honor local", href: "/certificados/nasa-space-apps-challenge-2026.pdf" },
  { name: "The Coding Space RD", meta: "Programación", description: "Competencia de programación.", metric: "Ganador", metricLabel: "de la competencia", href: "https://drive.google.com/file/d/1jojNpEYz_FbhPJqD4F0j7uIO7fioIcbV/view?usp=sharing" },
];

export interface Experience {
  company: string;
  /** Ruta en /public; sin logo se muestran las iniciales. */
  logo?: string;
  href?: string;
  location: string;
  current?: boolean;
  role: string;
  type?: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export const experience: Experience[] = [
  {
    company: "XpertCode",
    logo: "/logos/xpertcode.png",
    location: "Santo Domingo, RD",
    current: true,
    role: "Full Stack Developer Intern",
    type: "Pasantía",
    period: "Agosto 2026 – Actualidad",
    bullets: [
      "Implemento funcionalidades de software empresarial en producción con React, Next.js y TypeScript.",
      "Desarrollo módulos Full Stack en una arquitectura monorepo con Nx, integrando Firebase y servicios BackEnd.",
      "Gestiono junto al equipo la infraestructura en la nube y los despliegues a producción.",
    ],
    tags: ["React", "Next.js", "TypeScript", "Nx", "Firebase"],
  },
  {
    // fuera del CV
    company: "Kodaris",
    logo: "/logos/kodaris.png",
    href: "https://kodaris.dev",
    location: "Santo Domingo, RD",
    current: true,
    role: "CEO & Founder",
    period: "Abril 2026 – Actualidad",
    bullets: [
      "Desarrollo de software a medida: aplicaciones web y móviles, CRMs y bots.",
      "Soluciones con inteligencia artificial que automatizan procesos y hacen crecer negocios.",
    ],
    tags: ["Software a medida", "CRM", "Bots", "IA"],
  },
  {
    company: "Instituto Técnico Salesiano",
    logo: "/logos/itesa.png",
    location: "Santo Domingo, RD",
    role: "Full Stack Developer",
    period: "Agosto 2025 – Mayo 2026",
    bullets: [
      "Lideré el desarrollo FrontEnd de un ecosistema de gestión institucional para más de 700 estudiantes, reduciendo más de un 75% la carga operativa manual del campus.",
      "Desarrollé en equipo plataformas de gestión para distintos programas de organizaciones salesianas del país con React, TypeScript, Node.js y Express.js, integrando APIs REST, autenticación, acceso por roles e interfaces responsivas.",
      "Configuré y administré servidores locales y en la nube para desplegar sistemas en producción.",
    ],
    tags: ["React", "TypeScript", "Node.js", "Express.js", "REST APIs"],
  },
];

// Grupos del CV; Astro, MySQL, SQL Server, Supabase, Discord.js y VS Code son fuera del CV.
export const stack: { group: string; items: string[] }[] = [
  { group: "Lenguajes", items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"] },
  { group: "Frameworks", items: ["React", "React Native", "Next.js", "Node.js", "Express.js", "Angular", "Vite", "Tailwind CSS", "Bootstrap", "Astro", "Discord.js"] },
  { group: "IA, herramientas y DevOps", items: ["LLM APIs", "Agent Workflows", "Prompt Engineering", "Git", "GitHub", "Claude", "Codex", "CI/CD", "Vercel", "Jira", "AWS S3", "AWS RDS", "Cloudflare", "Figma", "VS Code"] },
  { group: "Ingeniería y datos", items: ["REST APIs", "GraphQL", "PostgreSQL", "MongoDB", "Prisma ORM", "TypeORM", "Firebase", "Testing Libraries", "MySQL", "SQL Server", "Supabase"] },
];

export const education = [
  {
    school: "Instituto Técnico Salesiano",
    degree: "Desarrollo y Administración de Aplicaciones Informáticas (Computer Software)",
    note: "Mención de estudiante destacado.",
    period: "Agosto 2024 – Actualidad",
    location: "Santo Domingo, RD",
  },
];

export const certifications = [
  { title: "Desarrollo Web Full Stack Avanzado", issuer: "Talento Digital RD", href: "https://talentodigital.do/empleabilidad/Programaci%C3%B3n%20full%20stack/full-stack-intermedio.pdf" },
  { title: "Cloud Fundamentals", issuer: "AWS", href: "/certificados/aws-fundamentos-de-nube.pdf" },
  { title: "Claude 101", issuer: "Anthropic", href: "https://verify.skilljar.com/c/xw4xm7p6ubjd" }, // fuera del CV
];

export const howIWork = {
  // Borrador: redactado a partir del CV, pendiente de revisión.
  paragraphs: [
    "Construyo soluciones web y móviles de principio a fin: desde la interfaz hasta las APIs, los datos y el despliegue.",
    "He liderado desarrollo FrontEnd y contribuido al BackEnd de plataformas que digitalizan procesos reales, con autenticación, acceso por roles e interfaces responsivas.",
    "Me interesa el producto completo: entender el proceso manual, convertirlo en una experiencia sencilla y mantenerlo funcionando en producción.",
  ],
  tools: [
    { group: "IA y agentes", items: ["LLM APIs", "Agent Workflows", "Prompt Engineering"] },
    { group: "Web e interfaces", items: ["TypeScript", "React", "Next.js"] },
    { group: "Móvil y backend", items: ["React Native", "Node.js", "PostgreSQL"] },
  ],
};
