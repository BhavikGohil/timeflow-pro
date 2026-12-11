"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { BulkApproveButton } from "./bulk-approve-button";
import { BulkRejectDialog } from "./bulk-reject-dialog";

interface Props {
  selectedIds: string[];
}

export function BulkActionsToolbar({ selectedIds }: Props) {
  const [rejectOpen, setRejectOpen] = useState(false);

  if (selectedIds.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <BulkApproveButton ids={selectedIds} />

      <Button variant="destructive" onClick={() => setRejectOpen(true)}>
        Reject Selected
      </Button>

      <BulkRejectDialog
        ids={selectedIds}
        open={rejectOpen}
        onOpenChange={setRejectOpen}
      />
    </div>
  );
}
