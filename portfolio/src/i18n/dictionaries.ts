import type {
  MilestoneId,
  MilestoneKind,
  SkillCategoryId,
} from "@/data/profile";
import type { ProjectSlug } from "@/data/projects";
import type { Lang } from "@/lib/preferences";

export interface MilestoneCopy {
  period: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights?: readonly string[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    ariaLabel: string;
    homeAriaLabel: string;
    experience: string;
    stack: string;
    projects: string;
    contact: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  controls: {
    languageGroupLabel: string;
    switchToSpanish: string;
    switchToEnglish: string;
    switchToLightTheme: string;
    switchToDarkTheme: string;
  };
  hero: {
    role: string;
    availability: string;
    valueProposition: string;
    projectsCta: string;
    cvLabel: string;
    quickLinksLabel: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    kindLabels: Record<MilestoneKind, string>;
    milestones: Record<MilestoneId, MilestoneCopy>;
    softSkillsTitle: string;
    softSkills: readonly string[];
  };
  stack: {
    eyebrow: string;
    title: string;
    intro: string;
    categories: Record<SkillCategoryId, string>;
  };
  projects: {
    eyebrow: string;
    title: string;
    featuredBadge: string;
    featuredHeading: string;
    previousHeading: string;
    updatedLabel: string;
    deployLabel: string;
    repoLabel: string;
    items: Record<ProjectSlug, { description: string; imageAlt: string }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    emailLabel: string;
    copyEmailLabel: string;
    copyEmailAriaLabel: string;
    emailCopiedLabel: string;
    emailCopiedAnnouncement: string;
    emailCopyErrorAnnouncement: string;
    sendEmailLabel: string;
  };
  footer: {
    backToTop: string;
    builtWith: string;
  };
  notFound: {
    code: string;
    eyebrow: string;
    title: string;
    description: string;
    backHomeLabel: string;
  };
  error: {
    eyebrow: string;
    title: string;
    description: string;
    retryLabel: string;
    backHomeLabel: string;
  };
}

export const DICTIONARIES: Record<Lang, Dictionary> = {
  es: {
    meta: {
      title: "Jonathan Kim | Desarrollador Full Stack",
      description:
        "Portfolio de Jonathan Kim, Desarrollador Full Stack con más de 3 años de experiencia en TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL, AWS y flujos asistidos por IA.",
    },
    skipToContent: "Saltar al contenido principal",
    nav: {
      ariaLabel: "Navegación principal",
      homeAriaLabel: "Jonathan Kim — Inicio",
      experience: "Experiencia",
      stack: "Stack",
      projects: "Proyectos",
      contact: "Contacto",
      openMenuLabel: "Abrir menú de navegación",
      closeMenuLabel: "Cerrar menú de navegación",
    },
    controls: {
      languageGroupLabel: "Seleccionar idioma",
      switchToSpanish: "ES — Cambiar idioma a español",
      switchToEnglish: "EN — Cambiar idioma a inglés",
      switchToLightTheme: "Cambiar a tema claro",
      switchToDarkTheme: "Cambiar a tema oscuro",
    },
    hero: {
      role: "Desarrollador Full Stack",
      availability: "Abierto a propuestas · 100% remoto",
      valueProposition:
        "Resuelvo problemas reales y cuido la experiencia de los usuarios con software estable en producción — desde features web y mobile hasta optimización de costos, bases de datos, despliegues en AWS y flujos asistidos por IA.",
      projectsCta: "Ver proyectos",
      cvLabel: "CV (ES)",
      quickLinksLabel: "Enlaces rápidos",
    },
    experience: {
      eyebrow: "Trayectoria",
      title: "Experiencia y Formación",
      intro:
        "Trabajo hace más de 3 años desarrollando y mejorando plataformas en producción con TypeScript, React, Next.js, Node.js, GraphQL y PostgreSQL. Hoy formo parte del equipo de Mejora Continua en Kimche, donde opero con autonomía técnica para evolucionar la plataforma, evitar caídas en despliegues y optimizar costos de infraestructura en AWS, integrando flujos de ingeniería asistida por IA (Claude y agentes de código).",
      kindLabels: {
        experience: "Experiencia",
        education: "Formación",
      },
      milestones: {
        kimche: {
          period: "01/2024 – Actualidad",
          title: "Kimche — Chile (Remoto)",
          subtitle: "Software Developer — Mejora Continua",
          summary:
            "Opero con autonomía técnica en el desarrollo evolutivo de features web y mobile, pruebas automatizadas, bases de datos e infraestructura en AWS, incorporando flujos asistidos por IA (Claude y agentes de código).",
          highlights: [
            "Reduje el almacenamiento en Amazon S3 de 120 GB a 4 GB (-96%) optimizando dimensiones y formatos de imágenes para avatares mobile, eliminando más de 200 GB de descargas y ahorrando ~USD 500/mes en AWS.",
            "Eliminé caídas y cierres de sesión forzados en la app mobile durante despliegues a producción al incorporar manejo de errores transitorios en cliente, reducir el pool de conexiones de 5 a 2 y ampliar el límite de 4.000 a 6.000 sin costo extra de infraestructura.",
            "Implementé auditoría de mutaciones GraphQL en MongoDB (usuario, operación y timestamp), acelerando el diagnóstico de incidentes reportados por usuarios y dejando trazabilidad permanente sobre cambios críticos.",
          ],
        },
        idoogroup: {
          period: "03/2023 – 12/2023",
          title: "Idoogroup (Remoto)",
          subtitle: "Desarrollador Full Stack Junior",
          summary:
            "Primera experiencia profesional en desarrollo full stack participando en equipos por proyecto en el desarrollo, testing y despliegue de aplicaciones web para clientes.",
        },
        "henry-bootcamp": {
          period: "08/2022 – 02/2023",
          title: "Henry Bootcamp",
          subtitle: "Desarrollo Web Full Stack (+800 hs)",
          summary:
            "Formación intensiva orientada a proyectos full stack de extremo a extremo con JavaScript, TypeScript, React, Node.js y PostgreSQL.",
        },
        ipesmi: {
          period: "2021 – 2023",
          title: "IPESMI (Posadas, Misiones)",
          subtitle: "Técnico Superior en Análisis de Sistemas (Inconcluso)",
          summary:
            "Formación en fundamentos de sistemas, programación y bases de datos.",
        },
        "electro-misiones": {
          period: "10/2020 – 02/2023",
          title: "Electro Misiones S.A",
          subtitle: "Especialista en Catálogo E-commerce",
          summary:
            "Experiencia previa gestionando un catálogo de más de 20.000 productos y operación digital antes de pasar a desarrollo de software.",
        },
      },
      softSkillsTitle: "Fortalezas de trabajo",
      softSkills: [
        "Autonomía técnica",
        "Trabajo en equipo",
        "Mejora continua y estabilidad",
      ],
    },
    stack: {
      eyebrow: "Tecnologías",
      title: "Stack técnico",
      intro:
        "Stack principal y complementario que utilizo en producción y proyectos personales, junto con flujos de ingeniería asistida por IA (Claude y agentes de código).",
      categories: {
        frontendMobile: "Frontend & Mobile",
        backend: "Backend & APIs",
        dataTesting: "Datos & Calidad",
        cloudAi: "Cloud, DevOps & IA",
      },
    },
    projects: {
      eyebrow: "Trabajo seleccionado",
      title: "Proyectos",
      featuredBadge: "Destacado",
      featuredHeading: "Proyecto destacado",
      previousHeading: "Proyectos anteriores",
      updatedLabel: "Actualizado",
      deployLabel: "Deploy",
      repoLabel: "GitHub",
      items: {
        "dollar-blue": {
          description:
            "Monitor en tiempo real de las cotizaciones del dólar en Argentina (Oficial, Blue, Cripto con comparador de exchanges, MEP, CCL y Tarjeta), creado en 05/2023 y modernizado en 12/2026 con Next.js 16, React 19 y PPR. Integra múltiples fuentes en vivo, calculadora bidireccional, gráficos históricos con Recharts, Material UI, observabilidad con OpenTelemetry, tarjetas OG dinámicas y CI con Vitest y Playwright.",
          imageAlt:
            "Captura de pantalla de Dollar-blue mostrando el conversor de divisas, tarjetas de cotización Oficial, Blue, Cripto, MEP, CCL y Tarjeta con sparklines, y comparador de exchanges cripto.",
        },
        "rick-and-morty": {
          description:
            "Aplicación web creada para un challenge técnico que permite buscar y visualizar información sobre personajes de Rick and Morty consumiendo la API oficial con GraphQL y Apollo sobre React con Vite.",
          imageAlt:
            "Captura de pantalla de la aplicación Rick & Morty mostrando el buscador y la grilla de tarjetas de personajes.",
        },
        "devs-learning": {
          description:
            "Plataforma de e-learning donde los usuarios pueden explorar cursos, filtrar y buscar contenido, agregar cursos al carrito y completar la compra con autenticación por formulario o Google y pagos mediante MercadoPago. Incluye panel de administración para gestionar cursos, usuarios y ventas.",
          imageAlt:
            "Captura de pantalla de la plataforma de cursos Devs Learning mostrando el catálogo y navegación principal.",
        },
      },
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos",
      description:
        "Actualmente trabajo en Kimche y estoy abierto a propuestas 100% remoto. Si querés conversar sobre un proyecto, rol o colaboración, podés copiar mi correo o escribirme por WhatsApp o LinkedIn.",
      emailLabel: "Correo directo",
      copyEmailLabel: "Copiar email",
      copyEmailAriaLabel: "Copiar email al portapapeles",
      emailCopiedLabel: "Copiado",
      emailCopiedAnnouncement: "Dirección de email copiada al portapapeles.",
      emailCopyErrorAnnouncement:
        "No se pudo copiar el email automáticamente. Podés seleccionarlo y copiarlo manualmente.",
      sendEmailLabel: "Enviar correo",
    },
    footer: {
      backToTop: "Volver arriba",
      builtWith: "Construido con Next.js y Tailwind CSS.",
    },
    notFound: {
      code: "404",
      eyebrow: "Error 404",
      title: "No encontramos esta página",
      description:
        "La dirección que buscaste no existe o cambió de ubicación. Podés volver al inicio del portfolio.",
      backHomeLabel: "Volver al inicio",
    },
    error: {
      eyebrow: "Error inesperado",
      title: "Algo salió mal",
      description:
        "Ocurrió un problema al cargar esta vista. Podés reintentar o volver al inicio.",
      retryLabel: "Reintentar",
      backHomeLabel: "Volver al inicio",
    },
  },
  en: {
    meta: {
      title: "Jonathan Kim | Full Stack Software Engineer",
      description:
        "Portfolio of Jonathan Kim, Full Stack Software Engineer with 3+ years of experience in TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL, AWS, and AI-assisted workflows.",
    },
    skipToContent: "Skip to main content",
    nav: {
      ariaLabel: "Primary navigation",
      homeAriaLabel: "Jonathan Kim — Home",
      experience: "Experience",
      stack: "Stack",
      projects: "Projects",
      contact: "Contact",
      openMenuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
    },
    controls: {
      languageGroupLabel: "Select language",
      switchToSpanish: "ES — Switch language to Spanish",
      switchToEnglish: "EN — Switch language to English",
      switchToLightTheme: "Switch to light theme",
      switchToDarkTheme: "Switch to dark theme",
    },
    hero: {
      role: "Full Stack Software Engineer",
      availability: "Open to opportunities · 100% remote",
      valueProposition:
        "Solving real problems and protecting user experience with reliable production software — from web and mobile features to cost and database optimization, AWS deployments, and AI-assisted workflows.",
      projectsCta: "View projects",
      cvLabel: "Resume (EN)",
      quickLinksLabel: "Quick links",
    },
    experience: {
      eyebrow: "Background",
      title: "Experience & Education",
      intro:
        "I have 3+ years of experience building and improving production platforms with TypeScript, React, Next.js, Node.js, GraphQL, and PostgreSQL. Today I work on the Continuous Improvement team at Kimche, operating with technical autonomy to ship features, prevent deployment outages, and reduce AWS infrastructure costs while integrating AI-assisted engineering workflows (Claude and coding agents).",
      kindLabels: {
        experience: "Experience",
        education: "Education",
      },
      milestones: {
        kimche: {
          period: "01/2024 – Present",
          title: "Kimche — Chile (Remote)",
          subtitle: "Software Developer — Continuous Improvement",
          summary:
            "Operate with technical autonomy across web and mobile features, automated testing, databases, and AWS infrastructure, integrating AI-assisted engineering workflows (Claude and coding agents).",
          highlights: [
            "Cut Amazon S3 storage from 120 GB to 4 GB (-96%) by optimizing image dimensions and formats for mobile avatars, eliminating 200+ GB of unnecessary downloads and saving ~USD 500/month in AWS costs.",
            "Eliminated production deployment outages and forced mobile logouts by adding client-side transient error handling, lowering default connection pools from 5 to 2, and raising the max connection limit from 4,000 to 6,000 at zero extra infrastructure cost.",
            "Built MongoDB audit logging across all GraphQL mutations (user, operation, and timestamp), accelerating root-cause debugging of user-reported issues and providing permanent traceability for critical records.",
          ],
        },
        idoogroup: {
          period: "03/2023 – 12/2023",
          title: "Idoogroup (Remote)",
          subtitle: "Junior Full Stack Developer",
          summary:
            "First professional full stack role collaborating in project-based teams on the development, testing, and deployment of client web applications.",
        },
        "henry-bootcamp": {
          period: "08/2022 – 02/2023",
          title: "Henry Bootcamp",
          subtitle: "Full Stack Web Development (+800 hrs)",
          summary:
            "Intensive project-based training building end-to-end full stack applications with JavaScript, TypeScript, React, Node.js, and PostgreSQL.",
        },
        ipesmi: {
          period: "2021 – 2023",
          title: "IPESMI (Posadas, Misiones)",
          subtitle: "Systems Analysis (Incomplete)",
          summary:
            "Foundational coursework in software systems, programming, and databases.",
        },
        "electro-misiones": {
          period: "10/2020 – 02/2023",
          title: "Electro Misiones S.A",
          subtitle: "E-commerce Product Catalog Specialist",
          summary:
            "Prior non-dev experience managing a 20,000+ product catalog and digital operations before transitioning into software engineering.",
        },
      },
      softSkillsTitle: "Working strengths",
      softSkills: [
        "Technical autonomy",
        "Teamwork",
        "Continuous improvement & reliability",
      ],
    },
    stack: {
      eyebrow: "Technologies",
      title: "Technical Stack",
      intro:
        "Core and supporting technologies I use in production and personal projects, alongside AI-assisted engineering workflows (Claude and coding agents).",
      categories: {
        frontendMobile: "Frontend & Mobile",
        backend: "Backend & APIs",
        dataTesting: "Data & Quality",
        cloudAi: "Cloud, DevOps & AI",
      },
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects",
      featuredBadge: "Featured",
      featuredHeading: "Featured project",
      previousHeading: "Earlier projects",
      updatedLabel: "Updated",
      deployLabel: "Live demo",
      repoLabel: "GitHub",
      items: {
        "dollar-blue": {
          description:
            "Real-time tracker for Argentine dollar exchange rates (Official, Blue, Crypto with exchange comparator, MEP, CCL, and Card), originally built in 05/2023 and modernized in 12/2026 with Next.js 16, React 19, and PPR. Aggregates multiple live sources with a two-way converter, Recharts historical charts, Material UI, OpenTelemetry observability, shareable dynamic OG cards, and CI backed by Vitest and Playwright.",
          imageAlt:
            "Screenshot of Dollar-blue showing the currency converter, Official, Blue, Crypto, MEP, CCL, and Card rate cards with sparklines, and crypto exchange comparator.",
        },
        "rick-and-morty": {
          description:
            "Web application built for a technical challenge allowing users to search and inspect Rick and Morty characters via the official GraphQL API using React, Vite, and Apollo.",
          imageAlt:
            "Screenshot of the Rick & Morty web app showing the character search bar and character cards grid.",
        },
        "devs-learning": {
          description:
            "E-learning platform where visitors browse, search, and filter courses, add them to a cart, and check out using email or Google authentication and MercadoPago payments. Includes an admin dashboard to manage courses, users, and sales.",
          imageAlt:
            "Screenshot of the Devs Learning e-learning platform showing the course catalog and main navigation.",
        },
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in Touch",
      description:
        "Currently working at Kimche and open to 100% remote opportunities. If you'd like to discuss a project, role, or collaboration, you can copy my email or reach out via WhatsApp or LinkedIn.",
      emailLabel: "Direct email",
      copyEmailLabel: "Copy email",
      copyEmailAriaLabel: "Copy email address to clipboard",
      emailCopiedLabel: "Copied",
      emailCopiedAnnouncement: "Email address copied to clipboard.",
      emailCopyErrorAnnouncement:
        "Could not copy the email automatically. You can select and copy it manually.",
      sendEmailLabel: "Send email",
    },
    footer: {
      backToTop: "Back to top",
      builtWith: "Built with Next.js and Tailwind CSS.",
    },
    notFound: {
      code: "404",
      eyebrow: "Error 404",
      title: "Page not found",
      description:
        "The address you requested does not exist or has moved. You can return to the portfolio home page.",
      backHomeLabel: "Back to home",
    },
    error: {
      eyebrow: "Unexpected error",
      title: "Something went wrong",
      description:
        "A problem occurred while rendering this view. You can try again or return to the home page.",
      retryLabel: "Try again",
      backHomeLabel: "Back to home",
    },
  },
};

export function getDictionary(lang: Lang): Dictionary {
  return DICTIONARIES[lang];
}
