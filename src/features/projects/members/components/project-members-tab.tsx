"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { useMembers } from "../hooks/use-members";

import MembersTable from "./members-table";
import AddMemberDialog from "./add-member-dialog";

interface Props {
  projectId: string;
}

export default function ProjectMembersTab({ projectId }: Props) {
  const [open, setOpen] = useState(false);

  const { data, isLoading } = useMembers(projectId);

  if (isLoading) {
    return <p>Loading members...</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>Add Member</Button>
      </div>

      <MembersTable members={data?.items ?? []} />

      <AddMemberDialog
        projectId={projectId}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
