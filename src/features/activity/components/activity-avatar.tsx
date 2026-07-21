"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  user?: {
    name?: string | null;
    avatarUrl?: string | null;
  } | null;
}

export function ActivityAvatar({ user }: Props) {
  const initials =
    user?.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "U";

  return (
    <Avatar className="mt-1 h-10 w-10">
      <AvatarImage src={user?.avatarUrl ?? ""} />

      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
