"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { ApprovalHistoryDialog } from "./approval-history-dialog";

interface Props {
  id: string;
}

export function TimesheetHistoryButton({ id }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        History
      </Button>

      <ApprovalHistoryDialog id={id} open={open} onOpenChange={setOpen} />
    </>
  );
}
