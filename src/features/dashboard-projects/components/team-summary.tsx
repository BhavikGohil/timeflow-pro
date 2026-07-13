"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";
import { useTeamSummary } from "../hooks/use-team-summary";
import { TeamMemberCard } from "./team-member-card";
import { DashboardCardHeader } from "./dashboard-card-header";

export function TeamSummary() {
  const { data, isLoading } = useTeamSummary();

  if (isLoading || !data) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-48 animate-pulse rounded bg-muted" />

        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-20 animate-pulse rounded-lg bg-muted" />
        ))}
      </div>
    );
  }

  return (
    <Card>
      <DashboardCardHeader
        title="Team Summary"
        description="Top contributors"
        icon={Users}
        href="/projects"
      />

      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-muted-foreground text-sm">Members</p>

              <h2 className="mt-2 text-3xl font-bold">{data.totalMembers}</h2>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-muted-foreground text-sm">Project Managers</p>

              <h2 className="mt-2 text-3xl font-bold">
                {data.totalProjectManagers}
              </h2>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-muted-foreground text-sm">Team Leads</p>

              <h2 className="mt-2 text-3xl font-bold">{data.totalTeamLeads}</h2>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-muted-foreground text-sm">Employees</p>

              <h2 className="mt-2 text-3xl font-bold">{data.totalEmployees}</h2>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-3">
          {data.workload.map((member) => (
            <TeamMemberCard key={member.userId} member={member} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
