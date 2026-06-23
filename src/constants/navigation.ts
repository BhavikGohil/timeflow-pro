import {
  LayoutDashboard,
  Users,
  Building2,
  FolderKanban,
  ClipboardList,
  Clock3,
  CheckSquare,
  BarChart3,
  Settings,
} from "lucide-react";

import { NavigationItem } from "@/types/navigation";

export const navigation: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    title: "Management",

    children: [
      {
        title: "Users",
        href: "/users",
        icon: Users,
      },
      {
        title: "Departments",
        href: "/departments",
        icon: Building2,
      },
      {
        title: "Clients",
        href: "/clients",
        icon: Building2,
      },
    ],
  },

  {
    title: "Projects",

    children: [
      {
        title: "Projects",
        href: "/projects",
        icon: FolderKanban,
      },
      {
        title: "Tasks",
        href: "/tasks",
        icon: ClipboardList,
      },
    ],
  },

  {
    title: "Timesheets",

    children: [
      {
        title: "Timesheets",
        href: "/timesheets",
        icon: Clock3,
      },
      {
        title: "Approvals",
        href: "/approvals",
        icon: CheckSquare,
      },
    ],
  },

  {
    title: "Reports",

    children: [
      {
        title: "Reports",
        href: "/reports",
        icon: BarChart3,
      },
    ],
  },

  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];