import { BookOpen, Brain, Coffee, Droplets, Dumbbell, Footprints, Moon, PenLine, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  BookOpen,
  Dumbbell,
  Footprints,
  Droplets,
  Moon,
  Brain,
  Coffee,
  PenLine,
};

type HabitIconProps = {
  name: string;
  className?: string;
};

export function HabitIcon({ name, className }: HabitIconProps) {
  const Icon = iconMap[name] ?? Sparkles;
  return <Icon className={className} />;
}
