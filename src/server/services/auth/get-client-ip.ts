import { headers } from "next/headers";

export async function getClientIp() {
  const headerStore = await headers();

  const forwarded = headerStore.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  return (
    headerStore.get("x-real-ip") ??
    null
  );
}