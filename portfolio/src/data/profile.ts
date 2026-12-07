import type { Lang } from "@/lib/preferences";

export type ContactChannelId = "linkedin" | "github" | "whatsapp" | "email";

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  href: string;
  external: boolean;
}

export const SKILL_CATEGORY_IDS = [
  "frontend",
  "backend",
  "mobile",
  "dataTesting",
] as const;

export type SkillCategoryId = (typeof SKILL_CATEGORY_IDS)[number];

export interface SkillGroup {
  id: SkillCategoryId;
  skills: readonly string[];
}

export const MILESTONE_IDS = [
  "edtech-fullstack",
  "systems-analysis",
  "henry-bootcamp",
  "ecommerce-economics",
] as const;

export type MilestoneId = (typeof MILESTONE_IDS)[number];
export type MilestoneKind = "experience" | "education";

export interface MilestoneMeta {
  id: MilestoneId;
  kind: MilestoneKind;
  tags: readonly string[];
}

export const HERO_CONTACT_IDS: readonly ContactChannelId[] = [
  "github",
  "linkedin",
  "email",
];

export interface Profile {
  name: string;
  location: string;
  avatarUrl: string;
  cvUrl: Record<Lang, string>;
  skillGroups: readonly SkillGroup[];
  technicalSkills: readonly string[];
  milestones: readonly MilestoneMeta[];
  contacts: readonly ContactChannel[];
}

const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "frontend",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Redux",
      "Vue",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    skills: ["Node.js", "Express.js", "GraphQL", "Python"],
  },
  {
    id: "mobile",
    skills: ["React Native"],
  },
  {
    id: "dataTesting",
    skills: ["PostgreSQL", "Sequelize", "Vitest", "Playwright"],
  },
];

const MILESTONES: readonly MilestoneMeta[] = [
  {
    id: "edtech-fullstack",
    kind: "experience",
    tags: ["React", "Node.js", "GraphQL", "React Native"],
  },
  {
    id: "systems-analysis",
    kind: "education",
    tags: [],
  },
  {
    id: "henry-bootcamp",
    kind: "education",
    tags: ["JavaScript", "React", "Node.js", "PostgreSQL"],
  },
  {
    id: "ecommerce-economics",
    kind: "experience",
    tags: [],
  },
];

export const PROFILE: Profile = {
  name: "Jonathan Kim",
  location: "Posadas, Misiones, Argentina",
  avatarUrl: "/images/profile.jpg",
  cvUrl: {
    es: "https://drive.google.com/file/d/1yQyp-fHjKJSGt6QrYtERDz6HOYCBu5oa/view",
    en: "https://drive.google.com/file/d/1xcha0U4QZyzAgTMpXHeB8jlUM0KZVk2j/view",
  },
  skillGroups: SKILL_GROUPS,
  technicalSkills: SKILL_GROUPS.flatMap((group) => group.skills),
  milestones: MILESTONES,
  contacts: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jonathan-kim-bk/",
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/JONNYKIMBK",
      external: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/5493751595671",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:jonnykimbk@gmail.com",
      external: false,
    },
  ],
};

export function getHeroContacts(): readonly ContactChannel[] {
  return HERO_CONTACT_IDS.map((id) => {
    const channel = PROFILE.contacts.find((item) => item.id === id);
    if (!channel) {
      throw new Error(`Missing hero contact channel: ${id}`);
    }
    return channel;
  });
}

export function getContactEmail(): string {
  const emailChannel = PROFILE.contacts.find((item) => item.id === "email");
  if (!emailChannel || !emailChannel.href.startsWith("mailto:")) {
    throw new Error("Missing email contact channel");
  }
  return emailChannel.href.slice("mailto:".length);
}
