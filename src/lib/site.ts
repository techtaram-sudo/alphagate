import { Blocks, Brain, Code2, FileText, Megaphone, Search, Smartphone, TrendingUp, type LucideIcon } from "lucide-react";

export const siteConfig = {
  name: "AlphaGate",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://alphagate.in",
  email: "info@alphagate.in",
  phone: "+91 9521389201",
  offices: [
    {
      label: "India HQ",
      city: "Udaipur, Rajasthan",
      address:
        "113, Chandra Plaza, Mewar Circle Shobhagpura, Udaipur, Rajasthan 313001",
    },
    {
      label: "USA Office",
      city: "Hoboken, New Jersey",
      address: "56 Newark St, Hoboken, New Jersey 07030, US",
    },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/alphagate",
    twitter: "https://twitter.com/AlphaGateIn",
    github: "https://github.com/alphagate",
  },
} as const;

export type NavChild = {
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
};

export type NavLink = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const serviceNavigation: NavChild[] = [
  {
    label: "Blockchain Development",
    href: "/services/blockchain-development",
    icon: Blocks,
    description: "DeFi systems, smart contracts, token architecture, and launch support.",
  },
  {
    label: "Web3 Marketing",
    href: "/services/web3-marketing",
    icon: Megaphone,
    description: "Community, campaign, and launch growth programs for crypto products.",
  },
  {
    label: "SEO Services",
    href: "/services/seo",
    icon: Search,
    description: "Technical SEO, content systems, and AI-aware search visibility.",
  },
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
    icon: TrendingUp,
    description: "Paid, lifecycle, funnel, and reporting systems for sustainable growth.",
  },
  {
    label: "Web Development",
    href: "/services/web-development",
    icon: Code2,
    description: "Fast, scalable websites and product-ready web applications.",
  },
  {
    label: "Mobile App Dev",
    href: "/services/mobile-app-development",
    icon: Smartphone,
    description: "Cross-platform and native mobile delivery from strategy to release.",
  },
  {
    label: "AI & ML Development",
    href: "/services/ai-ml-development",
    icon: Brain,
    description: "AI copilots, workflows, automations, and model-backed product systems.",
  },
  {
    label: "Whitepaper Writing",
    href: "/services/whitepaper-writing",
    icon: FileText,
    description: "Whitepapers, litepapers, decks, and technical storytelling assets.",
  },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", children: serviceNavigation },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const homeFallbackStats = [
  { value: 50, suffix: "+", label: "Projects delivered" },
  { value: 8, suffix: "+", label: "Core service lines" },
  { value: 15, suffix: "+", label: "Countries supported" },
  { value: 24, suffix: "/7", label: "Delivery responsiveness" },
];

export function getSettingValue(
  values: Record<string, string | undefined>,
  key: string,
  fallback = "",
) {
  return values[key] || fallback;
}

export function stripHtml(value: string | null | undefined) {
  if (!value) {
    return "";
  }

  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
