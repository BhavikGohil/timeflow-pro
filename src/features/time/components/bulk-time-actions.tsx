"use client";

import { CheckCircle2, Lock, Trash2, Unlock, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  selectedCount: number;

  onApprove?(): void;

  onReject?(): void;

  onLock?(): void;

  onUnlock?(): void;

  onDelete?(): void;
}

export function BulkTimeActions({
  selectedCount,
  onApprove,
  onReject,
  onLock,
  onUnlock,
  onDelete,
}: Props) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/40 p-3">
      <span className="text-sm font-medium">{selectedCount} selected</span>

      <Button size="sm" variant="outline" onClick={onApprove}>
        <CheckCircle2 className="mr-2 h-4 w-4" />
        Approve
      </Button>

      <Button size="sm" variant="outline" onClick={onReject}>
        <XCircle className="mr-2 h-4 w-4" />
        Reject
      </Button>

      <Button size="sm" variant="outline" onClick={onLock}>
        <Lock className="mr-2 h-4 w-4" />
        Lock
      </Button>

      <Button size="sm" variant="outline" onClick={onUnlock}>
        <Unlock className="mr-2 h-4 w-4" />
        Unlock
      </Button>

      <Button size="sm" variant="destructive" onClick={onDelete}>
        <Trash2 className="mr-2 h-4 w-4" />
        Delete
      </Button>
    </div>
  );
}
