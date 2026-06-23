"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import UserForm from "./user-form";

export default function UserFormDialog({
  open,

  onOpenChange,
}: {
  open: boolean;

  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create User</DialogTitle>
        </DialogHeader>

        <UserForm onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
    