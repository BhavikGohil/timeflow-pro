import { headers } from "next/headers";

export interface UserAgentInfo {
  browser: string | null;
  device: string | null;
}

export async function getUserAgent(): Promise<UserAgentInfo> {
  const headerStore = await headers();

  const ua = headerStore.get("user-agent") ?? "";

  let browser = "Unknown";

  if (ua.includes("Edg")) {
    browser = "Edge";
  } else if (ua.includes("Chrome")) {
    browser = "Chrome";
  } else if (ua.includes("Firefox")) {
    browser = "Firefox";
  } else if (ua.includes("Safari")) {
    browser = "Safari";
  }

  let device = "Desktop";

  if (/mobile/i.test(ua)) {
    device = "Mobile";
  } else if (/tablet|ipad/i.test(ua)) {
    device = "Tablet";
  }

  return {
    browser,
    device,
  };
}
