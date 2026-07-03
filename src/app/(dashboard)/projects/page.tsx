"use client";

import { useState } from "react";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ProjectTable } from "@/features/projects/components/project-table";

import CreateProjectDialog from "@/features/projects/components/create-project-dialog";

export default function ProjectsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>

          <p className="text-muted-foreground">Manage company projects.</p>
        </div>

        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Project
        </Button>
      </div>

      <ProjectTable />

      <CreateProjectDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
