import { UserRole } from "@prisma/client";

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]:           "Administrator",
  [UserRole.FINANCE_MANAGER]: "Finance Manager",
  [UserRole.PROJECT_MANAGER]: "Project Manager",
  [UserRole.TEAM_LEAD]:       "Team Lead",
  [UserRole.EMPLOYEE]:        "Employee",
};

export const ROLE_BADGE_VARIANT: Record<UserRole, "default" | "secondary" | "destructive" | "outline"> = {
  [UserRole.ADMIN]:           "destructive",
  [UserRole.FINANCE_MANAGER]: "default",
  [UserRole.PROJECT_MANAGER]: "default",
  [UserRole.TEAM_LEAD]:       "secondary",
  [UserRole.EMPLOYEE]:        "outline",
};

// Ordered from most to least privileged
export const ROLE_HIERARCHY: UserRole[] = [
  UserRole.ADMIN,
  UserRole.FINANCE_MANAGER,
  UserRole.PROJECT_MANAGER,
  UserRole.TEAM_LEAD,
  UserRole.EMPLOYEE,
];

export type NavItem = {
  href:  string;
  label: string;
  roles: UserRole[];
};

export const NAV_ITEMS: NavItem[] = [
  {
    href:  "/dashboard",
    label: "Dashboard",
    roles: [UserRole.ADMIN, UserRole.FINANCE_MANAGER, UserRole.PROJECT_MANAGER, UserRole.TEAM_LEAD, UserRole.EMPLOYEE],
  },
  {
    href:  "/projects",
    label: "Projects",
    roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER, UserRole.TEAM_LEAD, UserRole.EMPLOYEE],
  },
  {
    href:  "/tasks",
    label: "Tasks",
    roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER, UserRole.TEAM_LEAD, UserRole.EMPLOYEE],
  },
  {
    href:  "/timesheets",
    label: "Timesheets",
    roles: [UserRole.ADMIN, UserRole.FINANCE_MANAGER, UserRole.PROJECT_MANAGER, UserRole.TEAM_LEAD, UserRole.EMPLOYEE],
  },
  {
    href:  "/reports",
    label: "Reports",
    roles: [UserRole.ADMIN, UserRole.FINANCE_MANAGER, UserRole.PROJECT_MANAGER, UserRole.TEAM_LEAD, UserRole.EMPLOYEE],
  },
  {
    href:  "/users",
    label: "Users",
    roles: [UserRole.ADMIN],
  },
  {
    href:  "/settings",
    label: "Settings",
    roles: [UserRole.ADMIN],
  },
];
