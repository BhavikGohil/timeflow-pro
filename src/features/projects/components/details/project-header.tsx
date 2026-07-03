"use client";

import { Badge } from "@/components/ui/badge";

import type { Project } from "../../types/project.type";

interface Props {
  project: Project;
}

export default function ProjectHeader({
  project,
}: Props) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-3xl font-bold">
          {project.name}
        </h1>

        <p className="text-muted-foreground mt-1">
          {project.projectCode}
        </p>
      </div>

      <Badge>
        {project.status.replace("_", " ")}
      </Badge>
    </div>
  );
}