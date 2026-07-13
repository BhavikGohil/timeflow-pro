"use client";

import { Button } from "@/components/ui/button";

interface Props {
  selectedCount: number;

  onDelete?: () => void;
}

export function MemberBulkActions({ selectedCount, onDelete }: Props) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="mb-4 flex items-center justify-between rounded-md border bg-muted p-3">
      <span className="text-sm">
        {selectedCount} member{selectedCount > 1 ? "s" : ""} selected
      </span>

      <Button variant="destructive" size="sm" onClick={onDelete}>
        Remove Selected
      </Button>
    </div>
  );
}
