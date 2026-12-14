import {
  Atom,
  BookOpen,
  Cake,
  CalendarDays,
  Clock,
  Dna,
  Gift,
  GraduationCap,
  Lightbulb,
  Rocket,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { FactIcon } from "@data/impact";
import type { RecapUnit } from "./recaps";

// All icons come from Lucide: https://lucide.dev/icons

/** The icon and colors for each subject. */
export const subjects: Record<
  RecapUnit,
  { icon: LucideIcon; tint: string; tile: "sky" | "orange" | "navy" }
> = {
  physics: { icon: Rocket, tint: "bg-sky-tint", tile: "sky" },
  chemistry: { icon: Atom, tint: "bg-orange-tint", tile: "orange" },
  biology: { icon: Dna, tint: "bg-navy-tint", tile: "navy" },
  general: { icon: Lightbulb, tint: "bg-sky-tint", tile: "sky" },
};

/** Icons for the fact cards in data/impact.ts. */
export const factIcons: Record<FactIcon, LucideIcon> = {
  ages: Cake,
  calendar: CalendarDays,
  free: Gift,
  teacher: GraduationCap,
  students: Users,
  classes: BookOpen,
  time: Clock,
};
