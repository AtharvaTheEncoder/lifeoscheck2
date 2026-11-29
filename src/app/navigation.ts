import {
  LayoutDashboard,
  NotebookPen,
  GraduationCap,
  Fingerprint,
  ListChecks,
  Compass,
  HeartPulse,
  Wallet,
  BookOpen,
  ChartNoAxesCombined,
  BookMarked,
  Archive,
  Settings,
  type LucideIcon,
} from "lucide-react";
export type Group =
  | "Workspace"
  | "Personal systems"
  | "Knowledge"
  | "Preferences";
export interface Section {
  path: string;
  title: string;
  group: Group;
  icon: LucideIcon;
  color: string;
  description: string;
}
function section(
  path: string,
  title: string,
  group: Group,
  icon: LucideIcon,
  color: string,
  description: string,
): Section {
  return { path, title, group, icon, color, description };
}
export const sections = [
  section(
    "/",
    "Dashboard",
    "Workspace",
    LayoutDashboard,
    "violet",
    "Your personal workspace at a glance.",
  ),
  section(
    "/daily-log",
    "Daily Log",
    "Workspace",
    NotebookPen,
    "violet",
    "Capture your day",
  ),
  section(
    "/tasks",
    "Tasks",
    "Workspace",
    ListChecks,
    "amber",
    "Organize your to-dos",
  ),
  section(
    "/planning",
    "Planning",
    "Workspace",
    Compass,
    "blue",
    "Map out your next steps",
  ),
  section(
    "/academic-os",
    "Academic OS",
    "Personal systems",
    GraduationCap,
    "blue",
    "Learning and coursework",
  ),
  section(
    "/habit-tracker",
    "Habit Tracker",
    "Personal systems",
    Fingerprint,
    "mint",
    "Build consistency",
  ),
  section(
    "/health-os",
    "Health OS",
    "Personal systems",
    HeartPulse,
    "rose",
    "Health and wellbeing",
  ),
  section(
    "/wealth-os",
    "Wealth OS",
    "Personal systems",
    Wallet,
    "mint",
    "Personal finances",
  ),
  section(
    "/journal",
    "Journal",
    "Knowledge",
    BookOpen,
    "rose",
    "Make space to reflect",
  ),
  section(
    "/life-analytics",
    "Life Analytics",
    "Knowledge",
    ChartNoAxesCombined,
    "blue",
    "Patterns and insights",
  ),
  section(
    "/rulebook",
    "Rulebook",
    "Knowledge",
    BookMarked,
    "amber",
    "Principles to live by",
  ),
  section(
    "/life-archive",
    "Life Archive",
    "Knowledge",
    Archive,
    "violet",
    "Memories and milestones",
  ),
  section(
    "/settings",
    "Settings",
    "Preferences",
    Settings,
    "violet",
    "Workspace preferences",
  ),
] as const;
export const groups: Group[] = ["Workspace", "Personal systems", "Knowledge"];
export const quickPaths = ["/tasks", "/habit-tracker", "/journal"];
