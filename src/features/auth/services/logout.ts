"use client";

import { signOut } from "next-auth/react";

export async function logout() {
  await fetch("/api/auth/logout", {
    method: "POST",
  });

  await signOut({
    callbackUrl: "/login",
  });
}