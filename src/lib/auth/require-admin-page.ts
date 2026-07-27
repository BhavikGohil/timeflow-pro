import { redirect } from "next/navigation";
import { getCurrentUser } from "./get-current-user";

export async function requireAdminPage() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/login");
  }

  if (currentUser.role !== "ADMIN") {
    redirect("/unauthorized");
  }

  return currentUser;
}
