"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useDepartment } from "../hooks/useDepartment";

import DepartmentForm from "./department-form";

interface Props {
  id?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DepartmentEditDialog({
  id,
  open,
  onOpenChange,
}: Props) {
  const { data, isLoading } = useDepartment(id ?? "");

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Edit Department
          </DialogTitle>

          <DialogDescription>
            Update department details.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="py-6 text-center">
            Loading...
          </div>
        ) : data ? (
          <DepartmentForm
            departmentId={data.id}
            defaultValues={{
              name: data.name,
              code: data.code,
              description:
                data.description ?? "",
            }}
            onSuccess={() =>
              onOpenChange(false)
            }
          />
        ) : (
          <div className="py-6 text-center text-sm text-muted-foreground">
            Department not found.
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}