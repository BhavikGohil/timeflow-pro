"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import MemberForm from "./member-form";

import { useAddMember } from "../hooks/use-add-member";

interface Props {
  projectId: string;

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function AddMemberDialog({
  projectId,
  open,
  onOpenChange,
}: Props) {
  const mutation = useAddMember();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Project Member</DialogTitle>
        </DialogHeader>

        <MemberForm
          onSubmit={async (values) => {
            await mutation.mutateAsync({
              projectId,
              data: values,
            });

            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
