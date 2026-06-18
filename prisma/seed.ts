/**
 * TimeFlow Pro – Seed Entry Point
 *
 * Run:  npx prisma db seed
 *
 * Seed order (respects FK constraints):
 *   1. Departments
 *   2. Admin user         (users.seed)
 *   3. Role sample users  (roles.seed)
 *   4. Sample client      (Acme Corporation)
 *   5. Sample project     (CRM Portal)
 *   6. Project members
 *   7. Sample tasks
 */

import "dotenv/config";
import { PrismaClient, ProjectStatus, TaskPriority, TaskStatus } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { seedDepartments } from "./seeds/departments.seed";
import { seedAdminUser }   from "./seeds/users.seed";
import { seedRoleUsers }   from "./seeds/roles.seed";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

// ─────────────────────────────────────────────────────────────

async function main() {
  console.log("\n🌱  Seeding TimeFlow Pro…\n");

  // ── 1. Departments ─────────────────────────────────────────
  console.log("📁  Departments:");
  const departments = await seedDepartments(prisma);

  // ── 2. Admin user ──────────────────────────────────────────
  console.log("\n👤  Admin user:");
  const admin = await seedAdminUser(prisma, departments);

  // ── 3. Role sample users ───────────────────────────────────
  console.log("\n👥  Role users:");
  const [financeMgr, projectMgr, teamLead, employee] =
    await seedRoleUsers(prisma, departments);

  // ── 4. Sample client ───────────────────────────────────────
  console.log("\n🏢  Sample client:");

  // Client has no natural unique key — guard with findFirst
  let client = await prisma.client.findFirst({
    where: { name: "Acme Corporation", deletedAt: null },
  });

  if (!client) {
    client = await prisma.client.create({
      data: {
        name:          "Acme Corporation",
        contactPerson: "David Acme",
        email:         "david@acmecorp.com",
        phone:         "+1-555-000-0001",
        createdBy:     admin.id,
      },
    });
  }

  console.log(`    → ${client.name}  <${client.email ?? "—"}>`);

  // ── 5. Sample project ──────────────────────────────────────
  console.log("\n📂  Sample project:");

  const project = await prisma.project.upsert({
    where:  { projectCode: "PRJ-001" },
    update: {},
    create: {
      projectCode:    "PRJ-001",
      name:           "CRM Portal",
      description:
        "Customer relationship management portal with lead tracking, " +
        "pipeline management, activity timeline, and reporting.",
      clientId:       client.id,
      estimatedHours: 320,
      budget:         45_000,
      isBillable:     true,
      status:         ProjectStatus.ACTIVE,
      createdBy:      admin.id,
    },
  });

  console.log(`    → ${project.name}  [${project.projectCode}]  ${project.status}`);

  // ── 6. Project members ─────────────────────────────────────
  console.log("\n👥  Project members:");

  const memberDefs = [
    { userId: admin.id,       allocationPercentage: 20  },
    { userId: financeMgr.id,  allocationPercentage: 20  }, // budget oversight
    { userId: projectMgr.id,  allocationPercentage: 100 },
    { userId: teamLead.id,    allocationPercentage: 80  },
    { userId: employee.id,    allocationPercentage: 100 },
  ];

  for (const m of memberDefs) {
    await prisma.projectMember.upsert({
      where:  { projectId_userId: { projectId: project.id, userId: m.userId } },
      update: { allocationPercentage: m.allocationPercentage },
      create: { projectId: project.id, ...m, createdBy: admin.id },
    });
    const user = [admin, financeMgr, projectMgr, teamLead, employee].find(
      (u) => u.id === m.userId,
    );
    console.log(
      `    → ${user?.firstName} ${user?.lastName}  (${m.allocationPercentage}%)`,
    );
  }

  // ── 7. Sample tasks ────────────────────────────────────────
  console.log("\n✅  Sample tasks:");

  // Only seed tasks once per project
  const existingCount = await prisma.task.count({
    where: { projectId: project.id, deletedAt: null },
  });

  if (existingCount === 0) {
    const taskDefs = [
      {
        name:           "Project setup and architecture review",
        priority:       TaskPriority.HIGH,
        status:         TaskStatus.DONE,
        estimatedHours: 8,
        assignedToId:   teamLead.id,
        createdById:    projectMgr.id,
      },
      {
        name:           "Design and review database schema",
        priority:       TaskPriority.HIGH,
        status:         TaskStatus.DONE,
        estimatedHours: 16,
        assignedToId:   teamLead.id,
        createdById:    projectMgr.id,
      },
      {
        name:           "Implement user authentication and RBAC",
        priority:       TaskPriority.HIGH,
        status:         TaskStatus.IN_PROGRESS,
        estimatedHours: 24,
        assignedToId:   employee.id,
        createdById:    teamLead.id,
      },
      {
        name:           "Build lead management module",
        priority:       TaskPriority.MEDIUM,
        status:         TaskStatus.TODO,
        estimatedHours: 40,
        assignedToId:   employee.id,
        createdById:    projectMgr.id,
      },
      {
        name:           "Build pipeline / kanban board",
        priority:       TaskPriority.MEDIUM,
        status:         TaskStatus.TODO,
        estimatedHours: 32,
        assignedToId:   employee.id,
        createdById:    projectMgr.id,
      },
      {
        name:           "Activity timeline and notifications",
        priority:       TaskPriority.MEDIUM,
        status:         TaskStatus.TODO,
        estimatedHours: 24,
        assignedToId:   teamLead.id,
        createdById:    projectMgr.id,
      },
      {
        name:           "Reporting and analytics dashboard",
        priority:       TaskPriority.LOW,
        status:         TaskStatus.TODO,
        estimatedHours: 48,
        assignedToId:   teamLead.id,
        createdById:    projectMgr.id,
      },
      {
        name:           "Write API documentation (Swagger / OpenAPI)",
        priority:       TaskPriority.LOW,
        status:         TaskStatus.TODO,
        estimatedHours: 12,
        assignedToId:   teamLead.id,
        createdById:    admin.id,
      },
    ];

    for (const t of taskDefs) {
      await prisma.task.create({ data: { projectId: project.id, ...t } });
      console.log(`    → [${t.status.padEnd(11)}]  ${t.name}`);
    }
  } else {
    console.log(`    (skipped — ${existingCount} tasks already exist)`);
  }

  // ── Summary ────────────────────────────────────────────────
  const [userCount, taskCount] = await Promise.all([
    prisma.user.count({ where: { deletedAt: null } }),
    prisma.task.count({ where: { deletedAt: null } }),
  ]);

  console.log("\n─────────────────────────────────────────");
  console.log("🎉  Seed complete!");
  console.log("─────────────────────────────────────────");
  console.log(`  Departments  ${departments.length}`);
  console.log(`  Users        ${userCount}  (1 admin · 1 per role)`);
  console.log(`  Clients      1  (Acme Corporation)`);
  console.log(`  Projects     1  (CRM Portal)`);
  console.log(`  Tasks        ${taskCount}`);
  console.log("─────────────────────────────────────────");
  console.log("\n  Credentials (dev only):");
  console.log("  admin@timeflowpro.com        Admin@123");
  console.log("  project.manager@…            Password@123");
  console.log("  team.lead@…                  Password@123");
  console.log("  employee@…                   Password@123");
  console.log("─────────────────────────────────────────\n");
}

// ─────────────────────────────────────────────────────────────

main()
  .catch((e) => {
    console.error("\n❌  Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
