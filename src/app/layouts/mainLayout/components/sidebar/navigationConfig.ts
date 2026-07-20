import type { ComponentType } from "react";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  Kanban,
  CalendarRange,
  ListTodo,
  Calendar,
  FileText,
  LineChart,
  Users,
  BookOpen,
  Settings as SettingsIcon,
  History,
} from "lucide-react";
import type { ActiveView } from "@app/layouts/mainLayout/types";

export type NavSection = "planning" | "reports";

export interface NavItemConfig {
  id: string;
  view: ActiveView;
  /** Key into the `t` translation object */
  translationKey: string;
  Icon: ComponentType<{ size?: number }>;
  section: NavSection;
  path: string;
}

// Adding/removing/reordering a nav link is now a one-line data change
// instead of copy-pasting a whole <SidebarLink> block.
export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: "sidebar-nav-dashboard",
    view: "dashboard",
    translationKey: "dashboard",
    Icon: LayoutDashboard,
    section: "planning",
    path: "",
  },
  {
    id: "sidebar-nav-board",
    view: "board",
    translationKey: "kanbanBoard",
    Icon: Kanban,
    section: "planning",
    path: "",
  },
  {
    id: "sidebar-nav-sprints",
    view: "sprints",
    translationKey: "sprints",
    Icon: CalendarRange,
    section: "planning",
    path: "",
  },
  {
    id: "sidebar-nav-backlog",
    view: "backlog",
    translationKey: "backlog",
    Icon: ListTodo,
    section: "planning",
    path: "",
  },
  {
    id: "sidebar-nav-timeline",
    view: "timeline",
    translationKey: "timeline",
    Icon: Calendar,
    section: "planning",
    path: "",
  },
  {
    id: "sidebar-nav-list",
    view: "list",
    translationKey: "list",
    Icon: FileText,
    section: "planning",
    path: "",
  },
  {
    id: "sidebar-nav-projects",
    view: "dashboard",
    translationKey: "projects",
    Icon: BriefcaseBusiness,
    section: "planning",
    path: "/projects/all",
  },
  {
    id: "sidebar-nav-analytics",
    view: "analytics",
    translationKey: "analytics",
    Icon: LineChart,
    section: "reports",
    path: "",
  },
  {
    id: "sidebar-nav-activity",
    view: "activity",
    translationKey: "activity",
    Icon: History,
    section: "reports",
    path: "",
  },
  {
    id: "sidebar-nav-teams",
    view: "teams",
    translationKey: "teams",
    Icon: Users,
    section: "reports",
    path: "",
  },
  {
    id: "sidebar-nav-wiki",
    view: "wiki",
    translationKey: "wiki",
    Icon: BookOpen,
    section: "reports",
    path: "",
  },
  {
    id: "sidebar-nav-settings",
    view: "settings",
    translationKey: "settings",
    Icon: SettingsIcon,
    section: "reports",
    path: "",
  },
];

export const NAV_SECTION_LABEL_KEY: Record<NavSection, string> = {
  planning: "planningSection",
  reports: "reportsSection",
};
