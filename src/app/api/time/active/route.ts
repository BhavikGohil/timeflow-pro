import { apiSuccess, apiError } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getActiveTimer } from "@/server/services/time/get-active-timer";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const timer = await getActiveTimer(currentUser.id);

    return apiSuccess(timer);
  } catch (error) {
    console.error(error);

    return apiError("Failed to load active timer");
  }
}
