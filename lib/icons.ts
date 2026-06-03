import {
  Layers,
  Network,
  Code2,
  Database,
  BookOpen,
  Cpu,
  Globe,
  Lock,
  Zap,
  BarChart2,
  GitBranch,
  Terminal,
  Server,
  LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Layers,
  Network,
  Code2,
  Database,
  BookOpen,
  Cpu,
  Globe,
  Lock,
  Zap,
  BarChart2,
  GitBranch,
  Terminal,
  Server,
};

export function resolveIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? BookOpen;
}
