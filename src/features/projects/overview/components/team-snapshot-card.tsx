"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Member {
  id: string;
  name: string;
  avatar?: string | null;
}

interface TeamSnapshotCardProps {
  members: Member[];
}

export function TeamSnapshotCard({ members }: TeamSnapshotCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {members.map((member) => (
          <div key={member.id} className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={member.avatar ?? ""} />

              <AvatarFallback>
                {member.name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>

            <span>{member.name}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}