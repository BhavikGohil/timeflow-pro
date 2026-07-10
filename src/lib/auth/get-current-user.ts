// import { UserRole } from "@prisma/client";

// export async function getCurrentUser() {
//   return {
//     id: "cmqjhmqew0005lgj7fblt3poa",
//     role: UserRole.ADMIN,
//   };
// }

import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);

  console.log("SESSION:", session);

  if (!session?.user) {
    return null;
  }

  return {
    id: session.user.id,
    role: session.user.role,
  };
}