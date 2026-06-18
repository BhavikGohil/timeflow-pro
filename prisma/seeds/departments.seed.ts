import type { PrismaClient } from "@prisma/client";

// ─────────────────────────────────────────────────────────────
// Five core departments seeded on every fresh install.
// Uses upsert on the unique `code` field so re-runs are safe.
// ─────────────────────────────────────────────────────────────

const DEPARTMENTS = [
  {
    code: "ENG",
    name: "Engineering",
    description: "Product engineering and platform development",
  },
  {
    code: "QA",
    name: "QA",
    description: "Quality assurance, testing, and release validation",
  },
  {
    code: "DSN",
    name: "Design",
    description: "UX research, UI design, and brand",
  },
  {
    code: "HR",
    name: "HR",
    description: "Human resources, talent acquisition, and people ops",
  },
  {
    code: "FIN",
    name: "Finance",
    description: "Finance, billing, budgets, and accounting",
  },
] as const;

export async function seedDepartments(prisma: PrismaClient) {
  const created = [];

  for (const dept of DEPARTMENTS) {
    const d = await prisma.department.upsert({
      where:  { code: dept.code },
      update: {},
      create: dept,
    });
    created.push(d);
    console.log(`    → ${d.name}  [${d.code}]`);
  }

  return created;
}
