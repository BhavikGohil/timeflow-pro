import { UserRole } from "@prisma/client";

import {
  LayoutDashboard,
  Users,
  Building2,
  FolderKanban,
  CheckSquare,
  Clock,
  FileBarChart,
  Receipt,
  Settings,
} from "lucide-react";

import { NavigationGroup } from "@/types/navigation";

export const navigation: NavigationGroup[] = [
  {
    title: "Dashboard",

    icon: LayoutDashboard,

    children: [
      {
        title: "Overview",

        href: "/dashboard",

        icon: LayoutDashboard,

        allowedRoles: Object.values(UserRole),
      },

      {
        title: "Projects",

        href: "/dashboard/projects",

        icon: FolderKanban,

        allowedRoles: [
          UserRole.ADMIN,
          UserRole.PROJECT_MANAGER,
          UserRole.TEAM_LEAD,
        ],
      },
    ],
  },

  {
    title: "Administration",

    children: [
      {
        title: "Users",

        href: "/users",

        icon: Users,

        allowedRoles: [
          UserRole.ADMIN,
          UserRole.FINANCE_MANAGER,
          UserRole.PROJECT_MANAGER,
          UserRole.TEAM_LEAD,
        ],
      },

      {
        title: "Departments",

        href: "/departments",

        icon: Building2,

        allowedRoles: [UserRole.ADMIN],
      },
    ],
  },

  {
    title: "CRM",

    children: [
      {
        title: "Clients",

        href: "/clients",

        icon: FolderKanban,

        allowedRoles: [
          UserRole.ADMIN,
          UserRole.PROJECT_MANAGER,
          UserRole.TEAM_LEAD,
          UserRole.EMPLOYEE,
        ],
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

        allowedRoles: [
          UserRole.ADMIN,
          UserRole.PROJECT_MANAGER,
          UserRole.TEAM_LEAD,
          UserRole.EMPLOYEE,
        ],
      },

      {
        title: "Tasks",

        href: "/tasks",

        icon: CheckSquare,

        allowedRoles: [
          UserRole.ADMIN,
          UserRole.PROJECT_MANAGER,
          UserRole.TEAM_LEAD,
          UserRole.EMPLOYEE,
        ],
      },
    ],
  },

  {
    title: "Operations",

    children: [
      {
        title: "Time Tracking",

        href: "/time",

        icon: Clock,

        allowedRoles: Object.values(UserRole),
      },

      {
        title: "Timesheets",

        href: "/timesheets",

        icon: Clock,

        allowedRoles: Object.values(UserRole),
      },

      {
        title: "Approvals",

        href: "/time/approvals",

        icon: CheckSquare,

        allowedRoles: [
          UserRole.ADMIN,
          UserRole.PROJECT_MANAGER,
          UserRole.TEAM_LEAD,
        ],
      },

      {
        title: "Reports",

        href: "/reports",

        icon: FileBarChart,

        allowedRoles: [
          UserRole.ADMIN,
          UserRole.FINANCE_MANAGER,
          UserRole.PROJECT_MANAGER,
          UserRole.TEAM_LEAD,
        ],
      },

      {
        title: "Billing",

        href: "/billing",

        icon: Receipt,

        allowedRoles: [UserRole.ADMIN, UserRole.FINANCE_MANAGER],
      },
    ],
  },

  {
    title: "Settings",

    href: "/settings",

    icon: Settings,

    allowedRoles: [UserRole.ADMIN],
  },
];
