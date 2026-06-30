"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { User } from "../types/user.type";

import UserProfileForm from "./user-profile-form";

interface Props {
  open: boolean;
  onOpenChange: (
    open: boolean,
  ) => void;

  user: User;
}

export default function UserProfileEditDialog({
  open,
  onOpenChange,
  user,
}: Props) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Edit Profile
          </DialogTitle>

          <DialogDescription>
            Update profile
            information and
            avatar.
          </DialogDescription>
        </DialogHeader>

        <UserProfileForm
          user={user}
          onSuccess={() =>
            onOpenChange(false)
          }
        />
      </DialogContent>
    </Dialog>
  );
}