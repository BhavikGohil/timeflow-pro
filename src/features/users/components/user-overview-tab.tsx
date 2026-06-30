"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { User } from "../types/user.type";

interface Summary {
  projects: number;
  tasks: number;
  completedTasks: number;
}

interface Props {
  user: User;
  summary: Summary;
}
export default function UserOverviewTab({ user, summary }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Information</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-4 md:grid-cols-2">
        <Info label="Employee Code" value={user.employeeCode} />

        <Info label="Department" value={user.department?.name ?? "-"} />

        <Info label="Designation" value={user.designation ?? "-"} />

        <Info label="Role" value={user.role} />

        <Info label="Projects" value={String(summary.projects)} />

        <Info label="Assigned Tasks" value={String(summary.tasks)} />

        <Info label="Completed Tasks" value={String(summary.completedTasks)} />
      </CardContent>
    </Card>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>

      <p className="font-medium">{value}</p>
    </div>
  );
}
