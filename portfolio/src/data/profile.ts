import type { Lang } from "@/lib/preferences";

export type ContactChannelId = "linkedin" | "github" | "whatsapp" | "email";

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  href: string;
  external: boolean;
}

export const SKILL_CATEGORY_IDS = [
  "frontendMobile",
  "backend",
  "dataTesting",
  "cloudAi",
] as const;

export type SkillCategoryId = (typeof SKILL_CATEGORY_IDS)[number];

export interface SkillGroup {
  id: SkillCategoryId;
  skills: readonly string[];
}

export const MILESTONE_IDS = [
  "kimche",
  "idoogroup",
  "henry-bootcamp",
  "ipesmi",
  "electro-misiones",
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
  currentCompany: string;
  avatarUrl: string;
  cvUrl: Record<Lang, string>;
  skillGroups: readonly SkillGroup[];
  technicalSkills: readonly string[];
  milestones: readonly MilestoneMeta[];
  contacts: readonly ContactChannel[];
}

const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "frontendMobile",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Apollo Client",
      "Material UI",
      "Recharts",
    ],
  },
  {
    id: "backend",
    skills: ["Node.js", "GraphQL", "Express.js", "Python", "Django"],
  },
  {
    id: "dataTesting",
    skills: [
      "PostgreSQL",
      "Sequelize",
      "MongoDB",
      "Playwright",
      "Vitest",
      "OpenTelemetry",
    ],
  },
  {
    id: "cloudAi",
    skills: ["AWS", "Docker", "Git", "GitHub Actions", "Claude"],
  },
];

const MILESTONES: readonly MilestoneMeta[] = [
  {
    id: "kimche",
    kind: "experience",
    tags: [
      "TypeScript",
      "React",
      "React Native",
      "Node.js",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Docker",
    ],
  },
  {
    id: "idoogroup",
    kind: "experience",
    tags: ["JavaScript", "TypeScript", "React", "Node.js"],
  },
  {
    id: "henry-bootcamp",
    kind: "education",
    tags: ["JavaScript", "TypeScript", "React", "Node.js", "PostgreSQL"],
  },
  {
    id: "ipesmi",
    kind: "education",
    tags: [],
  },
  {
    id: "electro-misiones",
    kind: "experience",
    tags: [],
  },
];

export const PROFILE: Profile = {
  name: "Jonathan Kim",
  location: "Posadas, Misiones, Argentina",
  currentCompany: "Kimche",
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
