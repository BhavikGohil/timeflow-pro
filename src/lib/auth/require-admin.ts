import { apiError } from "@/lib/api-response";
import { getCurrentUser } from "./get-current-user";

export async function requireAdmin() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      error: apiError("Unauthorized", 401),
    };
  }

  if (currentUser.role !== "ADMIN") {
    return {
      error: apiError("Forbidden", 403),
    };
  }

  return {
    currentUser,
  };
}
