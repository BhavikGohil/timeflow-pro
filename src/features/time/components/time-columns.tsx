"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { formatDuration } from "../lib/duration";
import type { TimeEntry } from "../types/time-entry";

export function getTimeColumns(): ColumnDef<TimeEntry>[] {
  return [
    {
      accessorKey: "projectName",
      header: "Project",
    },

    {
      accessorKey: "taskName",
      header: "Task",
    },

    {
      accessorKey: "durationSeconds",
      header: "Duration",
      cell: ({ row }) => formatDuration(row.original.durationSeconds),
    },

    {
      accessorKey: "billable",
      header: "Billable",
      cell: ({ row }) =>
        row.original.billable ? (
          <Badge>Billable</Badge>
        ) : (
          <Badge variant="secondary">Non-Billable</Badge>
        ),
    },

    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <Badge variant="outline">{row.original.status}</Badge>,
    },
  ];
}
