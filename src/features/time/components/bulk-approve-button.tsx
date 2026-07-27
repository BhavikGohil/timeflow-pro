"use client";

import { Button } from "@/components/ui/button";

import { useBulkApproveTimesheets } from "../hooks/use-bulk-approve-timesheets";

interface Props {
  ids: string[];
}

export function BulkApproveButton({ ids }: Props) {
  const mutation = useBulkApproveTimesheets();

  async function onClick() {
    await mutation.mutateAsync({
      ids,
    });
  }

  return (
    <Button onClick={onClick} disabled={mutation.isPending || ids.length === 0}>
      Approve Selected
    </Button>
  );
}
