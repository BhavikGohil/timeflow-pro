import { PrismaClient, ProjectStatus } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedProjects() {
  const clients = await prisma.client.findMany();

  if (!clients.length) return;

  await prisma.project.createMany({
    skipDuplicates: true,
    data: [
      {
        projectCode: "PRJ-001",
        name: "ERP System",
        clientId: clients[0].id,
        estimatedHours: 450,
        budget: 45000,
        isBillable: true,
        status: ProjectStatus.ACTIVE,
      },
      {
        projectCode: "PRJ-002",
        name: "CRM Portal",
        clientId: clients[1].id,
        estimatedHours: 300,
        budget: 30000,
        isBillable: true,
        status: ProjectStatus.ACTIVE,
      },
      {
        projectCode: "PRJ-003",
        name: "Inventory System",
        clientId: clients[2].id,
        estimatedHours: 250,
        budget: 22000,
        isBillable: true,
        status: ProjectStatus.ON_HOLD,
      },
      {
        projectCode: "PRJ-004",
        name: "HR Management",
        clientId: clients[3].id,
        estimatedHours: 180,
        budget: 15000,
        status: ProjectStatus.COMPLETED,
      },
    ],
  });

  console.log("✓ Projects seeded");
}