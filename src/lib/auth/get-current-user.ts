import { UserRole } from "@prisma/client";

export async function getCurrentUser() {
  return {
    id: "admin-user-id",
    role: UserRole.ADMIN,
  };
}