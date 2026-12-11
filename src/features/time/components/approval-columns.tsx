"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import type { TimeEntry } from "../types/time-entry";

interface Props {
  onApprove: (entry: TimeEntry) => void;
  onReject: (entry: TimeEntry) => void;
}

export function getApprovalColumns({
  onApprove,
  onReject,
}: Props): ColumnDef<TimeEntry>[] {
  return [
    {
      accessorKey: "projectName",
      header: "Project",
    },
    {
      accessorKey: "taskName",
      header: "Task",
      cell: ({ row }) =>
        row.original.taskName ?? (
          <span className="text-muted-foreground">—</span>
        ),
    },
    {
      accessorKey: "durationSeconds",
      header: "Hours",
      cell: ({ row }) =>
        `${(row.original.durationSeconds / 3600).toFixed(2)} h`,
    },
    {
      accessorKey: "billable",
      header: "Billable",
      cell: ({ row }) =>
        row.original.billable ? (
          <Badge>Yes</Badge>
        ) : (
          <Badge variant="secondary">No</Badge>
        ),
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button size="sm" onClick={() => onApprove(row.original)}>
            Approve
          </Button>

          <Button
            size="sm"
            variant="destructive"
            onClick={() => onReject(row.original)}
          >
            Reject
          </Button>
        </div>
      ),
    },
  ];
}
