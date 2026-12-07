import type { ProjectSlug } from "@/data/projects";
import type { Lang } from "@/lib/preferences";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    ariaLabel: string;
    summary: string;
    projects: string;
    contact: string;
  };
  hero: {
    role: string;
    cvLabel: string;
  };
  summary: {
    title: string;
    paragraphs: readonly string[];
    technicalSkillsTitle: string;
    softSkillsTitle: string;
    softSkills: readonly string[];
  };
  projects: {
    title: string;
    featuredBadge: string;
    featuredHeading: string;
    previousHeading: string;
    updatedLabel: string;
    deployLabel: string;
    repoLabel: string;
    items: Record<ProjectSlug, { description: string }>;
  };
  contact: {
    title: string;
  };
}

export const DICTIONARIES: Record<Lang, Dictionary> = {
  es: {
    meta: {
      title: "Jonathan Kim | Desarrollador Web Full Stack",
      description:
        "Portfolio de Jonathan Kim, Desarrollador Web Full Stack especializado en React, Next.js, Node.js, GraphQL y React Native.",
    },
    nav: {
      ariaLabel: "Navegación principal",
      summary: "Resumen",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      role: "Desarrollador Web Full Stack",
      cvLabel: "CV - Currículum",
    },
    summary: {
      title: "Sobre mí",
      paragraphs: [
        "¡Hola! Soy Jonathan, Desarrollador Web Full Stack de Posadas, Misiones, Argentina.",
        "Actualmente me desempeño como desarrollador web trabajando en plataformas educativas, creando soluciones escalables y centradas en la experiencia del usuario. Utilizo tecnologías como React, Node.js, GraphQL y React Native, con foco en calidad de código, rendimiento y diseño funcional.",
        "Me formé a través de un bootcamp intensivo de más de 800 horas de programación, y continúo ampliando mis conocimientos técnicos estudiando Análisis de Sistemas.",
        "Mi experiencia previa en e-commerce y formación en Ciencias Económicas me brindaron una visión integral del negocio, permitiéndome trabajar con foco en producto, equipo y usuarios.",
        "Disfruto enfrentar nuevos desafíos, aprender continuamente y aportar valor real en cada proyecto en el que participo.",
      ],
      technicalSkillsTitle: "Habilidades técnicas",
      softSkillsTitle: "Habilidades blandas",
      softSkills: [
        "Gestión del tiempo",
        "Trabajo en equipo",
        "Adaptabilidad al cambio",
      ],
    },
    projects: {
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
            "Aplicación enfocada en la cotización del dólar oficial, blue y cripto en Argentina, creada originalmente en 05/2023 y modernizada en 12/2026 a Next.js 16 y React 19. Incluye calculadora de conversión, gráficos históricos por rango de fechas con Recharts, tarjetas compartibles/OG dinámicas, observabilidad con OpenTelemetry y cobertura de tests con Vitest y Playwright.",
        },
        "rick-and-morty": {
          description:
            "Aplicación web creada para un challenge técnico que permite buscar y visualizar información sobre personajes de Rick and Morty consumiendo la API oficial con GraphQL y Apollo sobre React con Vite.",
        },
        quiz: {
          description:
            "Juego de preguntas con respuesta múltiple alimentado por la API de Open Trivia Database. Obtiene 30 preguntas aleatorias de distintas temáticas y dificultades, suma un punto por respuesta correcta y reinicia con un nuevo set al perder.",
        },
        "devs-learning": {
          description:
            "Plataforma de e-learning donde los usuarios pueden explorar cursos, filtrar y buscar contenido, agregar cursos al carrito y completar la compra con autenticación por formulario o Google (Firebase) y pagos mediante MercadoPago. Incluye panel de administración para gestionar cursos, usuarios y ventas.",
        },
        pokedex: {
          description:
            "Proyecto individual del bootcamp de Henry que combina Pokémon de una API externa con registros creados en una base de datos propia en PostgreSQL con Sequelize, backend en Node.js y Express, y frontend en React con Redux.",
        },
      },
    },
    contact: {
      title: "Contacto",
    },
  },
  en: {
    meta: {
      title: "Jonathan Kim | Full Stack Web Developer",
      description:
        "Portfolio of Jonathan Kim, Full Stack Web Developer focused on React, Next.js, Node.js, GraphQL, and React Native.",
    },
    nav: {
      ariaLabel: "Primary navigation",
      summary: "Resume",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      role: "Full Stack Web Developer",
      cvLabel: "CV - Resume",
    },
    summary: {
      title: "About",
      paragraphs: [
        "Hi! I'm Jonathan, a Full Stack Web Developer from Posadas, Misiones, Argentina.",
        "I currently work as a web developer focused on building scalable and user-centered educational platforms. I use technologies like React, Node.js, GraphQL, and React Native, with an emphasis on code quality, performance, and functional design.",
        "I was trained through an intensive bootcamp with over 800 hours of programming, and I'm continuing to expand my technical skills by studying Systems Analysis.",
        "My previous experience in e-commerce and my background in Economics have given me a comprehensive view of business, allowing me to work with a strong focus on product, teamwork, and users.",
        "I enjoy taking on new challenges, constantly learning, and bringing real value to every project I'm part of.",
      ],
      technicalSkillsTitle: "Technical skills",
      softSkillsTitle: "Soft skills",
      softSkills: [
        "Time management",
        "Teamwork",
        "Adaptability to change",
      ],
    },
    projects: {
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
            "Application focused on Argentine official, blue, and crypto dollar exchange rates, originally built in 05/2023 and modernized in 12/2026 to Next.js 16 and React 19. Features a conversion calculator, historical date-range charts with Recharts, dynamic OG/share cards, OpenTelemetry observability, and automated Vitest and Playwright test coverage.",
        },
        "rick-and-morty": {
          description:
            "Web application built for a technical challenge allowing users to search and inspect Rick and Morty characters via the official GraphQL API using React, Vite, and Apollo.",
        },
        quiz: {
          description:
            "Multiple-choice trivia game powered by the Open Trivia Database API. Fetches 30 random questions across topics and difficulties, awards a point per correct answer, and resets with a fresh set on a wrong answer.",
        },
        "devs-learning": {
          description:
            "E-learning platform where visitors browse, search, and filter courses, add them to a cart, and check out using email or Google (Firebase) authentication and MercadoPago payments. Includes an admin dashboard to manage courses, users, and sales.",
        },
        pokedex: {
          description:
            "Individual project for Henry's bootcamp combining Pokémon from an external API with custom records stored in PostgreSQL via Sequelize, a Node.js and Express backend, and a React + Redux frontend.",
        },
      },
    },
    contact: {
      title: "Contact",
    },
  },
};

export function getDictionary(lang: Lang): Dictionary {
  return DICTIONARIES[lang];
}
