export const PROJECT_SLUGS = [
  "dollar-blue",
  "rick-and-morty",
  "devs-learning",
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
  imageWidth: number;
  imageHeight: number;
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
      "PPR",
      "Recharts",
      "Material UI",
      "OpenTelemetry",
      "Dynamic OG",
      "Vitest",
      "Playwright",
      "CI",
    ],
    deployUrl: "https://dollar-blue.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/dollar-blue",
    imageUrl: "/images/dollar-blue.png",
    imageWidth: 1008,
    imageHeight: 640,
  },
  {
    slug: "rick-and-morty",
    title: "Rick & Morty",
    period: "01/2024",
    featured: false,
    stack: ["React", "Vite", "GraphQL", "Apollo"],
    deployUrl: "https://rick-morty-jonnykims-projects.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/rick-morty",
    imageUrl: "/images/rick-and-morty.png",
    imageWidth: 1280,
    imageHeight: 638,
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
      "Material UI",
      "PostgreSQL",
      "Sequelize",
      "MercadoPago",
    ],
    deployUrl: "https://devs-learning-5hal.vercel.app/",
    repoUrl: "https://github.com/Jonatan-R-Villalva/Devs-Learning",
    imageUrl: "/images/devs-learning.webp",
    imageWidth: 1280,
    imageHeight: 693,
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
