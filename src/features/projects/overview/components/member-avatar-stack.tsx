"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Member {
  id: string;
  name: string;
  avatar?: string | null;
}

interface Props {
  members: Member[];
}

export function MemberAvatarStack({ members }: Props) {
  return (
    <div className="flex -space-x-3">
      {members.slice(0, 5).map((member) => (
        <Avatar key={member.id} className="border-2 bg-background">
          <AvatarImage src={member.avatar ?? ""} />

          <AvatarFallback>
            {member.name
              .split(" ")
              .map((x) => x[0])
              .join("")
              .slice(0, 2)}
          </AvatarFallback>
        </Avatar>
      ))}

      {members.length > 5 && (
        <Avatar className="border-2 bg-background">
          <AvatarFallback>+{members.length - 5}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
