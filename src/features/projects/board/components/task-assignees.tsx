"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  assignee: {
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  } | null;
}

export function TaskAssignees({ assignee }: Props) {
  if (!assignee) {
    return <span className="text-xs text-muted-foreground">Unassigned</span>;
  }

  return (
    <Avatar className="h-8 w-8">
      <AvatarImage src={assignee.avatarUrl ?? ""} />

      <AvatarFallback>
        {assignee.firstName[0]}
        {assignee.lastName[0]}
      </AvatarFallback>
    </Avatar>
  );
}
