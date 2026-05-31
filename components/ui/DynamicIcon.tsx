import {
  Layers,
  Code2,
  Network,
  Globe,
  BookOpen,
  Cpu,
  Database,
  Terminal,
  GitBranch,
  Palette,
  BarChart,
  Puzzle,
  Braces,
  Workflow,
  Server,
  Shield,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  Code2,
  Network,
  Globe,
  BookOpen,
  Cpu,
  Database,
  Terminal,
  GitBranch,
  Palette,
  BarChart,
  Puzzle,
  Braces,
  Workflow,
  Server,
  Shield,
};

interface DynamicIconProps {
  name: string;
  className?: string;
}

export default function DynamicIcon({ name, className }: DynamicIconProps) {
  const Icon = iconMap[name] ?? BookOpen;
  return <Icon className={className} />;
}
