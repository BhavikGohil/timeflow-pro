"use client";

import { useSession } from "next-auth/react";
import type { UserRole } from "@prisma/client";

export function useCurrentUser() {
  const { data: session, status } = useSession();

  return {
    user: session?.user ?? null,
    id: session?.user?.id ?? null,
   role: (session?.user?.role as UserRole | null) ?? null,
    employeeCode: session?.user?.employeeCode ?? null,
    firstName: session?.user?.firstName ?? null,
    lastName: session?.user?.lastName ?? null,
    avatarUrl: session?.user?.avatarUrl ?? null,
    loading: status === "loading",
    authenticated: status === "authenticated",
  };
}