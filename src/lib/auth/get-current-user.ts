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