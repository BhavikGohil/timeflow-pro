"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import UserResetPasswordForm from "./user-reset-password-form";

interface Props {
  open: boolean;

  onOpenChange: (open: boolean) => void;

  userId: string;
}

export default function UserResetPasswordDialog({
  open,
  onOpenChange,
  userId,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reset Password</DialogTitle>

          <DialogDescription>
            Set a new password for this user.
          </DialogDescription>
        </DialogHeader>

        <UserResetPasswordForm
          userId={userId}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
