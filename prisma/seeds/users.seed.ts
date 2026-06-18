import type { Department, PrismaClient } from "@prisma/client";
import { UserRole, UserStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

// ─────────────────────────────────────────────────────────────
// Creates the single ADMIN superuser.
// Default password:  Admin@123  (change immediately in production)
// ─────────────────────────────────────────────────────────────

const SALT_ROUNDS = 12;

export async function seedAdminUser(
  prisma: PrismaClient,
  depts: Department[],
) {
  const engDept = depts.find((d) => d.code === "ENG");

  const admin = await prisma.user.upsert({
    where:  { email: "admin@timeflowpro.com" },
    update: {},
    create: {
      employeeCode: "EMP-0001",
      firstName:    "System",
      lastName:     "Admin",
      email:        "admin@timeflowpro.com",
      passwordHash: await bcrypt.hash("Admin@123", SALT_ROUNDS),
      designation:  "System Administrator",
      role:         UserRole.ADMIN,
      status:       UserStatus.ACTIVE,
      departmentId: engDept?.id,
    },
  });

  console.log(
    `    → ${admin.firstName} ${admin.lastName}  <${admin.email}>  [${admin.role}]`,
  );

  return admin;
}
