import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";

import { UserFormValues } from "@/features/users/schemas/user.schema";

const SALT_ROUNDS = 12;

export async function createUser(
  data: UserFormValues,
) {
  const temporaryPassword =
    "Welcome@123";

  return prisma.user.create({
    data: {
      employeeCode:
        data.employeeCode,

      firstName:
        data.firstName,

      lastName:
        data.lastName,

      email:
        data.email,

      designation:
        data.designation,

      role:
        data.role,

      status:
        data.status,

      passwordHash:
        await bcrypt.hash(
          temporaryPassword,
          SALT_ROUNDS,
        ),

      departmentId:
        data.departmentId,
    },
  });
}