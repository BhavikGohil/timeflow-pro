"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import ProjectForm from "./project-form";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateProjectDialog({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>

          <DialogDescription>Create a new project.</DialogDescription>
        </DialogHeader>

        <ProjectForm onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
