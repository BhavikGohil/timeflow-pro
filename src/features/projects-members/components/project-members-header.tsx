"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  totalMembers: number;

  onAddMember: () => void;
}

export default function ProjectMembersHeader({
  totalMembers,
  onAddMember,
}: Props) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold">
          Project Members
        </h2>

        <p className="text-sm text-muted-foreground">
          {totalMembers} member{totalMembers !== 1 ? "s" : ""} assigned to this
          project.
        </p>
      </div>

      <Button onClick={onAddMember}>
        <Plus className="mr-2 h-4 w-4" />
        Add Member
      </Button>
    </div>
  );
}