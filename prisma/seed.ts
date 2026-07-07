/**
 * TimeFlow Pro – Seed Entry Point
 *
 * Run:
 * npx prisma db seed
 */

import "dotenv/config";

import {
  PrismaClient,
  ProjectStatus,
  TaskPriority,
  TaskStatus,
} from "@prisma/client";

import { PrismaPg } from "@prisma/adapter-pg";

import { seedDepartments } from "./seeds/departments.seed";
import { seedAdminUser } from "./seeds/users.seed";
import { seedRoleUsers } from "./seeds/roles.seed";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

async function main() {
  console.log("\n🌱 Seeding TimeFlow Pro...\n");

  // ============================================================
  // Departments
  // ============================================================

  console.log("📁 Departments");

  const departments = await seedDepartments(prisma);

  // ============================================================
  // Admin User
  // ============================================================

  console.log("\n👤 Admin User");

  const admin = await seedAdminUser(prisma, departments);

  // ============================================================
  // Role Users
  // ============================================================

  console.log("\n👥 Sample Users");

  const [financeMgr, projectMgr, teamLead, employee] = await seedRoleUsers(
    prisma,
    departments,
  );

  // ============================================================
  // Client
  // ============================================================

  console.log("\n🏢 Sample Client");

  let client = await prisma.client.findFirst({
    where: {
      name: "Acme Corporation",
      deletedAt: null,
    },
  });

  if (!client) {
    client = await prisma.client.create({
      data: {
        name: "Acme Corporation",
        contactPerson: "David Acme",
        email: "david@acmecorp.com",
        phone: "+1-555-000-0001",
        createdBy: admin.id,
      },
    });
  }

  console.log(`   ✔ ${client.name}`);

  // ============================================================
  // Project
  // ============================================================

  console.log("\n📂 Sample Project");

  const project = await prisma.project.upsert({
    where: {
      projectCode: "PRJ-001",
    },
    update: {},
    create: {
      projectCode: "PRJ-001",
      name: "CRM Portal",
      description:
        "Customer relationship management portal with lead tracking, pipeline management, activities and reports.",

      clientId: client.id,

      estimatedHours: 320,

      budget: 45000,

      isBillable: true,

      status: ProjectStatus.ACTIVE,

      createdBy: admin.id,
    },
  });

  console.log(`   ✔ ${project.projectCode} - ${project.name}`);

  // ============================================================
  // Project Members
  // ============================================================

  console.log("\n👥 Project Members");

  const memberDefs = [
    {
      userId: admin.id,
      allocationPercentage: 20,
    },
    {
      userId: financeMgr.id,
      allocationPercentage: 20,
    },
    {
      userId: projectMgr.id,
      allocationPercentage: 100,
    },
    {
      userId: teamLead.id,
      allocationPercentage: 80,
    },
    {
      userId: employee.id,
      allocationPercentage: 100,
    },
  ];

  for (const member of memberDefs) {
    await prisma.projectMember.upsert({
      where: {
        projectId_userId: {
          projectId: project.id,
          userId: member.userId,
        },
      },
      update: {
        allocationPercentage: member.allocationPercentage,
      },
      create: {
        projectId: project.id,
        userId: member.userId,
        allocationPercentage: member.allocationPercentage,
        createdBy: admin.id,
      },
    });

    const user = [admin, financeMgr, projectMgr, teamLead, employee].find(
      (u) => u.id === member.userId,
    );

    console.log(
      `   ✔ ${user?.firstName} ${user?.lastName} (${member.allocationPercentage}%)`,
    );
  }

  // ============================================================
  // Tasks
  // ============================================================

  console.log("\n✅ Sample Tasks");

  const existingTaskCount = await prisma.task.count({
    where: {
      projectId: project.id,
      deletedAt: null,
    },
  });

  if (existingTaskCount === 0) {
    const now = new Date();

    const taskDefs = [
      {
        displayOrder: 1,
        name: "Project setup and architecture review",
        description:
          "Initialize the project structure, configure development environment, and review overall application architecture.",
        priority: TaskPriority.HIGH,
        status: TaskStatus.COMPLETED,
        progress: 100,
        estimatedHours: 8,
        actualHours: 7,
        startDate: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 30),
        dueDate: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 28),
        completedAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 28),
        assignedToId: teamLead.id,
        createdById: projectMgr.id,
      },
      {
        displayOrder: 2,
        name: "Design database schema",
        description:
          "Design normalized database schema and prepare Prisma models.",
        priority: TaskPriority.HIGH,
        status: TaskStatus.COMPLETED,
        progress: 100,
        estimatedHours: 16,
        actualHours: 15,
        startDate: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 27),
        dueDate: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 24),
        completedAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 24),
        assignedToId: teamLead.id,
        createdById: projectMgr.id,
      },
      {
        displayOrder: 3,
        name: "Implement Authentication & RBAC",
        description:
          "Implement NextAuth authentication with role-based authorization.",
        priority: TaskPriority.HIGH,
        status: TaskStatus.IN_PROGRESS,
        progress: 65,
        estimatedHours: 24,
        actualHours: 14,
        startDate: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 10),
        dueDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 4),
        assignedToId: employee.id,
        createdById: teamLead.id,
      },
      {
        displayOrder: 4,
        name: "Lead Management Module",
        description: "Develop lead CRUD, search, filters and assignment.",
        priority: TaskPriority.MEDIUM,
        status: TaskStatus.TODO,
        progress: 0,
        estimatedHours: 40,
        startDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 2),
        dueDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 14),
        assignedToId: employee.id,
        createdById: projectMgr.id,
      },
      {
        displayOrder: 5,
        name: "Pipeline / Kanban Board",
        description: "Implement drag-and-drop Kanban board for opportunities.",
        priority: TaskPriority.MEDIUM,
        status: TaskStatus.TODO,
        progress: 0,
        estimatedHours: 32,
        startDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 6),
        dueDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 18),
        assignedToId: employee.id,
        createdById: projectMgr.id,
      },
      {
        displayOrder: 6,
        name: "Activity Timeline & Notifications",
        description: "Create audit timeline and in-app notification system.",
        priority: TaskPriority.MEDIUM,
        status: TaskStatus.IN_REVIEW,
        progress: 90,
        estimatedHours: 24,
        actualHours: 22,
        startDate: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 6),
        dueDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 2),
        assignedToId: teamLead.id,
        createdById: projectMgr.id,
      },
      {
        displayOrder: 7,
        name: "Reporting Dashboard",
        description: "Build charts and KPI dashboard for management.",
        priority: TaskPriority.LOW,
        status: TaskStatus.BLOCKED,
        progress: 25,
        estimatedHours: 48,
        actualHours: 8,
        startDate: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 3),
        dueDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 10),
        assignedToId: teamLead.id,
        createdById: projectMgr.id,
      },
      {
        displayOrder: 8,
        name: "API Documentation",
        description: "Write Swagger/OpenAPI documentation for all APIs.",
        priority: TaskPriority.LOW,
        status: TaskStatus.TODO,
        progress: 0,
        estimatedHours: 12,
        startDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 8),
        dueDate: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 20),
        assignedToId: teamLead.id,
        createdById: admin.id,
      },
    ];

    for (const task of taskDefs) {
      await prisma.task.create({
        data: {
          projectId: project.id,
          ...task,
        },
      });

      console.log(`   ✔ [${task.status.padEnd(12)}] ${task.name}`);
    }
  } else {
    console.log(`   Skipped (${existingTaskCount} tasks already exist)`);
  } // ===========================================================
  // Summary
  // ============================================================

  const [userCount, clientCount, projectCount, memberCount, taskCount] =
    await Promise.all([
      prisma.user.count({
        where: {
          deletedAt: null,
        },
      }),

      prisma.client.count({
        where: {
          deletedAt: null,
        },
      }),

      prisma.project.count({
        where: {
          deletedAt: null,
        },
      }),

      prisma.projectMember.count(),

      prisma.task.count({
        where: {
          deletedAt: null,
        },
      }),
    ]);

  console.log("\n────────────────────────────────────");
  console.log("🎉 Seed completed successfully!");
  console.log("────────────────────────────────────");

  console.log(`📁 Departments : ${departments.length}`);
  console.log(`👤 Users       : ${userCount}`);
  console.log(`🏢 Clients     : ${clientCount}`);
  console.log(`📂 Projects    : ${projectCount}`);
  console.log(`👥 Members     : ${memberCount}`);
  console.log(`✅ Tasks       : ${taskCount}`);

  console.log("────────────────────────────────────");

  console.log("\n🔐 Development Credentials");
  console.log("------------------------------------");

  console.log("Admin           : admin@timeflowpro.com / Admin@123");

  console.log(
    "Project Manager : project.manager@timeflowpro.com / Password@123",
  );

  console.log("Team Lead       : team.lead@timeflowpro.com / Password@123");

  console.log("Employee        : employee@timeflowpro.com / Password@123");

  console.log("------------------------------------\n");
}

// ============================================================
// Execute Seeder
// ============================================================

main()
  .catch((error) => {
    console.error("\n❌ Seed failed:");
    console.error(error);

    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
