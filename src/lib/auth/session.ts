import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import type { UserRole } from "@prisma/client";
import { authOptions } from "@/auth";

/** Returns the session, or null if unauthenticated. */
export const getSession = () => getServerSession(authOptions);

/** Returns the session; redirects to /login if unauthenticated. */
export async function requireAuth() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

/** Returns the session; redirects to /forbidden if role is not in the allowed list. */
export async function requireRole(allowed: UserRole[]) {
  const session = await requireAuth();
  if (!allowed.includes(session.user.role)) redirect("/forbidden");
  return session;
}

/** Throws a 401 Response — use inside API route handlers. */
export function unauthorized(message = "Unauthorized") {
  return Response.json({ error: message }, { status: 401 });
}

/** Throws a 403 Response — use inside API route handlers. */
export function forbidden(message = "Forbidden") {
  return Response.json({ error: message }, { status: 403 });
}
