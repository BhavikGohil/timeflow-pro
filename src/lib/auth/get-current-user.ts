import { UserRole } from "@prisma/client";

export async function getCurrentUser() {
  return {
    id: "cmqjhmqew0005lgj7fblt3poa",
    role: UserRole.ADMIN,
  };
}