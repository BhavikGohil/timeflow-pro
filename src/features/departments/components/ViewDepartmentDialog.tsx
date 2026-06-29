"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useDepartment } from "../hooks/useDepartment";

interface Props {
  id?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DepartmentViewDialog({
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
            Department Details
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="py-6 text-center">
            Loading...
          </div>
        ) : !data ? (
          <div className="py-6 text-center text-muted-foreground">
            Department not found.
          </div>
        ) : (
          <div className="space-y-5 py-2">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Department Name
              </label>

              <p className="mt-1">
                {data.name}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Department Code
              </label>

              <p className="mt-1">
                {data.code}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Description
              </label>

              <p className="mt-1">
                {data.description || "-"}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Total Users
              </label>

              <p className="mt-1">
                {data._count?.users ?? 0}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Created At
              </label>

              <p className="mt-1">
                {new Date(data.createdAt).toLocaleString()}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Updated At
              </label>

              <p className="mt-1">
                {new Date(data.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}