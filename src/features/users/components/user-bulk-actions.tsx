"use client";

import { Button } from "@/components/ui/button";

interface Props {
  selectedCount: number;

  onActivate: () => void;

  onDeactivate: () => void;

  onDelete: () => void;
}

export function UserBulkActions({
  selectedCount,
  onActivate,
  onDeactivate,
  onDelete,
}: Props) {
  if (!selectedCount) {
    return null;
  }

  return (
    <div className="mb-4 flex items-center justify-between rounded-lg border bg-muted p-3">
      <div className="text-sm font-medium">
        {selectedCount} user(s) selected
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          onClick={onActivate}
        >
          Activate
        </Button>

        <Button
          size="sm"
          variant="secondary"
          onClick={onDeactivate}
        >
          Deactivate
        </Button>

        <Button
          size="sm"
          variant="destructive"
          onClick={onDelete}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}