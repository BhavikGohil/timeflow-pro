"use client";

import type { Project } from "../../types/project.type";

interface Props {
  project: Project;
}

export default function ProjectOverview({
  project,
}: Props) {
  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-5 text-lg font-semibold">
        Overview
      </h2>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-muted-foreground">
            Project Name
          </p>

          <p>{project.name}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            Project Code
          </p>

          <p>{project.projectCode}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            Estimated Hours
          </p>

          <p>
            {project.estimatedHours ?? "-"}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            Budget
          </p>

          <p>
            {project.budget ?? "-"}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            Billable
          </p>

          <p>
            {project.isBillable
              ? "Yes"
              : "No"}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            Status
          </p>

          <p>{project.status}</p>
        </div>

        <div className="col-span-2">
          <p className="text-sm text-muted-foreground">
            Description
          </p>

          <p>
            {project.description ||
              "No description"}
          </p>
        </div>
      </div>
    </div>
  );
}