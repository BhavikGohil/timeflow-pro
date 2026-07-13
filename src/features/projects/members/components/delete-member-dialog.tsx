"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import type { ProjectMember } from "../types/member.type";

import { useRemoveMember } from "../hooks/use-remove-member";

interface Props {
  member: ProjectMember | null;

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function DeleteMemberDialog({
  member,
  open,
  onOpenChange,
}: Props) {
  const mutation = useRemoveMember();

  if (!member) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove Member?</AlertDialogTitle>

          <AlertDialogDescription>
            Are you sure you want to remove{" "}
            <strong>
              {member.user.firstName} {member.user.lastName}
            </strong>{" "}
            from this project?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction
            onClick={async () => {
              await mutation.mutateAsync({
                projectId: member.projectId,
                memberId: member.id,
              });

              onOpenChange(false);
            }}
          >
            Remove
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
