"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import UserForm from "./user-form";
import { useUser } from "../hooks/use-user";

interface UserEditDialogProps {
  id?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UserEditDialog({
  id,
  open,
  onOpenChange,
}: UserEditDialogProps) {
  const { data } = useUser(id);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Edit User
          </DialogTitle>
        </DialogHeader>

        {data && (
          <UserForm
            defaultValues={{
              employeeCode: data.employeeCode,
              firstName: data.firstName,
              lastName: data.lastName,
              email: data.email,
              designation: data.designation ?? "",
              departmentId: data.departmentId ?? "",
              role: data.role,
              status: data.status,
            }}
            onSuccess={() =>
              onOpenChange(false)
            }
          />
        )}
      </DialogContent>
    </Dialog>
  );
}