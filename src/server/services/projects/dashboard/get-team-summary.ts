import { UserRole } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { TeamSummaryResponse } from "@/features/dashboard-projects/schemas/team-summary.schema";


export async function getTeamSummary(): Promise<TeamSummaryResponse> {
  const [
    totalMembers,
    totalProjectManagers,
    totalTeamLeads,
    totalEmployees,
    users,
  ] = await Promise.all([
    prisma.user.count({
      where: {
        deletedAt: null,
      },
    }),

    prisma.user.count({
      where: {
        deletedAt: null,
        role: UserRole.PROJECT_MANAGER,
      },
    }),

    prisma.user.count({
      where: {
        deletedAt: null,
        role: UserRole.TEAM_LEAD,
      },
    }),

    prisma.user.count({
      where: {
        deletedAt: null,
        role: UserRole.EMPLOYEE,
      },
    }),

    prisma.user.findMany({
      where: {
        deletedAt: null,
      },

      include: {
        assignedTasks: {
          where: {
            deletedAt: null,
          },
        },

        projectMemberships: true,
      },
    }),
  ]);

  return {
    summary: {
      totalMembers,

      totalProjectManagers,

      totalTeamLeads,

      totalEmployees,

      roleDistribution: [
        {
          role: "Project Managers",
          count: totalProjectManagers,
        },
        {
          role: "Team Leads",
          count: totalTeamLeads,
        },
        {
          role: "Employees",
          count: totalEmployees,
        },
      ],

      workload: users.map((user) => ({
        userId: user.id,

        name: `${user.firstName} ${user.lastName}`,

        avatarUrl: user.avatarUrl,

        assignedTasks: user.assignedTasks.length,

        completedTasks: user.assignedTasks.filter(
          (task) => task.status === "COMPLETED",
        ).length,

        activeProjects: user.projectMemberships.length,
      })),
    },
  };
}
