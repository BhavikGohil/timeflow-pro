"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";

import { useProject } from "../hooks/use-project";

interface Props {
  projectId: string;

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function ViewProjectDialog({
  projectId,
  open,
  onOpenChange,
}: Props) {
  const { data: project, isLoading } = useProject(projectId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Project Details</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <p>Loading...</p>
        ) : project ? (
          <div className="space-y-4">
            <div>
              <strong>Project Code</strong>

              <p>{project.projectCode}</p>
            </div>

            <div>
              <strong>Name</strong>

              <p>{project.name}</p>
            </div>

            <div>
              <strong>Client</strong>

              <p>{project.client?.name ?? "-"}</p>
            </div>

            <div>
              <strong>Status</strong>

              <div className="mt-1">
                <Badge>{project.status}</Badge>
              </div>
            </div>

            <div>
              <strong>Estimated Hours</strong>

              <p>{project.estimatedHours ?? "-"}</p>
            </div>

            <div>
              <strong>Budget</strong>

              <p>{project.budget ?? "-"}</p>
            </div>

            <div>
              <strong>Billable</strong>

              <p>{project.isBillable ? "Yes" : "No"}</p>
            </div>

            <div>
              <strong>Description</strong>

              <p>{project.description || "-"}</p>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
