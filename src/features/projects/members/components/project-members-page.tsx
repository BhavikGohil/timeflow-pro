"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { useMembers } from "../hooks/use-members";

import MembersTable from "./members-table";
import AddMemberDialog from "./add-member-dialog";
import ProjectMembersHeader from "./project-members-header";

interface Props {
  projectId: string;
}

export default function ProjectMembersPage({
  projectId,
}: Props) {
  const [openAddDialog, setOpenAddDialog] = useState(false);

  const {
    data,
    isLoading,
    isError,
  } = useMembers(projectId);

  const members = data?.items ?? [];

  if (isLoading) {
    return (
      <div className="py-10 text-center text-muted-foreground">
        Loading project members...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center text-destructive">
        Failed to load project members.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProjectMembersHeader
        totalMembers={members.length}
        onAddMember={() => setOpenAddDialog(true)}
      />

      {members.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <h3 className="text-lg font-medium">
            No members assigned
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Assign team members to start working on this project.
          </p>

          <Button
            className="mt-6"
            onClick={() => setOpenAddDialog(true)}
          >
            Add First Member
          </Button>
        </div>
      ) : (
        <MembersTable members={members} />
      )}

      <AddMemberDialog
        projectId={projectId}
        open={openAddDialog}
        onOpenChange={setOpenAddDialog}
      />
    </div>
  );
}