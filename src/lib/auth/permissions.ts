import { UserRole } from "@prisma/client";

const { ADMIN, FINANCE_MANAGER, PROJECT_MANAGER, TEAM_LEAD, EMPLOYEE } = UserRole;

// ── Users & Departments ────────────────────────────────────────────
export const canManageUsers       = (role: UserRole) => role === ADMIN;
export const canManageDepartments = (role: UserRole) => role === ADMIN;

// ── Projects ───────────────────────────────────────────────────────
export const canManageProjects = (role: UserRole) =>
  ([ADMIN, PROJECT_MANAGER] as UserRole[]).includes(role);

export const canViewProjects = (role: UserRole) =>
  ([ADMIN, PROJECT_MANAGER, TEAM_LEAD, EMPLOYEE] as UserRole[]).includes(role);

// ── Tasks ──────────────────────────────────────────────────────────
export const canManageTasks = (role: UserRole) =>
  ([ADMIN, PROJECT_MANAGER, TEAM_LEAD] as UserRole[]).includes(role);

export const canViewTasks = (role: UserRole) =>
  ([ADMIN, PROJECT_MANAGER, TEAM_LEAD, EMPLOYEE] as UserRole[]).includes(role);

// ── Timesheets ─────────────────────────────────────────────────────
export const canApproveTimesheets = (role: UserRole) =>
  ([ADMIN, PROJECT_MANAGER, TEAM_LEAD] as UserRole[]).includes(role);

export const canViewAllTimesheets = (role: UserRole) =>
  ([ADMIN, FINANCE_MANAGER, PROJECT_MANAGER] as UserRole[]).includes(role);

export const canViewTeamTimesheets = (role: UserRole) =>
  ([ADMIN, FINANCE_MANAGER, PROJECT_MANAGER, TEAM_LEAD] as UserRole[]).includes(role);

// ── Reports ────────────────────────────────────────────────────────
export const canViewAllReports    = (role: UserRole) => role === ADMIN;
export const canViewFinanceReports = (role: UserRole) =>
  ([ADMIN, FINANCE_MANAGER] as UserRole[]).includes(role);
export const canViewTeamReports   = (role: UserRole) =>
  ([ADMIN, FINANCE_MANAGER, PROJECT_MANAGER, TEAM_LEAD] as UserRole[]).includes(role);

// ── Billing ────────────────────────────────────────────────────────
export const canViewBilling = (role: UserRole) =>
  ([UserRole.ADMIN, UserRole.FINANCE_MANAGER] as UserRole[]).includes(role);
export const canManageBilling = (role: UserRole) =>
  ([UserRole.ADMIN, UserRole.FINANCE_MANAGER] as UserRole[]).includes(role);

// ── Approvals ──────────────────────────────────────────────────────
export const canManageApprovals = (role: UserRole) =>
  ([ADMIN, PROJECT_MANAGER, TEAM_LEAD] as UserRole[]).includes(role);

// ── Settings & Admin ───────────────────────────────────────────────
export const canAccessSettings = (role: UserRole) => role === ADMIN;
export const canViewAuditLog   = (role: UserRole) => role === ADMIN;

// ── Generic helper ─────────────────────────────────────────────────
export const hasRole = (role: UserRole, allowed: UserRole[]) =>
  allowed.includes(role);
