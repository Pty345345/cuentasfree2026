import type { LucideIcon } from "lucide-react";
import { Heart, Users, MessageCircle, Repeat, Eye, Play, Bookmark } from "lucide-react";
import { InstagramShareIcon, LiveViewersIcon } from "@/components/icons/InstagramIcons";

export type ServiceLinkType = "profile" | "post" | "reel" | "story";

export type ServiceTier = {
  amount: number;
  price: number;
  badge?: "bestSeller" | "popular";
};

export type ServiceItem = {
  id: string;
  // Note: service icons can be lucide icons or custom React components
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  titleKey: string;
  descKey: string;
  badge?: "bestSeller" | "popular" | "premium";
  linkType: ServiceLinkType;
  prices: ServiceTier[];
};

export const servicesData: ServiceItem[] = [
  {
    id: "followers",
    icon: Users,
    titleKey: "followers",
    descKey: "followersDesc",
    badge: "bestSeller",
    linkType: "profile",
    prices: [
      { amount: 100, price: 1 },
      { amount: 250, price: 2 },
      { amount: 500, price: 4, badge: "bestSeller" },
      { amount: 1000, price: 7 },
      { amount: 2500, price: 15, badge: "popular" },
      { amount: 5000, price: 28 },
      { amount: 10000, price: 50 },
    ],
  },
  {
    id: "likes",
    icon: Heart,
    titleKey: "likes",
    descKey: "likesDesc",
    badge: "bestSeller",
    linkType: "post",
    prices: [
      { amount: 100, price: 1 },
      { amount: 250, price: 2 },
      { amount: 500, price: 4, badge: "bestSeller" },
      { amount: 1000, price: 7 },
      { amount: 2500, price: 15, badge: "popular" },
      { amount: 5000, price: 25 },
      { amount: 10000, price: 45 },
    ],
  },
  {
    id: "comments",
    icon: MessageCircle,
    titleKey: "comments",
    descKey: "commentsDesc",
    badge: "premium",
    linkType: "post",
    prices: [
      { amount: 10, price: 3 },
      { amount: 25, price: 6 },
      { amount: 50, price: 10, badge: "bestSeller" },
      { amount: 100, price: 18 },
      { amount: 250, price: 40, badge: "popular" },
      { amount: 500, price: 75 },
    ],
  },
  {
    id: "reposts",
    icon: Repeat,
    titleKey: "reposts",
    descKey: "repostsDesc",
    badge: "bestSeller",
    linkType: "post",
    prices: [
      { amount: 100, price: 2 },
      { amount: 250, price: 4 },
      { amount: 500, price: 7, badge: "bestSeller" },
      { amount: 1000, price: 12 },
      { amount: 2500, price: 25, badge: "popular" },
      { amount: 5000, price: 45 },
    ],
  },
  {
    id: "shares",
    icon: InstagramShareIcon,
    titleKey: "shares",
    descKey: "sharesDesc",
    linkType: "post",
    prices: [
      { amount: 150, price: 1 },
      { amount: 300, price: 2 },
      { amount: 500, price: 3, badge: "bestSeller" },
      { amount: 1000, price: 5 },
      { amount: 2500, price: 10, badge: "popular" },
      { amount: 5000, price: 18 },
    ],
  },
  {
    id: "storyViews",
    icon: Eye,
    titleKey: "storyViews",
    descKey: "storyViewsDesc",
    linkType: "story",
    prices: [
      { amount: 500, price: 1 },
      { amount: 1000, price: 2 },
      { amount: 2500, price: 4, badge: "bestSeller" },
      { amount: 5000, price: 7 },
      { amount: 10000, price: 12, badge: "popular" },
      { amount: 25000, price: 25 },
    ],
  },
  {
    id: "storyLikes",
    icon: Heart,
    titleKey: "storyLikes",
    descKey: "storyLikesDesc",
    linkType: "story",
    prices: [
      { amount: 150, price: 1 },
      { amount: 300, price: 2 },
      { amount: 500, price: 3, badge: "bestSeller" },
      { amount: 1000, price: 5 },
      { amount: 2500, price: 10, badge: "popular" },
    ],
  },
  {
    id: "reelViews",
    icon: Play,
    titleKey: "reelViews",
    descKey: "reelViewsDesc",
    badge: "popular",
    linkType: "reel",
    prices: [
      { amount: 1000, price: 1 },
      { amount: 2500, price: 2 },
      { amount: 5000, price: 4, badge: "bestSeller" },
      { amount: 10000, price: 7 },
      { amount: 25000, price: 15, badge: "popular" },
      { amount: 50000, price: 25 },
    ],
  },
  {
    id: "saves",
    icon: Bookmark,
    titleKey: "saves",
    descKey: "savesDesc",
    linkType: "post",
    prices: [
      { amount: 150, price: 1 },
      { amount: 300, price: 2 },
      { amount: 500, price: 3, badge: "bestSeller" },
      { amount: 1000, price: 5 },
      { amount: 2500, price: 10, badge: "popular" },
    ],
  },
  {
    id: "liveViews",
    icon: LiveViewersIcon,
    titleKey: "liveViews",
    descKey: "liveViewsDesc",
    linkType: "profile",
    prices: [
      { amount: 100, price: 2 },
      { amount: 250, price: 4 },
      { amount: 500, price: 7, badge: "bestSeller" },
      { amount: 1000, price: 12, badge: "popular" },
    ],
  },
];
