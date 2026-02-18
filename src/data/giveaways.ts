// Giveaway content dataset
//
// IMPORTANT: Keep this file limited to legitimate, legal educational content.
// Avoid sharing content that enables wrongdoing (e.g., card/BIN generation, credential theft, bypasses).

export interface InfoItem {
  label: string;
  value: string;
  copyable?: boolean;
}

export interface GiveawayItem {
  id: string;
  title: string;
  description: string;
  content: string;
  date: string;
  type: "offer" | "bin";
  icon:
    | "canva"
    | "adobe"
    | "fubo"
    | "bin"
    | "gift"
    | "disney"
    | "proxy"
    | "edu"
    | "netflix"
    | "telegram";
  color: string;
  badge?: string;
  steps?: string[];
  info?: InfoItem[];
  link?: string;
  sites?: { name: string; url: string }[];
  warning?: string;
}

export const giveaways: GiveawayItem[] = [
  // Agrega tus propios items aquí
];
