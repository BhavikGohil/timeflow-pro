"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { formatDuration } from "../lib/duration";

import type { TimeEntry } from "../types/time-entry";

export const timeEntryColumns: ColumnDef<TimeEntry>[] = [
  {
    id: "date",
    header: "Date",
    cell: ({ row }) => new Date(row.original.startTime).toLocaleDateString(),
  },
  {
    id: "project",
    header: "Project",
    cell: ({ row }) => row.original.projectName,
  },
  {
    id: "task",
    header: "Task",
    cell: ({ row }) => row.original.taskName ?? "-",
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
        <Badge>Yes</Badge>
      ) : (
        <Badge variant="secondary">No</Badge>
      ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <Badge variant="outline">{row.original.status}</Badge>,
  },
];
