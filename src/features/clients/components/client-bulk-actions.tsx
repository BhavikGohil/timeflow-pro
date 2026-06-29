"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  selectedCount: number;
  onDelete: () => void;
}

export function ClientBulkActions({
  selectedCount,
  onDelete,
}: Props) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="mb-4 flex items-center justify-between rounded-md border bg-muted/50 p-3">
      <p className="text-sm font-medium">
        {selectedCount} client
        {selectedCount > 1 ? "s" : ""} selected
      </p>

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