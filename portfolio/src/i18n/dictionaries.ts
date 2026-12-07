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
      title: "Jonathan Kim | Desarrollador Web Full Stack",
      description:
        "Portfolio de Jonathan Kim, Desarrollador Web Full Stack especializado en React, Next.js, Node.js, GraphQL y React Native.",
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
      switchToSpanish: "Cambiar idioma a español",
      switchToEnglish: "Cambiar idioma a inglés",
      switchToLightTheme: "Cambiar a tema claro",
      switchToDarkTheme: "Cambiar a tema oscuro",
    },
    hero: {
      role: "Desarrollador Web Full Stack",
      valueProposition:
        "Construyo plataformas web y mobile escalables centradas en el usuario con React, Next.js, Node.js, GraphQL y React Native, combinando calidad técnica y visión de producto.",
      projectsCta: "Ver proyectos",
      cvLabel: "CV (ES)",
      quickLinksLabel: "Enlaces rápidos",
    },
    experience: {
      eyebrow: "Trayectoria",
      title: "Experiencia y Formación",
      intro:
        "Desarrollo soluciones enfocadas en calidad de código, rendimiento y diseño funcional, integrando formación técnica continua con experiencia previa en negocio y e-commerce.",
      kindLabels: {
        experience: "Experiencia",
        education: "Formación",
      },
      milestones: {
        "edtech-fullstack": {
          period: "Actualidad",
          title: "Desarrollador Web Full Stack",
          subtitle: "Plataformas educativas",
          summary:
            "Diseño y desarrollo de funcionalidades escalables centradas en la experiencia de usuario con React, Node.js, GraphQL y React Native, priorizando mantenibilidad, rendimiento y diseño funcional.",
        },
        "systems-analysis": {
          period: "En curso",
          title: "Análisis de Sistemas",
          subtitle: "Formación superior",
          summary:
            "Profundización continua en fundamentos de ingeniería de software, modelado de datos y arquitectura de sistemas.",
        },
        "henry-bootcamp": {
          period: "+800 horas",
          title: "Bootcamp Full Stack",
          subtitle: "Formación intensiva en programación",
          summary:
            "Entrenamiento práctico intensivo construyendo aplicaciones web de extremo a extremo con JavaScript, React, Redux, Node.js, Express y PostgreSQL.",
        },
        "ecommerce-economics": {
          period: "Trayectoria previa",
          title: "E-commerce y Ciencias Económicas",
          subtitle: "Negocio y producto",
          summary:
            "Experiencia previa en comercio electrónico y formación en Ciencias Económicas que aportan una visión integral de negocio, producto, equipo y usuarios.",
        },
      },
      softSkillsTitle: "Fortalezas de trabajo",
      softSkills: [
        "Gestión del tiempo",
        "Trabajo en equipo",
        "Adaptabilidad al cambio",
      ],
    },
    stack: {
      eyebrow: "Tecnologías",
      title: "Stack técnico",
      intro:
        "Herramientas y lenguajes que utilizo en producción y proyectos personales.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        mobile: "Mobile",
        dataTesting: "Datos & Testing",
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
            "Monitor en tiempo real de las cotizaciones del dólar en Argentina (Oficial, Blue, Cripto con comparador de exchanges, MEP, CCL y Tarjeta), creado en 05/2023 y renovado en 12/2026 con Next.js 16, React 19 y PPR. Integra múltiples fuentes en tiempo real, calculadora bidireccional, gráficos históricos con Recharts, tarjetas OG dinámicas compartibles y CI con Vitest y Playwright.",
          imageAlt:
            "Captura de pantalla de Dollar-blue mostrando el conversor de divisas, tarjetas de cotización Oficial, Blue, Cripto, MEP, CCL y Tarjeta con sparklines, y comparador de exchanges cripto.",
        },
        "rick-and-morty": {
          description:
            "Aplicación web creada para un challenge técnico que permite buscar y visualizar información sobre personajes de Rick and Morty consumiendo la API oficial con GraphQL y Apollo sobre React con Vite.",
          imageAlt:
            "Captura de pantalla de la aplicación Rick & Morty mostrando el buscador y la grilla de tarjetas de personajes.",
        },
        quiz: {
          description:
            "Juego de preguntas con respuesta múltiple alimentado por la API de Open Trivia Database. Obtiene 30 preguntas aleatorias de distintas temáticas y dificultades, suma un punto por respuesta correcta y reinicia con un nuevo set al perder.",
          imageAlt:
            "Captura de pantalla del juego de trivia Quiz con una pregunta de opción múltiple y el contador de puntaje.",
        },
        "devs-learning": {
          description:
            "Plataforma de e-learning donde los usuarios pueden explorar cursos, filtrar y buscar contenido, agregar cursos al carrito y completar la compra con autenticación por formulario o Google (Firebase) y pagos mediante MercadoPago. Incluye panel de administración para gestionar cursos, usuarios y ventas.",
          imageAlt:
            "Captura de pantalla de la plataforma de cursos Devs Learning mostrando el catálogo y navegación principal.",
        },
        pokedex: {
          description:
            "Proyecto individual del bootcamp de Henry que combina Pokémon de una API externa con registros creados en una base de datos propia en PostgreSQL con Sequelize, backend en Node.js y Express, y frontend en React con Redux.",
          imageAlt:
            "Captura de pantalla de la aplicación Pokedex mostrando el listado y filtros de Pokémon.",
        },
      },
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos",
      description:
        "Si querés conversar sobre un proyecto, rol o colaboración, podés copiar mi correo o escribirme por cualquiera de estos canales.",
      emailLabel: "Correo directo",
      copyEmailLabel: "Copiar email",
      copyEmailAriaLabel: "Copiar dirección de email al portapapeles",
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
      title: "Jonathan Kim | Full Stack Web Developer",
      description:
        "Portfolio of Jonathan Kim, Full Stack Web Developer focused on React, Next.js, Node.js, GraphQL, and React Native.",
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
      switchToSpanish: "Switch language to Spanish",
      switchToEnglish: "Switch language to English",
      switchToLightTheme: "Switch to light theme",
      switchToDarkTheme: "Switch to dark theme",
    },
    hero: {
      role: "Full Stack Web Developer",
      valueProposition:
        "I build scalable, user-centered web and mobile platforms with React, Next.js, Node.js, GraphQL, and React Native, combining engineering quality with product thinking.",
      projectsCta: "View projects",
      cvLabel: "Resume (EN)",
      quickLinksLabel: "Quick links",
    },
    experience: {
      eyebrow: "Background",
      title: "Experience & Education",
      intro:
        "I build software focused on code quality, performance, and functional design, pairing ongoing technical studies with prior business and e-commerce experience.",
      kindLabels: {
        experience: "Experience",
        education: "Education",
      },
      milestones: {
        "edtech-fullstack": {
          period: "Present",
          title: "Full Stack Web Developer",
          subtitle: "Educational platforms",
          summary:
            "Designing and shipping scalable, user-centered web and mobile features with React, Node.js, GraphQL, and React Native, emphasizing maintainability, performance, and functional design.",
        },
        "systems-analysis": {
          period: "In progress",
          title: "Systems Analysis",
          subtitle: "Higher education",
          summary:
            "Continuously strengthening software engineering fundamentals, data modeling, and systems architecture.",
        },
        "henry-bootcamp": {
          period: "800+ hours",
          title: "Full Stack Bootcamp",
          subtitle: "Intensive programming training",
          summary:
            "Hands-on intensive training building end-to-end web applications with JavaScript, React, Redux, Node.js, Express, and PostgreSQL.",
        },
        "ecommerce-economics": {
          period: "Prior background",
          title: "E-commerce & Economics",
          subtitle: "Business & product",
          summary:
            "Prior e-commerce experience and Economics background providing a holistic business perspective focused on product, teamwork, and users.",
        },
      },
      softSkillsTitle: "Working strengths",
      softSkills: [
        "Time management",
        "Teamwork",
        "Adaptability to change",
      ],
    },
    stack: {
      eyebrow: "Technologies",
      title: "Technical Stack",
      intro:
        "Core languages and tools I use in production and personal projects.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        mobile: "Mobile",
        dataTesting: "Data & Testing",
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
            "Real-time tracker for Argentine dollar exchange rates (Official, Blue, Crypto with exchange comparator, MEP, CCL, and Card), originally built in 05/2023 and modernized in 12/2026 with Next.js 16, React 19, and PPR. Aggregates multiple live sources with a two-way converter, Recharts historical charts, shareable dynamic OG cards, and CI backed by Vitest and Playwright.",
          imageAlt:
            "Screenshot of Dollar-blue showing the currency converter, Official, Blue, Crypto, MEP, CCL, and Card rate cards with sparklines, and crypto exchange comparator.",
        },
        "rick-and-morty": {
          description:
            "Web application built for a technical challenge allowing users to search and inspect Rick and Morty characters via the official GraphQL API using React, Vite, and Apollo.",
          imageAlt:
            "Screenshot of the Rick & Morty web app showing the character search bar and character cards grid.",
        },
        quiz: {
          description:
            "Multiple-choice trivia game powered by the Open Trivia Database API. Fetches 30 random questions across topics and difficulties, awards a point per correct answer, and resets with a fresh set on a wrong answer.",
          imageAlt:
            "Screenshot of the Quiz trivia game displaying a multiple-choice question and score counter.",
        },
        "devs-learning": {
          description:
            "E-learning platform where visitors browse, search, and filter courses, add them to a cart, and check out using email or Google (Firebase) authentication and MercadoPago payments. Includes an admin dashboard to manage courses, users, and sales.",
          imageAlt:
            "Screenshot of the Devs Learning e-learning platform showing the course catalog and main navigation.",
        },
        pokedex: {
          description:
            "Individual project for Henry's bootcamp combining Pokémon from an external API with custom records stored in PostgreSQL via Sequelize, a Node.js and Express backend, and a React + Redux frontend.",
          imageAlt:
            "Screenshot of the Pokedex web application showing the Pokémon catalog and filters.",
        },
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in Touch",
      description:
        "If you'd like to discuss a project, role, or collaboration, you can copy my email or reach out through any of these channels.",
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
