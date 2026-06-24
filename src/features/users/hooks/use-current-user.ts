import { UserRole } from "@prisma/client";

export function useCurrentUser() {
  return {
    id: "admin-user-id",
    role: UserRole.ADMIN,
    name: "Admin User",
  };
}