import type { Department, PrismaClient, User } from "@prisma/client";
import { UserRole, UserStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

// ─────────────────────────────────────────────────────────────
// Creates one representative user for every non-admin role so
// all permission levels can be tested immediately after seeding.
// Default password:  Password@123  (development only)
// ─────────────────────────────────────────────────────────────

const SALT_ROUNDS = 12;

interface RoleUserDef {
  employeeCode: string;
  firstName:    string;
  lastName:     string;
  email:        string;
  designation:  string;
  role:         UserRole;
  deptCode:     string;
}

const ROLE_USERS: RoleUserDef[] = [
  {
    employeeCode: "EMP-0002",
    firstName:    "Priya",
    lastName:     "Finance",
    email:        "finance.manager@timeflowpro.com",
    designation:  "Finance Manager",
    role:         UserRole.FINANCE_MANAGER,
    deptCode:     "FIN",
  },
  {
    employeeCode: "EMP-0003",
    firstName:    "Rahul",
    lastName:     "Projects",
    email:        "project.manager@timeflowpro.com",
    designation:  "Project Manager",
    role:         UserRole.PROJECT_MANAGER,
    deptCode:     "ENG",
  },
  {
    employeeCode: "EMP-0004",
    firstName:    "Ananya",
    lastName:     "Lead",
    email:        "team.lead@timeflowpro.com",
    designation:  "Team Lead",
    role:         UserRole.TEAM_LEAD,
    deptCode:     "ENG",
  },
  {
    employeeCode: "EMP-0005",
    firstName:    "Kiran",
    lastName:     "Dev",
    email:        "employee@timeflowpro.com",
    designation:  "Software Engineer",
    role:         UserRole.EMPLOYEE,
    deptCode:     "ENG",
  },
];

export async function seedRoleUsers(
  prisma: PrismaClient,
  depts: Department[],
): Promise<User[]> {
  const defaultHash = await bcrypt.hash("Password@123", SALT_ROUNDS);
  const created: User[] = [];

  for (const def of ROLE_USERS) {
    const dept = depts.find((d) => d.code === def.deptCode);

    const user = await prisma.user.upsert({
      where:  { email: def.email },
      update: {},
      create: {
        employeeCode: def.employeeCode,
        firstName:    def.firstName,
        lastName:     def.lastName,
        email:        def.email,
        passwordHash: defaultHash,
        designation:  def.designation,
        role:         def.role,
        status:       UserStatus.ACTIVE,
        departmentId: dept?.id,
      },
    });

    created.push(user);
    console.log(
      `    → ${user.firstName} ${user.lastName}  <${user.email}>  [${user.role}]`,
    );
  }

  return created;
}
