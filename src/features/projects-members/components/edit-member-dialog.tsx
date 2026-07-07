"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { ProjectMember } from "../types/member.type";

import MemberForm from "./member-form";

import { useUpdateAllocation } from "../hooks/use-update-allocation";

interface Props {
  member: ProjectMember | null;

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function EditMemberDialog({
  member,
  open,
  onOpenChange,
}: Props) {
  const mutation = useUpdateAllocation();

  if (!member) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Allocation</DialogTitle>
        </DialogHeader>

        <MemberForm
          defaultValues={{
            userId: member.user.id,
            allocationPercentage: member.allocationPercentage ?? 100,
          }}
          disableUser
          onSubmit={async (values) => {
            await mutation.mutateAsync({
              projectId: member.projectId,
              memberId: member.id,
              allocationPercentage: values.allocationPercentage,
            });

            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
