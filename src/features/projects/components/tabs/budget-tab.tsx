"use client";

import type { Project } from "../../types/project.type";

interface Props {
  project: Project;
}

export default function BudgetTab({ project }: Props) {
  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-6 text-lg font-semibold">Budget Information</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="text-sm text-muted-foreground">Budget</p>

          <p className="text-xl font-semibold">
            ₹{(project.budget ?? 0).toLocaleString()}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Estimated Hours</p>

          <p className="text-xl font-semibold">{project.estimatedHours ?? 0}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Billable</p>

          <p className="text-xl font-semibold">
            {project.isBillable ? "Yes" : "No"}
          </p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Status</p>

          <p className="text-xl font-semibold">{project.status}</p>
        </div>
      </div>
    </div>
  );
}
