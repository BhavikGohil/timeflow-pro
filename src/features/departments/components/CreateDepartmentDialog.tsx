"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import DepartmentForm from "./department-form";



interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DepartmentCreateDialog({
  open,
  onOpenChange,
}: Props) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Create Department
          </DialogTitle>

          <DialogDescription>
            Add a new department to the organization.
          </DialogDescription>
        </DialogHeader>

        <DepartmentForm
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}