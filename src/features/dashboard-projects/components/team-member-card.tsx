import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Card, CardContent } from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import type { TeamWorkloadSummary } from "../types/team-summary.type";

interface Props {
  member: TeamWorkloadSummary;
}

export function TeamMemberCard({ member }: Props) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src={member.avatarUrl ?? ""} />

            <AvatarFallback>
              {member.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div>
            <h4 className="font-medium">{member.name}</h4>

            <p className="text-sm text-muted-foreground">
              {member.activeProjects} Active Projects
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Badge variant="secondary">{member.assignedTasks} Tasks</Badge>

          <Badge>{member.completedTasks} Done</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
