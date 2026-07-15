"use client";

import { Badge } from "@/components/ui/badge";

import type { ProjectOverviewResponse } from "../types/project-overview";

interface OverviewHeaderProps {
  project: ProjectOverviewResponse;
}

export function OverviewHeader({ project }: OverviewHeaderProps) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{project.name}</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Project workspace overview
          </p>
        </div>

        <Badge variant="secondary">{project.status.replace("_", " ")}</Badge>
      </div>
    </div>
  );
}
