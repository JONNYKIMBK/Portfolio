import type { Lang } from "@/lib/preferences";

export type ContactChannelId = "linkedin" | "github" | "whatsapp" | "email";

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  href: string;
  external: boolean;
}

export interface Profile {
  name: string;
  location: string;
  avatarUrl: string;
  cvUrl: Record<Lang, string>;
  technicalSkills: readonly string[];
  contacts: readonly ContactChannel[];
}

export const PROFILE: Profile = {
  name: "Jonathan Kim",
  location: "Posadas, Misiones, Argentina",
  avatarUrl: "https://i.postimg.cc/prRFT8Hn/Perfil.jpg",
  cvUrl: {
    es: "https://drive.google.com/file/d/1yQyp-fHjKJSGt6QrYtERDz6HOYCBu5oa/view",
    en: "https://drive.google.com/file/d/1xcha0U4QZyzAgTMpXHeB8jlUM0KZVk2j/view",
  },
  technicalSkills: [
    "JavaScript",
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "Express.js",
    "GraphQL",
    "PostgreSQL",
    "Tailwind CSS",
    "Redux",
    "Vue",
    "HTML5",
    "CSS3",
  ],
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
} as const;
