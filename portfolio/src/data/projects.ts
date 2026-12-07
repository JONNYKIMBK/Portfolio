export const PROJECT_SLUGS = [
  "dollar-blue",
  "rick-and-morty",
  "quiz",
  "devs-learning",
  "pokedex",
] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

export interface Project {
  slug: ProjectSlug;
  title: string;
  period: string;
  updatedAt?: string;
  featured: boolean;
  stack: readonly string[];
  deployUrl: string;
  repoUrl: string;
  imageUrl: string;
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "dollar-blue",
    title: "Dollar-blue",
    period: "05/2023",
    updatedAt: "12/2026",
    featured: true,
    stack: [
      "TypeScript",
      "Next.js 16",
      "React 19",
      "Recharts",
      "Material UI",
      "OpenTelemetry",
      "Vitest",
      "Playwright",
      "Bluelytics API",
    ],
    deployUrl: "https://dollar-blue.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/dollar-blue",
    imageUrl: "https://i.postimg.cc/DzTdXWzv/dollar.webp",
  },
  {
    slug: "rick-and-morty",
    title: "Rick & Morty",
    period: "01/2024",
    featured: false,
    stack: ["React", "Vite", "GraphQL", "Apollo"],
    deployUrl: "https://rick-morty-jonnykims-projects.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/rick-morty",
    imageUrl: "https://i.postimg.cc/4d1YkQ2d/Screenshot-2024-04-12-215246.png",
  },
  {
    slug: "quiz",
    title: "Quiz",
    period: "05/2023",
    featured: false,
    stack: ["Next.js", "Tailwind CSS", "Open Trivia Database API"],
    deployUrl: "https://quiz-jonnykim.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/quiz/tree/main/quiz-app",
    imageUrl: "https://i.postimg.cc/65h0cLNq/quiz.webp",
  },
  {
    slug: "devs-learning",
    title: "Devs Learning",
    period: "02/2023 - 03/2023",
    featured: false,
    stack: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "React",
      "Redux Toolkit",
      "Material UI",
      "PostgreSQL",
      "Sequelize",
      "Firebase",
      "MercadoPago",
    ],
    deployUrl: "https://devs-learning-5hal.vercel.app/",
    repoUrl: "https://github.com/Jonatan-R-Villalva/Devs-Learning",
    imageUrl: "https://i.postimg.cc/Px8XnqmD/devs.webp",
  },
  {
    slug: "pokedex",
    title: "Pokedex",
    period: "01/2023 - 02/2023",
    featured: false,
    stack: [
      "PostgreSQL",
      "Sequelize",
      "Node.js",
      "Express.js",
      "React",
      "Redux",
    ],
    deployUrl: "https://pi-pokemon-jonnykim.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/PI_Pokemon",
    imageUrl: "https://i.postimg.cc/dtZ8NRkQ/pokemon.webp",
  },
];

export function getFeaturedProject(): Project {
  const featured = PROJECTS.find((project) => project.featured);
  if (!featured) {
    throw new Error("No featured project configured");
  }
  return featured;
}

export function getPreviousProjects(): readonly Project[] {
  return PROJECTS.filter((project) => !project.featured);
}

export function getProjectBySlug(slug: ProjectSlug): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
