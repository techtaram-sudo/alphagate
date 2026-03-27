import {
  BarChart3,
  Blocks,
  BookOpen,
  Brain,
  Code2,
  FileText,
  Globe,
  Laptop,
  Layers,
  Megaphone,
  Rocket,
  Search,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Blocks,
  Megaphone,
  Search,
  TrendingUp,
  Code2,
  Smartphone,
  Brain,
  FileText,
  Layers,
  Globe,
  BarChart3,
  Laptop,
  BookOpen,
  Rocket,
};

export function IconByName({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name];

  if (!Icon) return null;

  return <Icon className={className} />;
}
