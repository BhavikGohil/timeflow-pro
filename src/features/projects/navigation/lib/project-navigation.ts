import { Activity, BarChart3, LayoutDashboard, Clock3 } from "lucide-react";

import type { ProjectNavItem } from "../types/project-nav.type";

export const projectNavigation: ProjectNavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard/projects",
    icon: LayoutDashboard,
  },
  {
    title: "Activity",
    href: "/dashboard/projects/activity",
    icon: Activity,
  },
  {
    title: "Analytics",
    href: "/dashboard/projects/analytics",
    icon: BarChart3,
  },
  {
    title: "Timeline",
    href: "/dashboard/projects/timeline",
    icon: Clock3,
  },
];
