import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedClients() {
  await prisma.client.createMany({
    skipDuplicates: true,
    data: [
      {
        name: "Acme Technologies",
        contactPerson: "John Smith",
        email: "john@acme.com",
        phone: "+1 555-1001",
      },
      {
        name: "Globex Corporation",
        contactPerson: "Sarah Johnson",
        email: "sarah@globex.com",
        phone: "+1 555-1002",
      },
      {
        name: "Innotech Solutions",
        contactPerson: "David Brown",
        email: "david@innotech.com",
        phone: "+1 555-1003",
      },
      {
        name: "Future Vision Ltd",
        contactPerson: "Emma Wilson",
        email: "emma@futurevision.com",
        phone: "+1 555-1004",
      },
      {
        name: "Blue Ocean Software",
        contactPerson: "Michael Scott",
        email: "michael@blueocean.com",
        phone: "+1 555-1005",
      },
    ],
  });

  console.log("✓ Clients seeded");
}