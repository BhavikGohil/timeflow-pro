"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useProject } from "../hooks/use-project";
import ProjectForm from "./project-form";

interface Props {
  projectId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditProjectDialog({
  projectId,
  open,
  onOpenChange,
}: Props) {
  const { data: project, isLoading } = useProject(projectId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Project</DialogTitle>

          <DialogDescription>Update project information.</DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <p>Loading...</p>
        ) : project ? (
          <ProjectForm
            projectId={project.id}
            defaultValues={{
              projectCode: project.projectCode,

              name: project.name,

              description: project.description ?? "",

              clientId: project.clientId ?? "",

              estimatedHours: project.estimatedHours ?? undefined,

              budget: project.budget ?? undefined,

              isBillable: project.isBillable,

              status: project.status,
            }}
            onSuccess={() => onOpenChange(false)}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
