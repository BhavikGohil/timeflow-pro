"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DepartmentBulkActionsProps {
  selectedCount: number;
  onDelete: () => void;
}

export function DepartmentBulkActions({
  selectedCount,
  onDelete,
}: DepartmentBulkActionsProps) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="mb-4 flex items-center justify-between rounded-md border bg-muted/40 p-3">
      <span className="text-sm text-muted-foreground">
        {selectedCount} department{selectedCount > 1 ? "s" : ""} selected
      </span>

      <Button
        variant="destructive"
        size="sm"
        onClick={onDelete}
      >
        <Trash2 className="mr-2 h-4 w-4" />
        Delete Selected
      </Button>
    </div>
  );
}