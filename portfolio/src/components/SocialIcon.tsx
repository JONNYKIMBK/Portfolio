import { Mail, MessageCircle } from "lucide-react";
import type { ContactChannelId } from "@/data/profile";

interface SocialIconProps {
  id: ContactChannelId;
  className?: string;
}

export function SocialIcon({ id, className = "h-4 w-4" }: SocialIconProps) {
  switch (id) {
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
          className={className}
        >
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.38 6.84 9.74.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
          className={className}
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10.17H5.67V18h2.67v-7.83ZM7 5.88a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1ZM18.33 13.52c0-2.55-1.36-3.74-3.18-3.74-1.46 0-2.12.8-2.49 1.37v-1.17H10c.03.75 0 7.83 0 7.83h2.66v-4.37c0-.23.02-.47.09-.64.19-.47.62-.95 1.35-.95.95 0 1.33.72 1.33 1.78V18h2.9v-4.48Z" />
        </svg>
      );
    case "whatsapp":
      return <MessageCircle className={className} aria-hidden="true" />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
  }
}
